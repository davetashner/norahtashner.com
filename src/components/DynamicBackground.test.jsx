import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render } from '@testing-library/react'
import { ThemeProvider } from '../context/ThemeContext'
import DynamicBackground from './DynamicBackground'

describe('DynamicBackground', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.getItem.mockReturnValue(null)
  })

  it('renders decorative background layers and canvas', () => {
    const { container } = render(
      <ThemeProvider>
        <DynamicBackground />
      </ThemeProvider>
    )

    const bg = container.querySelector('.dynamic-bg')
    expect(bg).toBeInTheDocument()
    expect(bg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('.bg-orb')).toHaveLength(4)
    expect(container.querySelectorAll('.bg-wave')).toHaveLength(2)
    expect(container.querySelector('canvas.dynamic-bg-canvas')).toBeInTheDocument()
  })
})
