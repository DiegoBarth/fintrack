import { Fragment, type ReactNode } from 'react'
import { Inbox } from 'lucide-react'

interface ListLayoutProps<T> {
  itens: T[]
  emptyText: string
  keyExtractor: (item: T) => string | number
  renderMobileItem: (item: T) => ReactNode
  renderDesktopItem: (item: T) => ReactNode
  mobileClassName?: string
  desktopClassName?: string
}

export function ListLayout<T>({
  itens,
  emptyText,
  keyExtractor,
  renderMobileItem,
  renderDesktopItem,
  mobileClassName = 'space-y-3 sm:hidden',
  desktopClassName = 'hidden sm:grid grid-cols-12 gap-3',
}: ListLayoutProps<T>) {
  if (itens.length === 0) {
    return (
      <div className="mt-4 border border-dashed border-border px-6 py-10 text-center">
        <Inbox className="mx-auto mb-3 h-5 w-5 text-muted-foreground" />
        <h3 className="text-sm font-medium text-foreground">
          {emptyText}
        </h3>
      </div>
    )
  }

  return (
    <>
      <div className={mobileClassName}>
        {itens.map(item => (
          <Fragment key={keyExtractor(item)}>
            {renderMobileItem(item)}
          </Fragment>
        ))}
      </div>

      <div className={desktopClassName}>
        {itens.map(item => (
          <Fragment key={keyExtractor(item)}>
            {renderDesktopItem(item)}
          </Fragment>
        ))}
      </div>
    </>
  )
}