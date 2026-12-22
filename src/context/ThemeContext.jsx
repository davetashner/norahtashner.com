import { createContext, useContext, useState, useEffect } from 'react'
import PropTypes from 'prop-types'

const ThemeContext = createContext(undefined)

const VALID_PALETTES = ['blue', 'pink-purple']

function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

function getInitialTheme() {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('theme')
    if (stored === 'dark' || stored === 'light') {
      return stored
    }
  }
  return getSystemTheme()
}

function getInitialPalette() {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    const fromQuery = params.get('palette') || params.get('color')
    if (fromQuery === 'pink' || fromQuery === 'purple' || fromQuery === 'pink-purple') {
      return 'pink-purple'
    }
    if (fromQuery === 'blue' || fromQuery === 'blue-white') {
      return 'blue'
    }
    const stored = localStorage.getItem('palette')
    if (VALID_PALETTES.includes(stored)) {
      return stored
    }
  }
  return 'blue'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)
  const [palette, setPaletteState] = useState(getInitialPalette)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-palette', palette)
    localStorage.setItem('palette', palette)

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      const color =
        palette === 'pink-purple'
          ? theme === 'dark'
            ? '#1a0a2e'
            : '#ec4899'
          : theme === 'dark'
            ? '#07142b'
            : '#1d6ef2'
      metaTheme.setAttribute('content', color)
    }
  }, [palette, theme])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = (e) => {
      const stored = localStorage.getItem('theme')
      if (!stored) {
        setTheme(e.matches ? 'dark' : 'light')
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const setPalette = (nextPalette) => {
    if (VALID_PALETTES.includes(nextPalette)) {
      setPaletteState(nextPalette)
    }
  }

  const togglePalette = () => {
    setPaletteState((prev) => (prev === 'blue' ? 'pink-purple' : 'blue'))
  }

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, palette, setPalette, togglePalette }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOptionalTheme() {
  return useContext(ThemeContext)
}
