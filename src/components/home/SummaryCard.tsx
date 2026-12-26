import { numberToCurrency } from "@/utils/formatters"
import { Skeleton } from "@/components/ui/Skeleton"

interface SummaryCardProps {
  title: string
  amount: number
  color: string
  isLoading?: boolean
  icon?: React.ReactNode
  /** Optional line below the value (e.g. "Includes carryover from previous month: +R$ 41,00") */
  subtitle?: string
}

/**
 * A reusable card component to display financial metrics with a color indicator,
 * an icon, and a loading skeleton state.
 */
export function SummaryCard({
  title,
  amount,
  color,
  isLoading,
  icon,
  subtitle
}: SummaryCardProps) {
  const hasSubtitle = Boolean(subtitle)

  return (
    <div className="summary-card">
      <div
        className={`flex justify-between border border-border bg-card px-4 py-3 ${hasSubtitle ? 'items-start' : 'items-center'}`}
        style={{ borderLeft: `5px solid ${color}` }}
      >
        <div className={`flex min-w-0 gap-3 ${hasSubtitle ? 'items-start' : 'items-center'}`}>
          {icon && (
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center"
              style={{ backgroundColor: `${color}14` }}
            >
              <span style={{ color: color }}>{icon}</span>
            </div>
          )}
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">{title}</p>
            {isLoading ? (
              <Skeleton className="mt-1 h-6 w-28 rounded-md" />
            ) : (
              <>
                <p className="text-lg font-semibold tabular-nums leading-tight" style={{ color: color }}>
                  {numberToCurrency(amount)}
                </p>
                {subtitle && (
                  <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{subtitle}</p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}