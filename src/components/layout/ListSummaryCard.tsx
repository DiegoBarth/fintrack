import { numberToCurrency } from '@/utils/formatters'

interface Props {
  label: string
  amount: number
  amountClassName?: string
  className?: string
  size?: 'default' | 'compact'
}

export function ListSummaryCard({
  label,
  amount,
  amountClassName = 'text-foreground',
  className = '',
  size = 'default',
}: Props) {
  const amountSize = size === 'compact' ? 'text-lg sm:text-xl' : 'text-2xl'

  return (
    <div className={`rounded-2xl border border-border bg-card px-4 py-3.5 ${className}`}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`mt-1 truncate font-semibold tabular-nums ${amountSize} ${amountClassName}`}>
        {numberToCurrency(amount)}
      </p>
    </div>
  )
}
