import { Layout } from '@/components/layout/Layout'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Skeleton } from '@/components/ui/Skeleton'

function MetricSkeleton({ accent }: { accent: string }) {
  return (
    <div
      className="flex items-center justify-between rounded-2xl border border-border bg-card px-3.5 py-3.5"
      style={{ boxShadow: `inset 3px 0 0 ${accent}` }}
    >
      <div className="flex items-center gap-3">
        <Skeleton className="h-9 w-9 rounded-xl" />
        <Skeleton className="h-4 w-20" />
      </div>
      <Skeleton className="h-6 w-24" />
    </div>
  )
}

interface HomeFallbackProps {
  onLogout?: () => void
}

export function HomeFallback({ onLogout }: HomeFallbackProps) {
  return (
    <Layout
      title="Home"
      showPeriodoFilters
      onLogout={onLogout}
      headerSlot={<ThemeToggle />}
      containerClassName="max-w-lg"
    >
      <div className="space-y-3 pb-36">
        <div className="rounded-2xl border border-border bg-card px-5 py-5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-3 h-10 w-40" />
          <Skeleton className="mt-4 h-4 w-full" />
        </div>
        <h2 className="px-1 pt-1 text-sm font-medium text-foreground">Resumo do mês</h2>
        <div className="grid gap-2.5">
          <MetricSkeleton accent="#10b981" />
          <MetricSkeleton accent="#ef4444" />
          <MetricSkeleton accent="#f59e0b" />
          <MetricSkeleton accent="#818cf8" />
          <MetricSkeleton accent="#34d399" />
        </div>
      </div>
    </Layout>
  )
}
