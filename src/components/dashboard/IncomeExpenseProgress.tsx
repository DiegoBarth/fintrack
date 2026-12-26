import type { FullSummary } from '@/types/FullSummary'
import { numberToCurrency } from '@/utils/formatters'

interface Props {
  summary: FullSummary | null
}

export default function IncomeExpenseProgress({ summary }: Props) {
  if (!summary) return null

  // Percentage of received incomes
  const incomePercentage = summary.totalIncomes
    ? (summary.totalReceivedInMonth / summary.totalIncomes) * 100
    : 0

  // Total planned expenses (Fixed costs + Commitments)
  const totalPlannedExpenses = summary.totalExpenses + summary.totalCommitments

  // Total effectively paid (Fixed costs paid + Commitments paid)
  const totalPaidAmount = summary.totalPaidExpensesInMonth + summary.totalPaidCommitmentsInMonth

  // Percentage of paid expenses
  const expensePercentage = totalPlannedExpenses
    ? (totalPaidAmount / totalPlannedExpenses) * 100
    : 0

  const IncomesColor = 'bg-blue-500'
  const ExpensesColor = expensePercentage > 100 ? 'bg-red-500' : 'bg-amber-500'

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h2 className="mb-5 text-base font-semibold text-foreground">
        Progresso do período
      </h2>

      <div className="space-y-6">
        {/* INCOMES */}
        <div>
          <div className="mb-2 flex justify-between items-baseline">
            <span className="font-medium text-foreground">Receitas</span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground dark:text-gray-300">
                {numberToCurrency(summary.totalReceivedInMonth)} /{' '}
                {numberToCurrency(summary.totalIncomes)}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                {incomePercentage.toFixed(1)}%
              </span>
            </div>
          </div>
          <div className="h-2 rounded-full bg-muted">
            <section
              className={`h-2 rounded-full ${IncomesColor} transition-all`}
              style={{ width: `${Math.min(incomePercentage, 100)}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-muted-foreground text-right">
            {incomePercentage.toFixed(1)}% do esperado
          </p>
        </div>

        {/* EXPENSES */}
        <div>
          <div className="mb-2 flex justify-between items-baseline">
            <span className="font-medium text-foreground">Despesas</span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground dark:text-gray-300">
                {numberToCurrency(
                  summary.totalPaidExpensesInMonth + summary.totalPaidCommitmentsInMonth
                )}{' '}
                /{' '}
                {numberToCurrency(
                  summary.totalExpenses + summary.totalCommitments
                )}
              </span>
              <span className={`text-xs font-medium ${expensePercentage > 100 ? 'text-red-800 dark:text-red-300' : 'text-muted-foreground'}`}>
                {expensePercentage.toFixed(1)}%
              </span>
            </div>
          </div>
          <div className="h-2 rounded-full bg-muted">
            <section
              className={`h-2 rounded-full ${ExpensesColor} transition-all`}
              style={{ width: `${Math.min(expensePercentage, 100)}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-muted-foreground text-right">
            {expensePercentage.toFixed(1)}% do limite planejado
          </p>
        </div>
      </div>
    </section>
  )
}