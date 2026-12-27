import type { ReactNode } from 'react'

type Tone = 'success' | 'muted' | 'danger' | 'warning' | 'neutral'

const TONE_CLASS: Record<Tone, string> = {
  success: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  muted: 'bg-muted text-muted-foreground',
  danger: 'bg-red-500/15 text-red-600 dark:text-red-400',
  warning: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
  neutral: 'bg-muted text-muted-foreground',
}

interface Props {
  tone?: Tone
  children: ReactNode
}

export function StatusBadge({ tone = 'neutral', children }: Props) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${TONE_CLASS[tone]}`}>
      {children}
    </span>
  )
}
