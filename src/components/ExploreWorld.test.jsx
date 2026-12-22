import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ExploreWorld from './ExploreWorld'

describe('ExploreWorld', () => {
  it('renders Games, Stories, and Songs showcase cards', () => {
    render(
      <MemoryRouter>
        <ExploreWorld />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: /explore norah's world/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /see all .* games/i })).toHaveAttribute('href', '/games')
    expect(screen.getByRole('link', { name: /read all .* stories/i })).toHaveAttribute(
      'href',
      '/stories'
    )
    expect(screen.getByRole('link', { name: /listen to all .* songs/i })).toHaveAttribute(
      'href',
      '/songs'
    )
  })

  it('includes a Surprise Me button', () => {
    render(
      <MemoryRouter>
        <ExploreWorld />
      </MemoryRouter>
    )

    expect(screen.getByRole('button', { name: /surprise me/i })).toBeInTheDocument()
  })
})
