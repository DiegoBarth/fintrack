import { useState, useMemo, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { ExpenseList } from '@/components/expenses/ExpenseList'
import { ExpenseSkeleton } from '@/components/expenses/ExpenseSkeleton'
import { usePeriod } from '@/contexts/PeriodContext'
import { useExpense } from '@/hooks/useExpense'
import { Layout } from '@/components/layout/Layout'
import { ListSummaryCard } from '@/components/layout/ListSummaryCard'
import { FloatingAddButton } from '@/components/ui/FloatingAddButton'
import type { Expense } from '@/types/Expense'

const AddExpenseModal = lazy(() => import('@/components/expenses/AddExpenseModal'))
const EditExpenseModal = lazy(() => import('@/components/expenses/EditExpenseModal'))

export default function Expense() {
  const { month, year } = usePeriod()
  const { expenses, isLoading } = useExpense(month, String(year))
  const navigate = useNavigate()
  const handleBack = () => navigate('/')

  const [expenseSelected, setExpenseSelected] = useState<Expense | null>(null)
  const [modalIsOpen, setModalOpen] = useState(false)

  const totalAmount = useMemo(() => {
    return expenses.reduce((sum, e) => sum + Number(e.amount), 0)
  }, [expenses])

  if (isLoading) {
    return (
      <Layout title="Gastos" onBack={handleBack} showPeriodoFilters headerVariant="expense">
        <ExpenseSkeleton />
      </Layout>
    )
  }

  return (
    <Layout title="Gastos" onBack={handleBack} showPeriodoFilters headerVariant="expense">
      <div className="pb-24">
        {totalAmount > 0 ? (
          <ListSummaryCard
            label="Total"
            amount={totalAmount}
            amountClassName="text-rose-600 dark:text-rose-400"
            className="mb-4"
          />
        ) : null}

        <ExpenseList
          expenses={expenses}
          onSelect={setExpenseSelected}
        />
      </div>

      <FloatingAddButton
        label="Novo gasto"
        tone="expense"
        onClick={() => setModalOpen(true)}
      />

      {modalIsOpen && (
        <Suspense fallback={null}>
          <AddExpenseModal
            isOpen={modalIsOpen}
            onClose={() => setModalOpen(false)}
          />
        </Suspense>
      )}

      {expenseSelected && (
        <Suspense fallback={null}>
          <EditExpenseModal
            isOpen={!!expenseSelected}
            expense={expenseSelected}
            onClose={() => setExpenseSelected(null)}
          />
        </Suspense>
      )}
    </Layout>
  )
}