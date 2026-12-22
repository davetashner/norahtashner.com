import { Link, useNavigate } from 'react-router-dom'
import { GAMES } from '../data/games'
import { STORIES } from '../data/stories'
import { SONGS } from '../data/songs'
import './ExploreWorld.css'

const ALL_ADVENTURES = [
  ...GAMES.map((g) => ({ to: g.to, label: g.title })),
  ...STORIES.map((s) => ({ to: s.to, label: s.title })),
  { to: '/songs', label: "Norah's Songs" },
]

function ExploreWorld() {
  const navigate = useNavigate()

  const handleSurprise = () => {
    const pick = ALL_ADVENTURES[Math.floor(Math.random() * ALL_ADVENTURES.length)]
    navigate(pick.to)
  }

  const featuredGames = [GAMES[4], GAMES[0]].filter(Boolean)
  const featuredStories = STORIES.slice(0, 2)
  const featuredSongs = SONGS.slice(0, 3)

  return (
    <section className="explore-world" aria-labelledby="explore-world-heading">
      <div className="explore-header">
        <span className="section-kicker">
          <span aria-hidden="true">🌈</span> Play · Read · Sing
        </span>
        <h2 id="explore-world-heading" className="section-title">
          Explore Norah&apos;s World
        </h2>
        <p className="explore-subtitle">
          Jump into browser games, illustrated picture books, and silly original songs!
        </p>
        <button type="button" className="surprise-btn" onClick={handleSurprise}>
          <span className="surprise-dice" aria-hidden="true">
            🎲
          </span>
          Surprise Me!
        </button>
      </div>

      <div className="explore-grid">
        {/* Games Hub Card */}
        <article className="world-card world-card--games">
          <div className="world-card-top">
            <span className="world-pill">🎮 {GAMES.length} Browser Games</span>
            <h3 className="world-card-title">Play Games</h3>
            <p className="world-card-desc">
              Explore Melody Meadow, build a unicorn kitty, or hop lily pads with Nug the frog.
            </p>
          </div>

          <div className="world-thumbs world-thumbs--two">
            {featuredGames.map((game) => (
              <Link
                key={game.id}
                to={game.to}
                className="world-thumb"
                aria-label={`Play ${game.title}`}
              >
                <img
                  src={game.image}
                  alt={game.imageAlt}
                  loading="lazy"
                  style={{ objectPosition: game.imagePosition }}
                />
                <span className="world-thumb-label">{game.menuLabel}</span>
              </Link>
            ))}
          </div>

          <Link to="/games" className="world-card-cta">
            See all {GAMES.length} games <span aria-hidden="true">→</span>
          </Link>
        </article>

        {/* Stories Hub Card */}
        <article className="world-card world-card--stories">
          <div className="world-card-top">
            <span className="world-pill">📖 {STORIES.length} Picture Books</span>
            <h3 className="world-card-title">Read Stories</h3>
            <p className="world-card-desc">
              Travel the world with Potato the corgi and Camille, with read-aloud audio and
              printable booklets.
            </p>
          </div>

          <div className="world-thumbs world-thumbs--two">
            {featuredStories.map((story) => (
              <Link
                key={story.id}
                to={story.to}
                className="world-thumb"
                aria-label={`Read ${story.title}`}
              >
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  loading="lazy"
                  style={{ objectPosition: story.imagePosition }}
                />
                <span className="world-thumb-label">{story.menuLabel}</span>
              </Link>
            ))}
          </div>

          <Link to="/stories" className="world-card-cta">
            Read all {STORIES.length} stories <span aria-hidden="true">→</span>
          </Link>
        </article>

        {/* Songs Hub Card */}
        <article className="world-card world-card--songs">
          <div className="world-card-top">
            <span className="world-pill">🎵 {SONGS.length} Original Songs</span>
            <h3 className="world-card-title">Sing Along</h3>
            <p className="world-card-desc">
              Dance to Obi Bear, Penny Wenny Pumpkin Pie, Fishy Fishes, and more with full lyrics!
            </p>
          </div>

          <ul className="world-song-list">
            {featuredSongs.map((song) => (
              <li key={song.id}>
                <Link to="/songs" className="world-song-pill">
                  <span className="song-eq" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="world-song-name">{song.title}</span>
                  <span className="world-song-tag">{song.tag}</span>
                </Link>
              </li>
            ))}
          </ul>

          <Link to="/songs" className="world-card-cta">
            Listen to all {SONGS.length} songs <span aria-hidden="true">→</span>
          </Link>
        </article>
      </div>
    </section>
  )
}

export default ExploreWorld
