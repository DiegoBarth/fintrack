import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { CreditCardSummary } from '@/types/Dashboard'
import { numberToCurrency } from '@/utils/formatters'
import { SWIPE_MIN_DISTANCE_PX } from '@/config/constants'
import { cardImageSrc } from '@/utils/cardImageSrc'

interface Props {
  cards: CreditCardSummary[]
}

export default function CreditCards({ cards }: Props) {
  const [active, setActive] = useState(0)
  const [startX, setStartX] = useState<number | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [hiddenImages, setHiddenImages] = useState<Record<string, boolean>>({})

  if (!cards.length) return null

  function getStyle(index: number) {
    const pos = index - active
    const centerBase = 'translateX(-50%)'

    if (pos === 0) {
      return {
        transform: `${centerBase} scale(1)`,
        opacity: 1,
        zIndex: 30,
      }
    }

    if (pos === -1 || pos === 1) {
      return {
        transform: `translateX(${pos * 240}px) ${centerBase} translateY(-25px) scale(0.75)`,
        opacity: 0.6,
        zIndex: 20,
      }
    }

    return {
      transform: `${centerBase} scale(0.5)`,
      opacity: 0,
      pointerEvents: 'none' as const,
      zIndex: 10
    }
  }

  const handleStart = (clientX: number) => {
    setStartX(clientX)
    setIsDragging(true)
  }

  const handleMove = (clientX: number) => {
    if (!isDragging || startX === null) return

    const diff = startX - clientX

    if (Math.abs(diff) > SWIPE_MIN_DISTANCE_PX) {
      if (diff > 0 && active < cards.length - 1) {
        setActive(prev => prev + 1)
        handleEnd()
      } else if (diff < 0 && active > 0) {
        setActive(prev => prev - 1)
        handleEnd()
      }
    }
  }

  const handleEnd = () => {
    setIsDragging(false)
    setStartX(null)
  }

  return (
    <section className="relative mt-2 h-[420px] select-none overflow-hidden sm:h-[460px]">
      <div className="flex items-center justify-between mb-4 px-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Cartões</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 dark:text-gray-300">
            {active + 1} / {cards.length}
          </span>
        </div>
      </div>

      <div
        className="relative mx-auto h-full w-full max-w-4xl touch-pan-y"
        onTouchStart={(e) => handleStart(e.targetTouches[0].clientX)}
        onTouchMove={(e) => handleMove(e.targetTouches[0].clientX)}
        onTouchEnd={handleEnd}

        onMouseDown={(e) => handleStart(e.clientX)}
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
      >
        {cards.map((c, index) => {
          const imageSrc = cardImageSrc(c.image)
          return (
          <div
            key={c.cardName}
            className={`
                     absolute left-1/2 
                     top-6 sm:top-10
                     w-[75%] sm:w-80
                     rounded-2xl border border-border bg-card p-4
                     transition-all duration-500 ease-out
                     ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}
                  `}
            style={getStyle(index)}
            onClick={() => !isDragging && setActive(index)}
          >
            {(!imageSrc || hiddenImages[c.cardName]) && (
              <div className="mb-3 flex aspect-[1.586/1] w-full items-end rounded-lg bg-foreground px-3 py-2 text-background">
                <span className="text-sm tracking-wide">{c.cardName}</span>
              </div>
            )}
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={c.cardName}
                referrerPolicy="no-referrer"
                className={
                  hiddenImages[c.cardName]
                    ? 'sr-only'
                    : 'pointer-events-none mb-3 aspect-[1.586/1] h-auto w-full rounded-lg object-cover'
                }
                onError={() => setHiddenImages((current) => ({ ...current, [c.cardName]: true }))}
              />
            ) : null}

            <h3 className="text-gray-900 dark:text-gray-100 font-semibold text-lg">{c.cardName}</h3>

            <div className="mt-2 space-y-1 text-xs sm:text-sm">
              <div className="flex justify-between border-b border-zinc-800/50 pb-1">
                <span className="text-gray-900 dark:text-gray-100">Fatura:</span>
                <span className="text-gray-900 dark:text-gray-100 font-medium">
                  {numberToCurrency(c.statementTotal)}
                </span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-gray-900 dark:text-gray-100">Disponível:</span>
                <span className="font-medium text-foreground">
                  {numberToCurrency(c.availableLimit)}
                </span>
              </div>
            </div>
          </div>
          )
        })}
      </div>

      <div className="hidden lg:block">
        <button
          onClick={() => setActive(a => Math.max(0, a - 1))}
          disabled={active === 0}
          className="absolute top-1/2 left-10 z-50 -translate-y-1/2 border border-border bg-card p-2 hover:bg-muted disabled:pointer-events-none disabled:opacity-0"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700 dark:text-gray-200" />
        </button>
        <button
          onClick={() => setActive(a => Math.min(cards.length - 1, a + 1))}
          disabled={active === cards.length - 1}
          className="absolute top-1/2 right-10 z-50 -translate-y-1/2 border border-border bg-card p-2 hover:bg-muted disabled:pointer-events-none disabled:opacity-0"
        >
          <ChevronRight className="w-6 h-6 text-gray-700 dark:text-gray-200" />
        </button>
      </div>

      {cards.length > 1 ? (
        <div className="absolute bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-2">
          {cards.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="relative flex h-8 w-8 items-center justify-center"
              aria-label={`Ir para cartão ${i + 1}`}
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${i === active
                  ? 'w-6 bg-foreground'
                  : 'w-2 bg-border'
                  }`}
              />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  )
}