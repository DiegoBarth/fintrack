import { useState, useMemo, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { IncomeList } from '@/components/incomes/IncomeList'
import { IncomeSkeleton } from '@/components/incomes/IncomeSkeleton'
import { usePeriod } from '@/contexts/PeriodContext'
import { useIncome } from '@/hooks/useIncome'
import { Layout } from '@/components/layout/Layout'
import { ListSummaryCard } from '@/components/layout/ListSummaryCard'
import { FloatingAddButton } from '@/components/ui/FloatingAddButton'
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
      <div className="pb-24">
        {totalAmount > 0 ? (
          <ListSummaryCard
            label="Total"
            amount={totalAmount}
            amountClassName="text-emerald-600 dark:text-emerald-400"
            className="mb-4"
          />
        ) : null}

        <IncomeList
          incomes={incomes}
          onSelect={setIncomeSelected}
        />
      </div>

      <FloatingAddButton
        label="Nova receita"
        tone="income"
        onClick={() => setModalOpen(true)}
      />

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