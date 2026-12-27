import { ReactNode } from 'react'

export function ListColDescription({ children }: { children: ReactNode }) {
   return (
      <div className="col-span-4 min-w-0 truncate font-medium">
         {children}
      </div>
   )
}