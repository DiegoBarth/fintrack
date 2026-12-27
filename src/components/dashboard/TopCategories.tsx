import { useMemo } from 'react'
import {
  GraduationCap,
  Gamepad2,
  UtensilsCrossed,
  Home,
  Car,
  Heart,
  Plane,
  Wallet,
  Building2,
  Sparkles,
  PawPrint,
  Gift,
  ShoppingBag,
  Wrench,
  Tv,
  Phone,
  TrendingUp,
  Banknote
} from 'lucide-react'
import type { CategorySummary } from '@/types/Dashboard'
import { numberToCurrency } from '@/utils/formatters'
import { CATEGORIES } from '@/config/constants'

const categoryIcons: Record<string, React.ElementType> = {
  [CATEGORIES[0]]: UtensilsCrossed,    // Food & Dining
  [CATEGORIES[1]]: Building2,          // Banking
  [CATEGORIES[2]]: Sparkles,           // Beauty
  [CATEGORIES[3]]: Home,               // Home
  [CATEGORIES[4]]: GraduationCap,      // Education
  [CATEGORIES[5]]: Banknote,           // Loans
  [CATEGORIES[6]]: TrendingUp,         // Investment
  [CATEGORIES[7]]: Gamepad2,           // Leisure
  [CATEGORIES[8]]: PawPrint,           // Pets
  [CATEGORIES[9]]: Gift,               // Gifts
  [CATEGORIES[10]]: ShoppingBag,       // Clothing
  [CATEGORIES[11]]: Heart,             // Health
  [CATEGORIES[12]]: Wrench,            // Services
  [CATEGORIES[13]]: Tv,                // Streaming
  [CATEGORIES[14]]: Phone,             // Phone/Internet
  [CATEGORIES[15]]: Car,               // Transport
  [CATEGORIES[16]]: Plane,             // Travel
}

interface TopCategoriesProps {
  categories: CategorySummary[]
}

/**
 * Top categories with optimized percentage calculation.
 * * Optimizations:
 * - useMemo: Memoizes the maximum value (avoids accessing categories[0] in every iteration).
 * - Recalculates only when the categories array changes.
 */
export default function TopCategories({ categories }: TopCategoriesProps) {
  // Memoizes the maximum value (used for calculating bar percentages)
  // Recalculates only when categories change
  const maxAmount = useMemo(
    () => categories.length > 0 ? categories[0].total : 0,
    [categories]
  )

  const getStyles = (value: number, max: number) => {
    const percentage = max ? (value / max) * 100 : 0
    if (percentage > 70) return {
      bar: 'bg-red-500 dark:bg-red-600',
      text: 'text-red-700 dark:text-red-400',
      bg: 'bg-red-100 dark:bg-red-900/30',
      icon: 'text-red-500'
    }

    if (percentage > 40) return {
      bar: 'bg-orange-500 dark:bg-orange-600',
      text: 'text-orange-700 dark:text-orange-400',
      bg: 'bg-orange-100 dark:bg-orange-900/30',
      icon: 'text-orange-500'
    }

    if (percentage > 20) return {
      bar: 'bg-amber-500 dark:bg-amber-600',
      text: 'text-amber-700 dark:text-amber-400',
      bg: 'bg-amber-100 dark:bg-amber-900/30',
      icon: 'text-amber-500'
    }

    return {
      bar: 'bg-slate-400',
      text: 'text-slate-600 dark:text-slate-400',
      bg: 'bg-slate-100 dark:bg-slate-700/30',
      icon: 'text-slate-400'
    }
  }

  if (!categories.length) return null

  return (
    <section className="flex h-full flex-col rounded-2xl border border-border bg-card p-5">
      <h2 className="mb-6 text-lg font-semibold text-foreground">
        Top Categorias
      </h2>
      <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto pr-1">
        {categories.map((item) => {
          const IconComponent = categoryIcons[item.category] || Wallet
          const percentage = maxAmount ? (item.total / maxAmount) * 100 : 0
          const styles = getStyles(item.total, maxAmount)

          return (
            <section key={item.category} className="flex items-center gap-3">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${styles.bg}`}>
                <IconComponent className={`h-4 w-4 ${styles.icon}`} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-baseline justify-between">
                  <span className="truncate text-sm text-foreground">
                    {item.category}
                  </span>
                  <span className={`ml-2 text-sm font-medium tabular-nums ${styles.text}`}>
                    {numberToCurrency(item.total)}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-muted">
                  <div
                    className={`h-1.5 rounded-full ${styles.bar}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}