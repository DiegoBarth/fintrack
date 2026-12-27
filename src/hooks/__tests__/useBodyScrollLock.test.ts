import { renderHook } from '@testing-library/react'
import { describe, it, expect, afterEach } from 'vitest'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'

describe('useBodyScrollLock', () => {
  afterEach(() => {
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
    document.body.style.position = ''
    document.body.style.top = ''
    document.body.style.width = ''
    document.body.style.paddingRight = ''
  })

  it('locks page scroll while active and restores it when released', () => {
    const { rerender } = renderHook(({ locked }) => useBodyScrollLock(locked), {
      initialProps: { locked: true },
    })

    expect(document.body.style.overflow).toBe('hidden')
    expect(document.body.style.position).toBe('fixed')
    expect(document.documentElement.style.overflow).toBe('hidden')

    rerender({ locked: false })

    expect(document.body.style.overflow).toBe('')
    expect(document.body.style.position).toBe('')
    expect(document.documentElement.style.overflow).toBe('')
  })

  it('keeps the page locked until every nested modal is closed', () => {
    const first = renderHook(({ locked }) => useBodyScrollLock(locked), {
      initialProps: { locked: true },
    })
    const second = renderHook(({ locked }) => useBodyScrollLock(locked), {
      initialProps: { locked: true },
    })

    first.rerender({ locked: false })

    expect(document.body.style.position).toBe('fixed')

    second.rerender({ locked: false })

    expect(document.body.style.position).toBe('')
    expect(document.body.style.overflow).toBe('')
  })
})
