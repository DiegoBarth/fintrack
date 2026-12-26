import { useState, useMemo, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { IncomeList } from '@/components/incomes/IncomeList'
import { IncomeSkeleton } from '@/components/incomes/IncomeSkeleton'
import { usePeriod } from '@/contexts/PeriodContext'
import { useIncome } from '@/hooks/useIncome'
import { Layout } from '@/components/layout/Layout'
import { numberToCurrency } from '@/utils/formatters'
import { Plus } from 'lucide-react'
import type { Income } from '@/types/Income'

const AddIncomeModal = lazy(() => import('@/components/incomes/AddIncomeModal'))
const EditIncomeModal = lazy(() => import('@/components/incomes/EditIncomeModal'))

export default function Income() {
  const { month, year } = usePeriod()
  const { incomes, isLoading } = useIncome(month, String(year))
  const navigate = useNavigate()
  const handleBack = () => navigate('/')

  const [incomeSelected, setIncomeSelected] = useState<Income | null>(null)
  const [modalIsOpen, setModalOpen] = useState(false)

  const totalAmount = useMemo(() => {
    return incomes.reduce((sum, i) => sum + Number(i.amount), 0)
  }, [incomes])

  if (isLoading) {
    return (
      <Layout title="Receitas" onBack={handleBack} showPeriodoFilters headerVariant="income">
        <IncomeSkeleton />
      </Layout>
    )
  }

  return (
    <Layout title="Receitas" onBack={handleBack} showPeriodoFilters headerVariant="income">
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          {totalAmount > 0 ? (
            <h2 className="flex flex-wrap items-baseline gap-2 text-sm text-muted-foreground">
              <span>Total</span>
              <span className="font-semibold tabular-nums text-foreground">
                {numberToCurrency(totalAmount)}
              </span>
            </h2>
          ) : <span />}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-foreground px-3 py-2 text-sm font-medium text-background"
            aria-label="Nova receita"
          >
            <Plus className="h-4 w-4" />
            Nova receita
          </button>
        </div>

        <IncomeList
          incomes={incomes}
          onSelect={setIncomeSelected}
        />
      </div>

      {modalIsOpen && (
        <Suspense fallback={null}>
          <AddIncomeModal
            isOpen={modalIsOpen}
            onClose={() => setModalOpen(false)}
          />
        </Suspense>
      )}

      {incomeSelected && (
        <Suspense fallback={null}>
          <EditIncomeModal
            isOpen={!!incomeSelected}
            income={incomeSelected}
            onClose={() => setIncomeSelected(null)}
          />
        </Suspense>
      )}
    </Layout>
  )
}