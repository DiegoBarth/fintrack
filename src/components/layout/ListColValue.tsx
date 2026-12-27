import { ReactNode } from 'react'

export function ListColValue({ children }: { children: ReactNode }) {
   return (
      <div className="col-span-2 whitespace-nowrap text-right font-semibold tabular-nums">
         {children}
      </div>
   )
}