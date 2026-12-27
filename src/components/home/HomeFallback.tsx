import { Plus, Minus, Calendar } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Skeleton } from '@/components/ui/Skeleton'
import QuickActions from '@/components/home/QuickActions'
import { usePeriod } from '@/contexts/PeriodContext'
import { useSummary } from '@/hooks/useSummary'

const metrics = [
  { label: 'Entradas', accent: '#10b981', icon: Plus },
  { label: 'Gastos', accent: '#ef4444', icon: Minus },
  { label: 'Compromissos', accent: '#f59e0b', icon: Calendar },
]

interface HomeFallbackProps {
  onLogout?: () => void
}

export function HomeFallback({ onLogout }: HomeFallbackProps) {
  const { month, year } = usePeriod()
  useSummary(month, String(year))

  return (
    <Layout
      title="Home"
      showPeriodoFilters
      onLogout={onLogout}
      headerSlot={
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 animate-pulse rounded-xl border border-border bg-card" />
          <ThemeToggle />
        </div>
      }
      containerClassName="max-w-lg"
      reserveBottomPadding={false}
    >
      <div className="pb-[129px]">
        <div className="space-y-3">
          <section className="rounded-2xl border border-border bg-card px-5 py-5">
            <p className="text-sm text-muted-foreground">Saldo atual</p>
            <Skeleton className="mt-2 h-10 w-40" />
            <div className="mt-5 border-t border-border pt-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm text-muted-foreground">Saldo final do mês</p>
                <Skeleton className="h-5 w-24" />
              </div>
              <Skeleton className="mt-1.5 h-3 w-48" />
            </div>
          </section>

          <h2 className="px-1 pt-1 text-sm font-medium text-foreground">Resumo do mês</h2>

          <div className="space-y-2.5">
            {metrics.map((metric) => {
              const Icon = metric.icon
              return (
                <div
                  key={metric.label}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-3.5 py-3.5"
                  style={{ boxShadow: `inset 3px 0 0 ${metric.accent}` }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${metric.accent}22`, color: metric.accent }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm text-muted-foreground">{metric.label}</span>
                  </div>
                  <Skeleton className="h-6 w-24" />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <section className="fixed bottom-0 left-0 right-0 z-10 border-t border-border bg-card/95 backdrop-blur-md">
        <div className="mx-auto max-w-lg px-3">
          <QuickActions />
        </div>
      </section>
    </Layout>
  )
}
