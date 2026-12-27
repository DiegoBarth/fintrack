import { ReactNode } from 'react'

interface Props {
   span?: number
   children: ReactNode
}

const SPAN_CLASS: Record<number, string> = {
   1: 'col-span-1',
   2: 'col-span-2',
   3: 'col-span-3',
   4: 'col-span-4',
   5: 'col-span-5',
}

export function ListColMuted({ span = 3, children }: Props) {
   return (
      <div className={`${SPAN_CLASS[span] ?? 'col-span-3'} min-w-0 text-sm text-muted-foreground`}>
         {children}
      </div>
   )
}
