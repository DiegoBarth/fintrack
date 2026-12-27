import { Plus } from 'lucide-react'

type Tone = 'income' | 'expense' | 'commitment'

const TONE_CLASS: Record<Tone, string> = {
  income: 'bg-emerald-600 hover:bg-emerald-500 focus-visible:ring-emerald-500',
  expense: 'bg-rose-600 hover:bg-rose-500 focus-visible:ring-rose-500',
  commitment: 'bg-amber-500 hover:bg-amber-400 focus-visible:ring-amber-400',
}

interface Props {
  label: string
  tone: Tone
  onClick: () => void
}

export function FloatingAddButton({ label, tone, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${TONE_CLASS[tone]}`}
    >
      <Plus className="h-7 w-7" />
    </button>
  )
}
