import { useEffect } from 'react'

let lockCount = 0
let savedScrollY = 0
let savedHtmlOverflow = ''
let savedBodyStyles: {
  overflow: string
  position: string
  top: string
  width: string
  paddingRight: string
} | null = null

function lockBodyScroll() {
  if (lockCount === 0) {
    savedScrollY = window.scrollY
    savedHtmlOverflow = document.documentElement.style.overflow
    savedBodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
      paddingRight: document.body.style.paddingRight,
    }

    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.top = `-${savedScrollY}px`
    document.body.style.width = '100%'

    if (scrollbarGap > 0) {
      document.body.style.paddingRight = `${scrollbarGap}px`
    }
  }

  lockCount += 1
}

function unlockBodyScroll() {
  if (lockCount === 0) return

  lockCount -= 1
  if (lockCount > 0) return

  document.documentElement.style.overflow = savedHtmlOverflow

  if (savedBodyStyles) {
    document.body.style.overflow = savedBodyStyles.overflow
    document.body.style.position = savedBodyStyles.position
    document.body.style.top = savedBodyStyles.top
    document.body.style.width = savedBodyStyles.width
    document.body.style.paddingRight = savedBodyStyles.paddingRight
  }

  if (savedScrollY !== 0) {
    window.scrollTo(0, savedScrollY)
  }
  savedBodyStyles = null
}

/**
 * Prevents the page behind a modal from scrolling.
 * Nested modals share a lock counter so the page stays fixed until the last one closes.
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    lockBodyScroll()
    return () => unlockBodyScroll()
  }, [locked])
}
