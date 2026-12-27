import { useMemo, type ReactNode } from 'react'
import { Plus, Minus, Calendar } from 'lucide-react'
import { usePeriod } from '@/contexts/PeriodContext'
import { useSummary } from '@/hooks/useSummary'
import { Skeleton } from '@/components/ui/Skeleton'
import { numberToCurrency } from '@/utils/formatters'

export default function MonthlySummary() {
  const { month, year } = usePeriod()
  const { summary, isLoading } = useSummary(month, String(year))

  const totals = useMemo(() => ({
    totalIncomes: summary?.totalIncomes ?? 0,
    totalExpenses: summary?.totalExpenses ?? 0,
    totalCommitments: summary?.totalCommitments ?? 0,
    totalReceivedAmount: summary?.totalReceivedAmount ?? 0,
    totalPaidExpenses: summary?.totalPaidExpenses ?? 0,
    totalPaidCommitments: summary?.totalPaidCommitments ?? 0
  }), [summary])

  const balances = useMemo(() => {
    const monthBalance = totals.totalIncomes - totals.totalExpenses - totals.totalCommitments
    const accumulated = summary?.accumulatedBalanceFromPreviousMonth ?? 0
    const monthFinalBalance = Math.round((accumulated + monthBalance) * 100) / 100
    const currentBalance = Math.round((totals.totalReceivedAmount - totals.totalPaidExpenses - totals.totalPaidCommitments) * 100) / 100
    const accumulatedRounded = Math.round(accumulated * 100) / 100
    const monthFinalSubtitle = accumulatedRounded !== 0
      ? `Inclui saldo do mês anterior: ${numberToCurrency(accumulatedRounded)}`
      : undefined
    return { monthFinalBalance, currentBalance, monthFinalSubtitle }
  }, [totals, summary?.accumulatedBalanceFromPreviousMonth])

  const currentTone = balances.currentBalance < 0
    ? 'text-red-500'
    : 'text-indigo-600 dark:text-indigo-300'
  const finalTone = balances.monthFinalBalance < 0
    ? 'text-red-500'
    : 'text-emerald-600 dark:text-emerald-400'

  return (
    <div className="space-y-3">
      <section className="rounded-2xl border border-border bg-card px-5 py-5">
        <p className="text-sm text-muted-foreground">Saldo atual</p>
        {isLoading ? (
          <Skeleton className="mt-2 h-10 w-40" />
        ) : (
          <p className={`mt-1 text-4xl font-semibold tracking-tight tabular-nums ${currentTone}`}>
            {numberToCurrency(balances.currentBalance)}
          </p>
        )}
        <div className="mt-5 border-t border-border pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm text-muted-foreground">Saldo final do mês</p>
            {isLoading ? (
              <Skeleton className="h-5 w-24" />
            ) : (
              <p className={`text-base font-semibold tabular-nums ${finalTone}`}>
                {numberToCurrency(balances.monthFinalBalance)}
              </p>
            )}
          </div>
          {balances.monthFinalSubtitle ? (
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{balances.monthFinalSubtitle}</p>
          ) : null}
        </div>
      </section>

      <h2 className="px-1 pt-1 text-sm font-medium text-foreground">Resumo do mês</h2>

      <div className="space-y-2.5">
        <Metric
          label="Entradas"
          amount={totals.totalIncomes}
          loading={isLoading}
          accent="#10b981"
          amountClass="text-emerald-600 dark:text-emerald-400"
          icon={<Plus className="h-4 w-4" />}
        />
        <Metric
          label="Gastos"
          amount={totals.totalExpenses}
          loading={isLoading}
          accent="#ef4444"
          amountClass="text-red-500 dark:text-red-400"
          icon={<Minus className="h-4 w-4" />}
        />
        <Metric
          label="Compromissos"
          amount={totals.totalCommitments}
          loading={isLoading}
          accent="#f59e0b"
          amountClass="text-amber-600 dark:text-amber-400"
          icon={<Calendar className="h-4 w-4" />}
        />
      </div>
    </div>
  )
}

function Metric({
  label,
  amount,
  loading,
  accent,
  amountClass,
  icon,
}: {
  label: string
  amount: number
  loading: boolean
  accent: string
  amountClass: string
  icon: ReactNode
}) {
  return (
    <div
      className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-3.5 py-3.5"
      style={{ boxShadow: `inset 3px 0 0 ${accent}` }}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${accent}22`, color: accent }}
        >
          {icon}
        </span>
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      {loading ? (
        <Skeleton className="h-6 w-24" />
      ) : (
        <span className={`text-lg font-semibold tabular-nums ${amountClass}`}>
          {numberToCurrency(amount)}
        </span>
      )}
    </div>
  )
}
