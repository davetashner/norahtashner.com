import { useTheme } from '../context/ThemeContext'
import './PaletteToggle.css'

function PaletteToggle({ compact = false }) {
  const { palette, setPalette } = useTheme()
  const isPink = palette === 'pink-purple'

  return (
    <div
      className={`palette-toggle ${compact ? 'palette-toggle--compact' : ''} ${
        isPink ? 'is-pink' : 'is-blue'
      }`}
      role="group"
      aria-label="Color theme"
    >
      <span className="palette-toggle-slider" aria-hidden="true" />
      <button
        type="button"
        className={`palette-option ${!isPink ? 'active' : ''}`}
        aria-pressed={!isPink}
        aria-label="Blue and White theme"
        onClick={() => setPalette('blue')}
      >
        <span className="palette-swatch palette-swatch--blue" aria-hidden="true" />
        <span className="palette-label">Blue</span>
      </button>
      <button
        type="button"
        className={`palette-option ${isPink ? 'active' : ''}`}
        aria-pressed={isPink}
        aria-label="Pink and Purple theme"
        onClick={() => setPalette('pink-purple')}
      >
        <span className="palette-swatch palette-swatch--pink" aria-hidden="true" />
        <span className="palette-label">Pink</span>
      </button>
    </div>
  )
}

export default PaletteToggle
