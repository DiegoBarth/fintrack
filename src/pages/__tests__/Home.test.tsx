import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Home from '@/pages/Home'

const mockPrefetch = vi.fn()

vi.mock('@/contexts/PeriodContext', () => ({
  usePeriod: () => ({ month: '1', year: '2026' }),
}))

vi.mock('@tanstack/react-query', () => ({
  useQueryClient: () => ({ prefetchQuery: mockPrefetch }),
}))

vi.mock('@/services/incomeQuery', () => ({
  getIncomesQueryOptions: (year: string) => ({ queryKey: ['incomes', year] }),
}))
vi.mock('@/services/expenseQuery', () => ({
  getExpensesQueryOptions: (year: string) => ({ queryKey: ['expenses', year] }),
}))
vi.mock('@/services/commitmentQuery', () => ({
  getCommitmentsQueryOptions: (year: string) => ({ queryKey: ['commitments', year] }),
}))
vi.mock('@/services/dashboardQuery', () => ({
  getDashboardQueryOptions: (month: string, year: string) => ({ queryKey: ['dashboard', month, year] }),
}))

vi.mock('@/components/layout/Layout', () => ({
  Layout: ({ children, title, showPeriodoFilters, headerSlot }: any) => (
    <div data-testid="layout">
      <h1>{title}</h1>
      {headerSlot}
      {showPeriodoFilters && <span data-testid="period-filters" />}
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
vi.mock('@/components/home/Alerts', () => ({
  __esModule: true,
  default: () => <div data-testid="alerts">Alerts</div>,
}))
vi.mock('@/components/home/MonthlySummary', () => ({
  __esModule: true,
  default: () => <div data-testid="monthly-summary">MonthlySummary</div>,
}))
vi.mock('@/components/home/GeminiAdvisor', () => ({
  __esModule: true,
  default: () => <div data-testid="gemini-advisor">GeminiAdvisor</div>,
}))
vi.mock('@/components/home/HomeFallback', () => ({
  HomeFallback: () => <div data-testid="home-fallback">HomeFallback</div>,
}))

const mockUseSummary = vi.fn((): {
  summary: Record<string, never> | null
  isLoading: boolean
  isError: boolean
} => ({
  summary: {},
  isLoading: false,
  isError: false,
}))

vi.mock('@/hooks/useSummary', () => ({
  useSummary: () => mockUseSummary(),
}))

describe('Home', () => {
  const onLogout = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    mockUseSummary.mockReturnValue({
      summary: {},
      isLoading: false,
      isError: false,
    })
  })

  it('renders Layout with title Home', () => {
    render(<Home onLogout={onLogout} />)
    expect(screen.getByRole('heading', { name: 'Home' })).toBeInTheDocument()
  })

  it('passes onLogout and showPeriodoFilters to Layout', () => {
    render(<Home onLogout={onLogout} />)
    expect(screen.getByTestId('layout')).toBeInTheDocument()
    expect(screen.getByTestId('period-filters')).toBeInTheDocument()
  })

  it('renders ThemeToggle in header slot', () => {
    render(<Home onLogout={onLogout} />)
    expect(screen.getByTestId('theme-toggle')).toBeInTheDocument()
  })

  it('prefetches incomes expenses commitments and dashboard queries', () => {
    render(<Home onLogout={onLogout} />)
    expect(mockPrefetch).toHaveBeenCalledWith({ queryKey: ['incomes', '2026'] })
    expect(mockPrefetch).toHaveBeenCalledWith({ queryKey: ['expenses', '2026'] })
    expect(mockPrefetch).toHaveBeenCalledWith({ queryKey: ['commitments', '2026'] })
    expect(mockPrefetch).toHaveBeenCalledWith({ queryKey: ['dashboard', '1', '2026'] })
  })

  it('renders Alerts section', () => {
    render(<Home onLogout={onLogout} />)
    expect(screen.getByTestId('alerts')).toBeInTheDocument()
  })

  it('renders MonthlySummary section', () => {
    render(<Home onLogout={onLogout} />)
    expect(screen.getByTestId('monthly-summary')).toBeInTheDocument()
  })

  it('renders QuickActions in fixed bottom section', () => {
    render(<Home onLogout={onLogout} />)
    expect(screen.getByTestId('quick-actions')).toBeInTheDocument()
  })

  it('keeps the home skeleton until the first summary load finishes', () => {
    mockUseSummary.mockReturnValue({
      summary: null,
      isLoading: true,
      isError: false,
    })

    render(<Home onLogout={onLogout} />)
    expect(screen.getByTestId('home-fallback')).toBeInTheDocument()
    expect(screen.queryByTestId('monthly-summary')).not.toBeInTheDocument()
  })
})