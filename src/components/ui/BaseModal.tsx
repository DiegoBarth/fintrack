import { useEffect } from 'react'
import { useFocusTrap } from '@/hooks/useFocusTrap'

interface BaseModalProps {
   isOpen: boolean
   onClose: () => void
   title?: string
   children: React.ReactNode
   type: 'create' | 'edit'
   onSave?: () => void
   onDelete?: () => void
   isLoading?: boolean
   loadingText?: string
}

/**
 * Base modal with full accessibility.
 * * a11y Features:
 * - ARIA attributes (role, aria-modal, aria-labelledby)
 * - Focus trap (Tab cycles only within the modal)
 * - Escape key to close
 * - Screen reader friendly
 * - Restores focus on close
 * * WCAG 2.1 compliant: 2.1.2, 2.4.3, 4.1.2
 */
export function BaseModal({
   isOpen,
   onClose,
   title,
   children,
   type,
   onSave,
   onDelete,
   isLoading = false,
   loadingText = 'Salvando...'
}: BaseModalProps) {
   const trapRef = useFocusTrap(isOpen)

   // Closes modal with Escape key (a11y)
   useEffect(() => {
      if (!isOpen) return

      function handleEscape(e: KeyboardEvent) {
         if (e.key === 'Escape' && !isLoading) {
            onClose()
         }
      }

      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
   }, [isOpen, isLoading, onClose])

   if (!isOpen) return null

   return (
      <div
         className="fixed inset-0 z-50 flex justify-center items-end md:items-center"
         role="dialog"
         aria-modal="true"
         aria-labelledby={title ? 'modal-titulo' : undefined}
      >
         {/* Overlay / Backdrop */}
         <div
            className="absolute inset-0 bg-black/40 dark:bg-black/70"
            onClick={isLoading ? undefined : onClose}
         />

         {/* Container com focus trap */}
         <div
            ref={trapRef}
            className="relative flex max-h-[90vh] w-full flex-col border border-border bg-card md:w-[400px]"
         >
            {/* Header */}
            {title && (
               <div className="flex items-center justify-between p-4 border-b dark:border-gray-700 flex-shrink-0">
                  <h2 id="modal-titulo" className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
                  <button
                     onClick={isLoading ? undefined : onClose}
                     disabled={isLoading}
                     aria-label="Fechar modal"
                     className={`text-sm text-muted-foreground hover:text-gray-700 dark:hover:text-gray-300 transition
                        ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                     Fechar
                  </button>
               </div>
            )}

            {/* Scrollable Content Area */}
            <div className="px-6 pb-6 pt-4 overflow-y-auto flex-1">{children}</div>
            {/* Smart Footer Actions */}
            <div className="flex gap-2 p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/30 flex-shrink-0">
               <button
                  onClick={onClose}
                  disabled={isLoading}
                  aria-label="Cancelar e fechar modal"
                  className="flex-1 border border-border bg-card p-2 text-sm font-medium text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
               >
                  Cancelar
               </button>

               {type === 'edit' && onDelete && (
                  <button
                     onClick={onDelete}
                     type="button"
                     disabled={isLoading}
                     aria-label="Excluir registro permanentemente"
                     className="flex-1 bg-destructive p-2 text-sm font-medium text-destructive-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                     {isLoading && loadingText === 'Excluindo...' ? 'Excluindo...' : 'Excluir'}
                  </button>
               )}

               {onSave && (
                  <button
                     onClick={onSave}
                     aria-label={type === 'create' ? 'Salvar novo registro' : 'Salvar alterações'}
                     type="button"
                     disabled={isLoading}
                     className="flex-1 bg-foreground p-2 text-sm font-medium text-background hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                     {isLoading && loadingText !== 'Excluindo...' ? loadingText : 'Salvar'}
                  </button>
               )}
            </div>
         </div>
      </div>
   )
}