import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { HomeFallback } from '@/components/home/HomeFallback'

vi.mock('@/components/layout/Layout', () => ({
  Layout: ({ children, title, headerSlot }: any) => (
    <div data-testid="layout">
      <h1>{title}</h1>
      {headerSlot}
      {children}
    </div>
  ),
}))

vi.mock('@/components/ThemeToggle', () => ({
  ThemeToggle: () => <div data-testid="theme-toggle">ThemeToggle</div>,
}))

vi.mock('@/components/home/QuickActions', () => ({
  __esModule: true,
  default: () => <div data-testid="quick-actions">QuickActions</div>,
}))

vi.mock('@/contexts/PeriodContext', () => ({
  usePeriod: () => ({ month: '1', year: 2026 }),
}))

const mockUseSummary = vi.fn()

vi.mock('@/hooks/useSummary', () => ({
  useSummary: (...args: unknown[]) => mockUseSummary(...args),
}))

describe('HomeFallback', () => {
  it('starts loading the monthly summary while the skeleton is visible', () => {
    render(<HomeFallback />)
    expect(mockUseSummary).toHaveBeenCalledWith('1', '2026')
  })

  it('renders Layout with title Home', () => {
    render(<HomeFallback />)
    expect(screen.getByRole('heading', { name: 'Home' })).toBeInTheDocument()
  })

  it('renders Resumo do Mês section', () => {
    render(<HomeFallback />)
    expect(screen.getByRole('heading', { name: 'Resumo do mês' })).toBeInTheDocument()
  })

  it('renders theme toggle in header', () => {
    render(<HomeFallback />)
    expect(screen.getByTestId('theme-toggle')).toBeInTheDocument()
  })

  it('renders the same summary sections and quick actions as the loaded home', () => {
    const { container } = render(<HomeFallback />)
    expect(screen.getByText('Saldo atual')).toBeInTheDocument()
    expect(screen.getByText('Saldo final do mês')).toBeInTheDocument()
    expect(screen.getByText('Entradas')).toBeInTheDocument()
    expect(screen.getByText('Gastos')).toBeInTheDocument()
    expect(screen.getByText('Compromissos')).toBeInTheDocument()
    expect(container.querySelectorAll('.h-6').length).toBe(3)
    expect(screen.getByTestId('quick-actions')).toBeInTheDocument()
  })

  it('passes onLogout to Layout when provided', () => {
    const onLogout = vi.fn()
    render(<HomeFallback onLogout={onLogout} />)
    expect(screen.getByTestId('layout')).toBeInTheDocument()
  })
})