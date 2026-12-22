import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '../context/ThemeContext'
import PaletteToggle from './PaletteToggle'

function renderWithTheme(component) {
  return render(<ThemeProvider>{component}</ThemeProvider>)
}

describe('PaletteToggle', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.getItem.mockReturnValue(null)
    document.documentElement.removeAttribute('data-palette')
    document.documentElement.removeAttribute('data-theme')
  })

  it('defaults to the Blue and White theme', () => {
    renderWithTheme(<PaletteToggle />)
    expect(screen.getByRole('button', { name: /blue and white theme/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
    expect(screen.getByRole('button', { name: /pink and purple theme/i })).toHaveAttribute(
      'aria-pressed',
      'false'
    )
    expect(document.documentElement.getAttribute('data-palette')).toBe('blue')
  })

  it('switches to Pink and Purple when clicked and persists to localStorage', async () => {
    const user = userEvent.setup()
    renderWithTheme(<PaletteToggle />)

    await user.click(screen.getByRole('button', { name: /pink and purple theme/i }))
    expect(document.documentElement.getAttribute('data-palette')).toBe('pink-purple')
    expect(localStorage.setItem).toHaveBeenCalledWith('palette', 'pink-purple')
    expect(screen.getByRole('button', { name: /pink and purple theme/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  })

  it('switches back to Blue and White when clicked', async () => {
    localStorage.getItem.mockImplementation((key) =>
      key === 'palette' ? 'pink-purple' : null
    )
    const user = userEvent.setup()
    renderWithTheme(<PaletteToggle />)

    expect(document.documentElement.getAttribute('data-palette')).toBe('pink-purple')
    await user.click(screen.getByRole('button', { name: /blue and white theme/i }))
    expect(document.documentElement.getAttribute('data-palette')).toBe('blue')
  })
})
