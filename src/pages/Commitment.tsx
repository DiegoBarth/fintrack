import { useState, useMemo, useCallback, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { CommitmentListGrouped } from '@/components/commitments/CommitmentListGrouped'
import { CommitmentTypeFilter, type CommitmentTypeFilterValue } from '@/components/commitments/CommitmentTypeFilter'
import { CommitmentCardFilter } from '@/components/commitments/CommitmentCardFilter'
import { CommitmentCardStatement } from '@/components/commitments/CommitmentCardStatement'
import { CommitmentSkeleton } from '@/components/commitments/CommitmentSkeleton'
import { usePeriod } from '@/contexts/PeriodContext';
import { useCommitment } from '@/hooks/useCommitment';
import { useDashboard } from '@/hooks/useDashboard';
import { cardNamesFrom } from '@/utils/cardNames';
import { Layout } from '@/components/layout/Layout';
import { numberToCurrency } from '@/utils/formatters';
import { Plus } from 'lucide-react';
import type { Commitment } from '@/types/Commitment';

const AddCommitmentModal = lazy(() => import('@/components/commitments/AddCommitmentModal'))
const EditCommitmentModal = lazy(() => import('@/components/commitments/EditCommitmentModal'))

export default function Commitment() {
  const { month, year } = usePeriod()
  const { commitments, isLoading, payCardStatement } = useCommitment(month, String(year))
  const { dashboard } = useDashboard(month, String(year))
  const cardNames = useMemo(
    () => cardNamesFrom(dashboard.cardsSummary, commitments),
    [dashboard.cardsSummary, commitments]
  )
  const [commitmentSelected, setCommitmentSelected] = useState<Commitment | null>(null)
  const [modalIsOpen, setModalOpen] = useState(false)
  const [typeFilter, setTypeFilter] = useState<CommitmentTypeFilterValue>(null)
  const [cardFilter, setCardFilter] = useState<string | null>(null)
  const [isPayingStatement, setIsPayingStatement] = useState(false)
  const navigate = useNavigate()

  const handleBack = () => navigate('/')

  const handleTypeChange = useCallback((type: CommitmentTypeFilterValue) => {
    setTypeFilter(type)
    if (type !== 'Cartão') setCardFilter(null)
  }, [])

  const filteredCommitments = useMemo(() => {
    let list = commitments
    if (typeFilter) {
      list = list.filter((c) => c.type === typeFilter)
    }
    if (typeFilter === 'Cartão' && cardFilter) {
      list = list.filter((c) => c.card === cardFilter)
    }
    return list
  }, [commitments, typeFilter, cardFilter])

  const unpaidFiltered = useMemo(
    () => filteredCommitments.filter((c) => !c.paymentDate),
    [filteredCommitments]
  )

  const { totalAmount, pendingAmount } = useMemo(() => {
    return filteredCommitments.reduce(
      (acc, c) => {
        const amountNum = Number(c.amount) || 0;
        acc.totalAmount += amountNum;
        if (!c.paymentDate) {
          acc.pendingAmount += amountNum;
        }
        return acc;
      },
      { totalAmount: 0, pendingAmount: 0 }
    );
  }, [filteredCommitments]);

  const totalStatement = useMemo(
    () => filteredCommitments.reduce((sum, c) => sum + Number(c.amount), 0),
    [filteredCommitments]
  )

  const statementAllPaid = unpaidFiltered.length === 0

  const handlePayStatement = useCallback(async () => {
    if (unpaidFiltered.length === 0) return
    const paymentDate = new Date().toISOString().slice(0, 10)
    setIsPayingStatement(true)
    try {
      await payCardStatement({
        rowIndexes: unpaidFiltered.map(c => c.rowIndex),
        paymentDate
      })
    } catch {
    } finally {
      setIsPayingStatement(false)
    }
  }, [unpaidFiltered, payCardStatement])

  if (isLoading) {
    return (
      <Layout title="Compromissos" onBack={handleBack} showPeriodoFilters headerVariant="commitment">
        <CommitmentSkeleton />
      </Layout>
    )
  }

  return (
    <Layout title="Compromissos" onBack={handleBack} showPeriodoFilters headerVariant="commitment">
      <div className="space-y-4">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-foreground px-3 py-2 text-sm font-medium text-background"
            aria-label="Novo compromisso"
          >
            <Plus className="h-4 w-4" />
            Novo compromisso
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-border bg-card px-4 py-3.5">
            <p className="text-xs text-muted-foreground">Total</p>
            <p className="mt-1 truncate text-lg font-semibold tabular-nums text-foreground">
              {numberToCurrency(totalAmount)}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card px-4 py-3.5">
            <p className="text-xs text-muted-foreground">A pagar</p>
            <p className="mt-1 truncate text-lg font-semibold tabular-nums text-foreground">
              {numberToCurrency(pendingAmount)}
            </p>
          </div>
        </div>

        <div className="space-y-3 pb-3 border-b border-border">
          <CommitmentTypeFilter
            value={typeFilter}
            onChange={handleTypeChange}
          />
          {typeFilter === 'Cartão' && (
            <CommitmentCardFilter
              value={cardFilter}
              onChange={setCardFilter}
              cards={cardNames}
            />
          )}
        </div>

        {typeFilter === 'Cartão' && cardFilter && (
          <CommitmentCardStatement
            cardName={cardFilter}
            totalStatement={totalStatement}
            onPayStatement={handlePayStatement}
            isPaying={isPayingStatement}
            allPaid={statementAllPaid}
          />
        )}

        <CommitmentListGrouped
          commitments={filteredCommitments}
          onSelect={setCommitmentSelected}
          showStatementInGroupHeaders={!cardFilter}
        />
      </div>

      {modalIsOpen && (
        <Suspense fallback={null}>
          <AddCommitmentModal
            isOpen={modalIsOpen}
            onClose={() => setModalOpen(false)}
          />
        </Suspense>
      )}

      {commitmentSelected && (
        <Suspense fallback={null}>
          <EditCommitmentModal
            isOpen={!!commitmentSelected}
            commitment={commitmentSelected}
            onClose={() => setCommitmentSelected(null)}
            onConfirm={() => { }}
          />
        </Suspense>
      )}
    </Layout>
  )
}