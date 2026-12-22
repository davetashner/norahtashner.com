import SubscribeButton from './SubscribeButton'
import { useOptionalTheme } from '../context/ThemeContext'
import './Hero.css'

function Hero() {
  const themeContext = useOptionalTheme()
  const isPink = themeContext?.palette === 'pink-purple'

  return (
    <section className="hero">
      <div className="hero-stage">
        <div className="hero-sparkles" aria-hidden="true">
          <span className="sparkle sparkle-1" />
          <span className="sparkle sparkle-2" />
          <span className="sparkle sparkle-3" />
          <span className="sparkle sparkle-4" />
          <span className="sparkle sparkle-5" />
          <span className="sparkle sparkle-6" />
        </div>

        <div className="hero-decorations" aria-hidden="true">
          <span className="decoration star-1">✦</span>
          <span className="decoration star-2">★</span>
          <span className="decoration heart">&#9829;</span>
          <span className="decoration note">&#9835;</span>
        </div>

        <div className="hero-content">
          <div className="podcast-cover-wrapper">
            <div className="cover-ring" aria-hidden="true" />
            <div className="cover-glow" aria-hidden="true" />
            <img
              src="https://i.scdn.co/image/ab6765630000ba8a4d1be8b00a22d9c52192d5ee"
              alt="Norah's Notes Podcast cover art"
              className="podcast-cover"
              loading="eager"
              fetchPriority="high"
            />
            <span className="cover-sticker" aria-hidden="true">
              🎙️ Kid-Made!
            </span>
          </div>

          <div className="hero-text">
            <div className="hero-top-pills">
              <span className="hero-badge">
                <span aria-hidden="true">✨</span> Podcast · Games · Stories · Songs
              </span>
              {themeContext && (
                <button
                  type="button"
                  className="hero-palette-chip"
                  onClick={themeContext.togglePalette}
                >
                  <span
                    className={`hero-palette-dot ${isPink ? 'is-blue' : 'is-pink'}`}
                    aria-hidden="true"
                  />
                  {isPink ? 'Try Blue & White' : 'Try Pink & Purple'}
                </button>
              )}
            </div>

            <h1 className="podcast-title">Norah&apos;s Notes Podcast</h1>

            <p className="podcast-tagline">
              Giggles, jokes, and imaginative stories told by a seven-year-old
            </p>

            <p className="podcast-description">
              A family-friendly audio program perfect for car rides, bedtime, or quiet time.
              Spark laughter and creativity while celebrating a child&apos;s joyful view of the world.
            </p>

            <div className="hero-cta">
              <SubscribeButton />
              <a href="#episodes" className="hero-listen-jump">
                <span aria-hidden="true">▶</span> Listen here
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
