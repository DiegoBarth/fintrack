import { useEffect, useState } from 'react'
import { usePeriod } from '@/contexts/PeriodContext'
import { numberToCurrency, currencyToNumber, formatCurrency } from '@/utils/formatters'
import { BaseModal } from '@/components/ui/BaseModal'
import { ConfirmModal } from '@/components/ui/ConfirmModal'
import type { Expense } from '@/types/Expense'
import { useExpense } from '@/hooks/useExpense'
import { useToast } from '@/contexts/toast';

interface EditExpenseModalProps {
   isOpen: boolean
   expense: Expense | null
   onClose: () => void
}

export default function EditExpenseModal({ isOpen, expense, onClose }: EditExpenseModalProps) {
   const { month, year } = usePeriod()
   const { update, remove, isSaving, isDeleting } = useExpense(month, String(year))
   const [isConfirmOpen, setIsConfirmOpen] = useState(false)

   const toast = useToast();

   const [amount, setAmount] = useState('')

   useEffect(() => {
      if (expense) {
         setAmount(numberToCurrency(expense.amount))
      }
   }, [expense])

   const handleUpdate = async () => {
      await update({
         rowIndex: expense!.rowIndex,
         amount: currencyToNumber(amount)
      });
      toast.success('Gasto atualizado com sucesso!');
      setAmount('');
      onClose();
   }

   const handleDelete = () => {
      setIsConfirmOpen(true)
   }

   const confirmDelete = async () => {
      await remove(expense!.rowIndex)
      toast.success('Gasto excluído com sucesso!')
      setAmount('')
      onClose()
   }

   if (!expense) return null

   const isLoading = isSaving || isDeleting

   return (
      <>
         <BaseModal
            isOpen={isOpen}
            onClose={onClose}
            title={expense.description}
            type="edit"
            isLoading={isLoading}
            loadingText={
               isSaving
                  ? 'Salvando...'
                  : isDeleting
                     ? 'Excluindo...'
                     : undefined
            }
            onSave={handleUpdate}
            onDelete={handleDelete}
            tone="expense"
         >
            <div>
               <div className="-mt-4 flex items-center justify-between bg-muted/30 p-3 rounded-lg border border-dashed text-xs text-muted-foreground">
                  <div>Categoria: <span className="font-medium text-foreground">{expense.category}</span></div>
                  <div>Data original: <span className="font-medium text-foreground">{expense.paymentDate}</span></div>
               </div>

               {/* Amount Input */}
               <div>
                  <label htmlFor="edit-expense-amount" className="block text-xs font-medium text-muted-foreground mb-1">
                     Valor
                  </label>
                  <input
                     id="edit-expense-amount"
                     aria-label="Valor do gasto em reais"
                     className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900
                     dark:text-gray-100 rounded-xl px-3 py-2.5 focus:ring-2"
                     value={amount}
                     onChange={e => setAmount(formatCurrency(e.target.value))}
                  />
               </div>
            </div>
         </BaseModal>
         <ConfirmModal
            isOpen={isConfirmOpen}
            onClose={() => setIsConfirmOpen(false)}
            title="Excluir gasto"
            message="Tem certeza que deseja excluir este gasto? Essa ação não poderá ser desfeita."
            confirmLabel="Excluir"
            onConfirm={confirmDelete}
            loading={isDeleting}
         />
      </>
   )
}