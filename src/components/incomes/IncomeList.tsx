import { memo, useCallback } from 'react'
import { ListLayout } from '@/components/layout/ListLayout'
import { ListItemLayout } from '@/components/layout/ListItemLayout'
import type { Income } from '@/types/Income'
import { numberToCurrency } from '@/utils/formatters'
import { ListItemHeaderMobile } from '@/components/layout/ListItemHeaderMobile'
import { ListItemFooterMobile } from '@/components/layout/ListItemFooterMobile'
import { ListColDescription } from '@/components/layout/ListColDescription'
import { ListColMuted } from '@/components/layout/ListColMuted'
import { ListColValue } from '@/components/layout/ListColValue'
import { ListItemRowDesktop } from '@/components/layout/ListItemRowDesktop'
import { StatusBadge } from '@/components/ui/StatusBadge'

interface Props {
   incomes: Income[]
   onSelect: (income: Income) => void
}

export const IncomeList = memo(function IncomeList({ incomes, onSelect }: Props) {

   const renderMobileItem = useCallback((income: Income) => {
      const received = !!income.receivedDate

      return (
         <ListItemLayout
            onClick={() => onSelect(income)}
            variant="success"
            className="p-3.5"
         >
            <ListItemHeaderMobile
               title={income.description}
               right={numberToCurrency(income.amount)}
            />

            <ListItemFooterMobile
               left={
                  <div className="flex flex-col text-xs min-h-[32px] justify-center gap-1">
                     {income.expectedDate && (
                        <span>
                           Previsto para {income.expectedDate}
                        </span>
                     )}

                     {income.receivedDate ? (
                        <span>
                           Recebido em {income.receivedDate}
                        </span>
                     ) : (
                        <span className="invisible select-none">Espaçador</span>
                     )}
                  </div>
               }
               right={
                  <StatusBadge tone={received ? 'success' : 'muted'}>
                     {received ? 'Recebido' : 'Em aberto'}
                  </StatusBadge>
               }
            />
         </ListItemLayout>
      )
   }, [onSelect])

   const renderDesktopItem = useCallback((income: Income) => {
      const received = !!income.receivedDate

      return (
         <ListItemRowDesktop
            onClick={() => onSelect(income)}
            variant="success"
         >
            <ListColDescription>
               {income.description}
            </ListColDescription>

            <ListColMuted span={4}>
               <div className="flex flex-col gap-0.5">
                  {income.expectedDate ? (
                     <span className="whitespace-nowrap">Previsto para {income.expectedDate}</span>
                  ) : null}
                  {income.receivedDate ? (
                     <span className="whitespace-nowrap">Recebido em {income.receivedDate}</span>
                  ) : null}
               </div>
            </ListColMuted>

            <ListColValue>
               {numberToCurrency(income.amount)}
            </ListColValue>
            <div className="col-span-2 flex items-center justify-end">
               <StatusBadge tone={received ? 'success' : 'muted'}>
                  {received ? 'Recebido' : 'Em aberto'}
               </StatusBadge>
            </div>
         </ListItemRowDesktop>
      )
   }, [onSelect])

   return (
      <ListLayout
         itens={incomes}
         emptyText="Nenhuma receita cadastrada"
         keyExtractor={(income) => income.rowIndex}
         renderMobileItem={renderMobileItem}
         renderDesktopItem={renderDesktopItem}
      />
   )
})
