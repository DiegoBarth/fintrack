import { useState, useMemo, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { ExpenseList } from '@/components/expenses/ExpenseList'
import { ExpenseSkeleton } from '@/components/expenses/ExpenseSkeleton'
import { usePeriod } from '@/contexts/PeriodContext'
import { useExpense } from '@/hooks/useExpense'
import { Layout } from '@/components/layout/Layout'
import { numberToCurrency } from '@/utils/formatters'
import { Plus } from 'lucide-react'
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
            aria-label="Novo gasto"
          >
            <Plus className="h-4 w-4" />
            Novo gasto
          </button>
        </div>

        <ExpenseList
          expenses={expenses}
          onSelect={setExpenseSelected}
        />
      </div>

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