import { useEffect, useState } from 'react'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'

interface YearChangeModalProps {
  isOpen: boolean
  currentMonthLabel: string
  currentYear: number
  nextMonthLabel: string
  years: number[]
  onKeepYear: () => void
  onSelectYear: (year: number) => void
  onClose: () => void
}

export function YearChangeModal({
  isOpen,
  currentMonthLabel,
  currentYear,
  nextMonthLabel,
  years,
  onKeepYear,
  onSelectYear,
  onClose,
}: YearChangeModalProps) {
  const [choosingYear, setChoosingYear] = useState(false)
  const trapRef = useFocusTrap(isOpen)
  useBodyScrollLock(isOpen)

  function closeModal() {
    setChoosingYear(false)
    onClose()
  }

  function keepYear() {
    setChoosingYear(false)
    onKeepYear()
  }

  function selectYear(year: number) {
    setChoosingYear(false)
    onSelectYear(year)
  }

  useEffect(() => {
    if (!isOpen) return

    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setChoosingYear(false)
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center overscroll-none md:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="year-change-title"
    >
      <div
        className="absolute inset-0 bg-black/40 dark:bg-black/70"
        onClick={closeModal}
        aria-hidden="true"
      />
      <div
        ref={trapRef}
        className="relative mx-auto w-full max-w-sm overflow-hidden rounded-t-2xl border border-border bg-card md:rounded-2xl"
      >
        <div className="border-b border-border px-4 py-4">
          <h2 id="year-change-title" className="text-lg font-semibold text-foreground">
            {choosingYear ? 'Escolha o ano' : 'Mudar o ano?'}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {choosingYear
              ? `Selecione o ano para ${nextMonthLabel}.`
              : `Você está em ${currentMonthLabel} de ${currentYear}. Deseja ir para ${nextMonthLabel} mantendo ${currentYear} ou mudar o ano?`}
          </p>
        </div>

        {choosingYear ? (
          <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto overscroll-contain px-4 py-4">
            {years.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => selectYear(year)}
                className={`rounded-xl border px-3 py-2.5 text-sm font-medium ${
                  year === currentYear
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-card text-foreground hover:bg-muted'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2 px-4 py-4">
            <button
              type="button"
              onClick={keepYear}
              className="rounded-xl border border-border bg-card px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              Manter {currentYear}
            </button>
            <button
              type="button"
              onClick={() => setChoosingYear(true)}
              className="rounded-xl bg-foreground px-3 py-2.5 text-sm font-medium text-background hover:opacity-90"
            >
              Mudar o ano
            </button>
          </div>
        )}

        <div className="border-t border-border px-4 py-3">
          <button
            type="button"
            onClick={closeModal}
            className="w-full rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  )
}
