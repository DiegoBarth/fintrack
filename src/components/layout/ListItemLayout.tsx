import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'default' | 'success' | 'danger' | 'warning'

interface Props {
   children: ReactNode
   onClick?: () => void
   variant?: Variant
   className?: string
}

export function ListItemLayout({
   children,
   onClick,
   variant = 'default',
   className,
}: Props) {
   const variants: Record<Variant, string> = {
      default: 'border-border bg-card hover:bg-muted/60',
      success: 'border-border border-l-[3px] border-l-emerald-500 bg-card hover:bg-muted/60',
      danger: 'border-border border-l-[3px] border-l-red-500 bg-card hover:bg-muted/60',
      warning: 'border-border border-l-[3px] border-l-amber-500 bg-card hover:bg-muted/60'
   }

   return (
      <div
         onClick={onClick}
         className={cn(
            'cursor-pointer rounded-2xl border',
            variants[variant],
            className
         )}
      >
         {children}
      </div>
   )
}