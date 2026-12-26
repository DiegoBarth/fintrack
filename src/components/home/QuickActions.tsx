import { Link } from "react-router-dom"
import { Plus, Minus, Calendar, BarChart3 } from "lucide-react"
import React from "react"

const actions = [
  {
    icon: Plus,
    label: "Receitas",
    href: "/incomes",
    iconClass: "bg-emerald-500/15 text-emerald-500 dark:text-emerald-400",
  },
  {
    icon: Minus,
    label: "Gastos",
    href: "/expenses",
    iconClass: "bg-rose-500/15 text-rose-500 dark:text-rose-400",
  },
  {
    icon: Calendar,
    label: "Compromissos",
    href: "/commitments",
    iconClass: "bg-amber-500/15 text-amber-500 dark:text-amber-400",
  },
  {
    icon: BarChart3,
    label: "Dashboard",
    href: "/dashboard",
    iconClass: "bg-blue-500/15 text-blue-500 dark:text-blue-400",
  },
]

export default React.memo(function QuickActions() {
  return (
    <nav className="px-1 pb-3 pt-3" aria-label="Ações rápidas">
      <h3 className="mb-3 px-2 text-sm font-medium text-foreground">
        Ações rápidas
      </h3>
      <div className="grid grid-cols-4">
        {actions.map((action) => {
          const Icone = action.icon
          return (
            <Link
              key={action.href}
              to={action.href}
              className="flex flex-col items-center gap-2 text-foreground"
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-full ${action.iconClass}`}>
                <Icone className="h-5 w-5" />
              </span>
              <span className="text-xs text-muted-foreground">{action.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
})
