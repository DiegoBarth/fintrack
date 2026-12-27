import { type ReactNode } from 'react'

import { PeriodFilters } from '@/components/home/PeriodFilters'
import { usePeriod } from '@/contexts/PeriodContext'

export type HeaderVariant = 'income' | 'expense' | 'commitment' | 'dashboard'

interface LayoutProps {
  title: string
  children: ReactNode
  onBack?: () => void
  onLogout?: () => void
  showPeriodoFilters?: boolean
  headerSlot?: ReactNode
  subtitle?: ReactNode
  headerVariant?: HeaderVariant
  containerClassName?: string
  contentClassName?: string
  reserveBottomPadding?: boolean
}

export function Layout({
  title,
  children,
  onBack,
  onLogout,
  showPeriodoFilters = true,
  headerSlot,
  subtitle,
  headerVariant,
  containerClassName = 'max-w-5xl',
  contentClassName = '',
  reserveBottomPadding = true,
}: LayoutProps) {
  const { month, setMonth, year, setYear, setPeriod } = usePeriod()

  return (
    <div className="min-h-dvh bg-background text-foreground" data-header={headerVariant ?? 'default'}>
      <div className={`mx-auto ${containerClassName} px-4 ${reserveBottomPadding ? 'pb-8' : ''}`}>
        <header className="pb-2 pt-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              {onBack ? (
                <button
                  className="mb-2 rounded-xl border border-border bg-card px-3 py-1 text-sm text-foreground"
                  onClick={onBack}
                >
                  Voltar
                </button>
              ) : null}
              <h1 className="text-[1.75rem] font-bold leading-none tracking-tight text-foreground">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {headerSlot}
              {onLogout ? (
                <button
                  onClick={onLogout}
                  className="h-10 rounded-xl border border-border bg-card px-3 text-sm text-foreground"
                >
                  Sair
                </button>
              ) : null}
            </div>
          </div>

          {showPeriodoFilters ? (
            <PeriodFilters
              month={month}
              year={year}
              onMonthChange={setMonth}
              onYearChange={setYear}
              onPeriodChange={setPeriod}
              className="mt-4"
            />
          ) : null}
        </header>

        <main className={`mt-5 ${contentClassName}`}>{children}</main>
      </div>
    </div>
  )
}
