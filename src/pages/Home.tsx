import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Layout } from '@/components/layout/Layout'
import { ThemeToggle } from '@/components/ThemeToggle'
import { usePeriod } from "@/contexts/PeriodContext"
import { getIncomesQueryOptions } from '@/services/incomeQuery'
import { getExpensesQueryOptions } from '@/services/expenseQuery'
import { getCommitmentsQueryOptions } from '@/services/commitmentQuery'
import { getDashboardQueryOptions } from '@/services/dashboardQuery'
import { useQueryClient } from '@tanstack/react-query'
import { useSummary } from '@/hooks/useSummary'
import { HomeFallback } from '@/components/home/HomeFallback'
import QuickActions from '@/components/home/QuickActions'
import Alerts from '@/components/home/Alerts'
import MonthlySummary from '@/components/home/MonthlySummary'
import GeminiAdvisor from '@/components/home/GeminiAdvisor'

interface Props {
  onLogout: () => void
}

export default function Home({ onLogout }: Props) {
  const queryClient = useQueryClient()
  const { month, year } = usePeriod()
  const { isLoading } = useSummary(month, String(year))
  const [hasLoadedSummary, setHasLoadedSummary] = useState(false)
  const quickActionsRef = useRef<HTMLElement>(null)
  const [quickActionsHeight, setQuickActionsHeight] = useState(129)

  if (!isLoading && !hasLoadedSummary) {
    setHasLoadedSummary(true)
  }

  useEffect(() => {
    const y = String(year)
    queryClient.prefetchQuery(getIncomesQueryOptions(y))
    queryClient.prefetchQuery(getExpensesQueryOptions(y))
    queryClient.prefetchQuery(getCommitmentsQueryOptions(y))
    queryClient.prefetchQuery(getDashboardQueryOptions(month, y))
  }, [queryClient, month, year])

  useLayoutEffect(() => {
    const bar = quickActionsRef.current
    if (!bar) return

    const updateHeight = () => {
      setQuickActionsHeight(Math.ceil(bar.getBoundingClientRect().height))
    }

    updateHeight()

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateHeight)
      return () => window.removeEventListener('resize', updateHeight)
    }

    const observer = new ResizeObserver(updateHeight)
    observer.observe(bar)
    return () => observer.disconnect()
  }, [hasLoadedSummary, isLoading])

  if (isLoading && !hasLoadedSummary) {
    return <HomeFallback onLogout={onLogout} />
  }

  return (
    <Layout
      title="Home"
      onLogout={onLogout}
      showPeriodoFilters
      headerSlot={
        <div className="flex items-center gap-2">
          <GeminiAdvisor />
          <ThemeToggle />
        </div>
      }
      containerClassName="max-w-lg"
      reserveBottomPadding={false}
    >
      <div style={{ paddingBottom: quickActionsHeight }}>
        <section>
          <Alerts />
        </section>

        <section>
          <MonthlySummary />
        </section>
      </div>

      <section
        ref={quickActionsRef}
        className="fixed bottom-0 left-0 right-0 z-10 border-t border-border bg-card/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-lg px-3">
          <QuickActions />
        </div>
      </section>
    </Layout>
  )
}
