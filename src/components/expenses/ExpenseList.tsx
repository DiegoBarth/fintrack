import { memo, useCallback } from 'react'
import { ListLayout } from '@/components/layout/ListLayout'
import { ListItemLayout } from '@/components/layout/ListItemLayout'
import type { Expense } from '@/types/Expense'
import { numberToCurrency } from '@/utils/formatters'
import { ListItemHeaderMobile } from '@/components/layout/ListItemHeaderMobile'
import { ListItemFooterMobile } from '@/components/layout/ListItemFooterMobile'
import { ListItemRowDesktop } from '@/components/layout/ListItemRowDesktop'
import { ListColDescription } from '@/components/layout/ListColDescription'
import { ListColMuted } from '@/components/layout/ListColMuted'
import { ListColValue } from '@/components/layout/ListColValue'
import { StatusBadge } from '@/components/ui/StatusBadge'

interface Props {
  expenses: Expense[]
  onSelect: (expense: Expense) => void
}

export const ExpenseList = memo(function ExpenseList({ expenses, onSelect }: Props) {
  const renderMobileItem = useCallback((expense: Expense) => (
    <ListItemLayout
      onClick={() => onSelect(expense)}
      className="border-l-[3px] border-l-rose-500 p-3.5"
    >
      <ListItemHeaderMobile
        title={expense.description}
        right={numberToCurrency(expense.amount)}
      />

      <ListItemFooterMobile
        left={<span>Pago em {expense.paymentDate}</span>}
        right={<StatusBadge>{expense.category}</StatusBadge>}
      />
    </ListItemLayout>
  ), [onSelect])

  const renderDesktopItem = useCallback((expense: Expense) => (
    <ListItemRowDesktop
      onClick={() => onSelect(expense)}
    >
      <ListColDescription>
        {expense.description}
      </ListColDescription>
      <ListColMuted span={3}>
        <StatusBadge>{expense.category ?? '-'}</StatusBadge>
      </ListColMuted>

      <ListColMuted span={3}>
        <span className="whitespace-nowrap">Pago em {expense.paymentDate}</span>
      </ListColMuted>

      <ListColValue>
        {numberToCurrency(expense.amount)}
      </ListColValue>
    </ListItemRowDesktop>
  ), [onSelect])

  return (
    <ListLayout
      itens={expenses}
      emptyText="Nenhum gasto cadastrado"
      keyExtractor={(expense) => expense.rowIndex}
      renderMobileItem={renderMobileItem}
      renderDesktopItem={renderDesktopItem}
    />
  )
})
