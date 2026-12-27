import { useMemo, useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/Skeleton"
import { useSummary } from "@/hooks/useSummary"
import { YearChangeModal } from "@/components/home/YearChangeModal"

interface PeriodFiltersProps {
  month: string
  year: number
  onMonthChange: (month: string) => void
  onYearChange: (year: number) => void
  onPeriodChange?: (month: string, year: number) => void
  className?: string
}

function isYearWrap(currentMonth: string, nextMonth: string) {
  return (currentMonth === "12" && nextMonth === "1") || (currentMonth === "1" && nextMonth === "12")
}

/**
 * List of months for the filter dropdown.
 * 'all' value represents the cumulative data for the entire year.
 */
const months = [
  { value: "all", label: "Ano Inteiro" },
  { value: "1", label: "Janeiro" },
  { value: "2", label: "Fevereiro" },
  { value: "3", label: "Março" },
  { value: "4", label: "Abril" },
  { value: "5", label: "Maio" },
  { value: "6", label: "Junho" },
  { value: "7", label: "Julho" },
  { value: "8", label: "Agosto" },
  { value: "9", label: "Setembro" },
  { value: "10", label: "Outubro" },
  { value: "11", label: "Novembro" },
  { value: "12", label: "Dezembro" },
]

/**
 * Component to toggle between different months and years.
 * Uses Radix UI Dropdown Menu for selection.
 */
export function PeriodFilters({
  month,
  year,
  onMonthChange,
  onYearChange,
  onPeriodChange,
  className = ""
}: PeriodFiltersProps) {
  const { summary, isLoading } = useSummary(month, String(year));
  const [pendingMonth, setPendingMonth] = useState<string | null>(null)

  const years = useMemo(
    () => summary?.availableYears?.slice().sort((a, b) => a - b) ?? [],
    [summary?.availableYears]
  )

  const yearChoices = useMemo(() => {
    const values = new Set<number>([year - 1, year, year + 1, ...years])
    return [...values].sort((a, b) => a - b)
  }, [year, years])

  const currentMonthLabel = months.find((m) => m.value === month)?.label || "Ano Inteiro"
  const pendingMonthLabel = months.find((m) => m.value === pendingMonth)?.label || ""

  function handleMonthSelect(nextMonth: string) {
    if (nextMonth === month) return
    if (isYearWrap(month, nextMonth)) {
      setPendingMonth(nextMonth)
      return
    }
    onMonthChange(nextMonth)
  }

  function closeYearPrompt() {
    setPendingMonth(null)
  }

  function keepCurrentYear() {
    if (pendingMonth) onMonthChange(pendingMonth)
    closeYearPrompt()
  }

  function applyYear(nextYear: number) {
    if (!pendingMonth) return
    if (onPeriodChange) {
      onPeriodChange(pendingMonth, nextYear)
    } else {
      onMonthChange(pendingMonth)
      onYearChange(nextYear)
    }
    closeYearPrompt()
  }

  return (
    <div className={`flex gap-2 ${className}`}>
      {/* Month Selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-10 justify-between gap-2 rounded-full border-border bg-card px-4 shadow-none"
          >
            {currentMonthLabel}
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {months.map((m) => (
            <DropdownMenuItem key={m.value} onClick={() => handleMonthSelect(m.value)}>
              {m.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Year Selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-10 justify-between gap-2 rounded-full border-border bg-card px-4 shadow-none"
          >
            {year}
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {isLoading ? (
            <div className="flex flex-col gap-2 p-2 w-25 shadow-sm">
              <Skeleton className="h-5 w-12 rounded-sm" />
              <Skeleton className="h-5 w-12 rounded-sm" />
              <Skeleton className="h-5 w-12 rounded-sm" />
            </div>
          ) : (
            years.map((a) => (
              <DropdownMenuItem key={a} onClick={() => onYearChange(a)}>
                {a}
              </DropdownMenuItem>
            ))
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <YearChangeModal
        isOpen={pendingMonth !== null}
        currentMonthLabel={currentMonthLabel}
        currentYear={year}
        nextMonthLabel={pendingMonthLabel}
        years={yearChoices}
        onKeepYear={keepCurrentYear}
        onSelectYear={applyYear}
        onClose={closeYearPrompt}
      />
    </div>
  )
}