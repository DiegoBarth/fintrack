import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { PeriodFilters } from '@/components/home/PeriodFilters'

vi.mock('@/hooks/useSummary', () => ({
  useSummary: vi.fn(() => ({
    summary: { availableYears: [2024, 2025, 2026] },
    isLoading: false,
  })),
}))

describe('PeriodFilters', () => {
  const onMonthChange = vi.fn()
  const onYearChange = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders current month label', () => {
    render(
      <PeriodFilters month="1" year={2026} onMonthChange={onMonthChange} onYearChange={onYearChange} />
    )
    expect(screen.getByRole('button', { name: /Janeiro/ })).toBeInTheDocument()
  })

  it('renders Ano Inteiro when month is all', () => {
    render(
      <PeriodFilters month="all" year={2026} onMonthChange={onMonthChange} onYearChange={onYearChange} />
    )
    expect(screen.getByRole('button', { name: /Ano Inteiro/ })).toBeInTheDocument()
  })

  it('renders current year', () => {
    render(
      <PeriodFilters month="1" year={2025} onMonthChange={onMonthChange} onYearChange={onYearChange} />
    )
    expect(screen.getByRole('button', { name: '2025' })).toBeInTheDocument()
  })

  it('renders two dropdown triggers (month and year)', () => {
    render(
      <PeriodFilters month="1" year={2026} onMonthChange={onMonthChange} onYearChange={onYearChange} />
    )
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThanOrEqual(2)
  })

  it('changes month directly when the selection does not wrap the year', async () => {
    const user = userEvent.setup()
    render(
      <PeriodFilters month="12" year={2026} onMonthChange={onMonthChange} onYearChange={onYearChange} />
    )

    await user.click(screen.getByRole('button', { name: /Dezembro/ }))
    await user.click(screen.getByRole('menuitem', { name: 'Novembro' }))

    expect(onMonthChange).toHaveBeenCalledWith('11')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('asks before jumping from December to January', async () => {
    const user = userEvent.setup()
    const onPeriodChange = vi.fn()
    render(
      <PeriodFilters
        month="12"
        year={2026}
        onMonthChange={onMonthChange}
        onYearChange={onYearChange}
        onPeriodChange={onPeriodChange}
      />
    )

    await user.click(screen.getByRole('button', { name: /Dezembro/ }))
    await user.click(screen.getByRole('menuitem', { name: 'Janeiro' }))

    expect(onMonthChange).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText(/Deseja ir para Janeiro/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Manter 2026' }))

    expect(onMonthChange).toHaveBeenCalledWith('1')
    expect(onPeriodChange).not.toHaveBeenCalled()
  })

  it('applies month and year together after choosing a new year', async () => {
    const user = userEvent.setup()
    const onPeriodChange = vi.fn()
    render(
      <PeriodFilters
        month="12"
        year={2026}
        onMonthChange={onMonthChange}
        onYearChange={onYearChange}
        onPeriodChange={onPeriodChange}
      />
    )

    await user.click(screen.getByRole('button', { name: /Dezembro/ }))
    await user.click(screen.getByRole('menuitem', { name: 'Janeiro' }))
    await user.click(screen.getByRole('button', { name: 'Mudar o ano' }))
    await user.click(screen.getByRole('button', { name: '2027' }))

    expect(onPeriodChange).toHaveBeenCalledWith('1', 2027)
    expect(onMonthChange).not.toHaveBeenCalled()
    expect(onYearChange).not.toHaveBeenCalled()
  })

  it('keeps the current period when the year prompt is cancelled', async () => {
    const user = userEvent.setup()
    render(
      <PeriodFilters month="12" year={2026} onMonthChange={onMonthChange} onYearChange={onYearChange} />
    )

    await user.click(screen.getByRole('button', { name: /Dezembro/ }))
    await user.click(screen.getByRole('menuitem', { name: 'Janeiro' }))
    await user.click(screen.getByRole('button', { name: 'Cancelar' }))

    expect(onMonthChange).not.toHaveBeenCalled()
    expect(onYearChange).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('asks before jumping from January to December', async () => {
    const user = userEvent.setup()
    render(
      <PeriodFilters month="1" year={2027} onMonthChange={onMonthChange} onYearChange={onYearChange} />
    )

    await user.click(screen.getByRole('button', { name: /Janeiro/ }))
    await user.click(screen.getByRole('menuitem', { name: 'Dezembro' }))

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(onMonthChange).not.toHaveBeenCalled()
  })
})