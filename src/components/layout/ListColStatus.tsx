import { ReactNode } from 'react'

export function ListColStatus({ children }: { children: ReactNode }) {
   return (
      <div className="col-span-2 whitespace-nowrap text-right text-sm font-medium">
         {children}
      </div>
   )
}