import { numberToCurrency } from '@/utils/formatters'

interface Props {
  label: string
  amount: number
  amountClassName?: string
  className?: string
}

export function ListSummaryCard({
  label,
  amount,
  amountClassName = 'text-foreground',
  className = '',
}: Props) {
  return (
    <div className={`rounded-2xl border border-border bg-card px-4 py-3.5 ${className}`}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`mt-1 truncate text-2xl font-semibold tabular-nums ${amountClassName}`}>
        {numberToCurrency(amount)}
      </p>
    </div>
  )
}
