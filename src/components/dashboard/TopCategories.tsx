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

          return (
            <section key={item.category} className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500 dark:text-blue-400">
                <IconComponent className="h-4 w-4" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-baseline justify-between">
                  <span className="truncate text-sm text-foreground">
                    {item.category}
                  </span>
                  <span className="ml-2 text-sm font-medium tabular-nums text-foreground">
                    {numberToCurrency(item.total)}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-muted">
                  <div
                    className="h-1.5 rounded-full bg-blue-500"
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