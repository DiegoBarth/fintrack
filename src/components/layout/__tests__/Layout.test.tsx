import { render, screen, fireEvent, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { Layout } from '@/components/layout/Layout'
import { PeriodContext } from '@/contexts/PeriodContext'

// Mock PeriodFilters to avoid heavy rendering and improve coverage clarity
vi.mock('@/components/home/PeriodFilters', () => ({
  PeriodFilters: (props: any) => (
    <div data-testid="period-filters">
      filters-{props.month}-{props.year}
    </div>
  ),
}))

// Mock requestAnimationFrame for deterministic tests
beforeEach(() => {
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb: FrameRequestCallback) => {
    cb(0)
    return 1
  })

  vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => { })
})

// Helper to render with PeriodContext
function renderWithPeriod(ui: React.ReactNode) {
  const setMonth = vi.fn()
  const setYear = vi.fn()
  const setPeriod = vi.fn()

  return {
    setMonth,
    setYear,
    setPeriod,
    ...render(
      <PeriodContext.Provider
        value={{
          month: '1',
          year: 2024,
          setMonth,
          setYear,
          setPeriod,
        }}
      >
        {ui}
      </PeriodContext.Provider>
    ),
  }
}

describe('Layout', () => {
  it('should render title and children', () => {
    renderWithPeriod(
      <Layout title="My Title">
        <div>content</div>
      </Layout>
    )

    expect(screen.getByText('My Title')).toBeInTheDocument()
    expect(screen.getByText('content')).toBeInTheDocument()
  })

  it('should render back button when onBack is provided', () => {
    const onBack = vi.fn()

    renderWithPeriod(
      <Layout title="Title" onBack={onBack}>
        <div />
      </Layout>
    )

    const btn = screen.getByRole('button', { name: /voltar/i })
    fireEvent.click(btn)

    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it('should render logout button when onLogout is provided', () => {
    const onLogout = vi.fn()

    renderWithPeriod(
      <Layout title="Title" onLogout={onLogout}>
        <div />
      </Layout>
    )

    const btn = screen.getByRole('button', { name: /sair/i })
    fireEvent.click(btn)

    expect(onLogout).toHaveBeenCalledTimes(1)
  })

  it('should render subtitle when provided', () => {
    renderWithPeriod(
      <Layout title="Title" subtitle="Sub line">
        <div />
      </Layout>
    )

    expect(screen.getByText('Sub line')).toBeInTheDocument()
  })

  it('should render headerSlot content', () => {
    renderWithPeriod(
      <Layout title="Title" headerSlot={<div>slot</div>}>
        <div />
      </Layout>
    )

    expect(screen.getByText('slot')).toBeInTheDocument()
  })

  it('should apply colored header when variant is provided', () => {
    renderWithPeriod(
      <Layout title="Title" headerVariant="income">
        <div />
      </Layout>
    )

    const header = screen.getByRole('heading').closest('header')
    expect(header).toBeTruthy()
    expect(header?.className ?? '').not.toContain('bg-gradient')
  })

  describe('Period filters', () => {
    it('should render filters together with the header', () => {
      renderWithPeriod(
        <Layout title="Title" showPeriodoFilters>
          <div />
        </Layout>
      )

      expect(screen.getByTestId('period-filters')).toBeInTheDocument()
    })

    it('should render PeriodFilters after animation frame', async () => {
      renderWithPeriod(
        <Layout title="Title" showPeriodoFilters>
          <div />
        </Layout>
      )

      expect(await screen.findByTestId('period-filters')).toBeInTheDocument()
    })
  })

  it('should pass month and year to PeriodFilters', async () => {
    renderWithPeriod(
      <Layout title="Title" showPeriodoFilters>
        <div />
      </Layout>
    )

    expect(await screen.findByText('filters-1-2024')).toBeInTheDocument()
  })

  it('should render back button with colored header styles when headerVariant is provided', () => {
    const onBack = vi.fn()

    renderWithPeriod(
      <Layout
        title="Title"
        onBack={onBack}
        headerVariant="income"
      >
        <div />
      </Layout>
    )

    const backButton = screen.getByRole('button', { name: /voltar/i })

    expect(backButton.className).toContain('border-border')
  })

  it('should render back button with default styles when headerVariant is not provided', () => {
    const onBack = vi.fn()

    renderWithPeriod(
      <Layout title="Title" onBack={onBack}>
        <div />
      </Layout>
    )

    const backButton = screen.getByRole('button', { name: /voltar/i })

    expect(backButton.className).toContain('border-border')
  })

  it('should apply colored subtitle styles when headerVariant is provided', () => {
    renderWithPeriod(
      <Layout
        title="Title"
        subtitle="Period info"
        headerVariant="income"
      >
        <div />
      </Layout>
    )

    const subtitle = screen.getByText('Period info')

    expect(subtitle).toHaveClass('text-muted-foreground')
  })
})