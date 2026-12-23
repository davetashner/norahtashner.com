import { useEffect, useRef, useState } from 'react'
import WaveformPlayer from '../components/WaveformPlayer'
import { SONGS } from '../data/songs'
import audioWaveforms from '../data/audioWaveforms.json'
import './GamesPage.css'
import './SongsPage.css'

// One <audio> element plays every song, so starting a song stops the one before it, and when a song
// finishes the next one starts.
function SongsPage() {
  const audioRef = useRef(null)
  const pendingSeekRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [openLyrics, setOpenLyrics] = useState(() => new Set())

  const current = currentIndex === null ? null : SONGS[currentIndex]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || currentIndex === null) return
    if (pendingSeekRef.current !== null) {
      audio.currentTime = pendingSeekRef.current
      pendingSeekRef.current = null
    }
    audio.play()?.catch?.(() => setIsPlaying(false))
  }, [currentIndex])

  function playSong(index) {
    const audio = audioRef.current
    if (index === currentIndex) {
      if (audio.paused) audio.play()?.catch?.(() => setIsPlaying(false))
      else audio.pause()
      return
    }
    setCurrentTime(0)
    setCurrentIndex(index)
  }

  function handleEnded() {
    setIsPlaying(false)
    if (currentIndex !== null && currentIndex < SONGS.length - 1) {
      setCurrentTime(0)
      setCurrentIndex(currentIndex + 1)
    }
  }

  function seekSong(index, seconds, song) {
    const audio = audioRef.current
    const maxDur =
      index === currentIndex && audio?.duration && Number.isFinite(audio.duration)
        ? audio.duration
        : song.durationSeconds
    const clamped = Math.min(maxDur, Math.max(0, seconds))
    if (index !== currentIndex) {
      pendingSeekRef.current = clamped
      setCurrentTime(clamped)
      setCurrentIndex(index)
      return
    }
    audio.currentTime = clamped
    setCurrentTime(clamped)
  }

  function skipSong(index, delta, song) {
    const base = index === currentIndex ? audioRef.current?.currentTime ?? currentTime : 0
    seekSong(index, base + delta, song)
  }

  function prevSong(index) {
    if (index <= 0) return
    setCurrentTime(0)
    setCurrentIndex(index - 1)
  }

  function nextSong(index) {
    if (index + 1 >= SONGS.length) return
    setCurrentTime(0)
    setCurrentIndex(index + 1)
  }

  function toggleLyrics(id) {
    setOpenLyrics((open) => {
      const next = new Set(open)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <section className="games-page songs-page">
      <h1 className="games-title">Norah&apos;s Songs</h1>
      <p className="games-subtitle">
        Songs about Obi Bear, Penny and the whole pet crew. Press play and sing along!
      </p>

      <audio
        ref={audioRef}
        src={current?.src}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={handleEnded}
      />

      <ol className="songs-list">
        {SONGS.map((song, index) => {
          const isCurrent = index === currentIndex
          const playingThis = isCurrent && isPlaying
          const lyricsOpen = openLyrics.has(song.id)
          return (
            <li key={song.id} className={`song-card${isCurrent ? ' song-card-current' : ''}`}>
              <div className="song-head">
                <div className="song-info">
                  <h2 className="song-title">{song.title}</h2>
                  <p className="song-desc">{song.description}</p>
                </div>
                <span className="song-tag">{song.tag}</span>
              </div>

              <div className="song-waveform-wrap">
                <WaveformPlayer
                  compact
                  peaks={audioWaveforms.songs?.[song.id]}
                  trackKey={song.id}
                  currentTime={isCurrent ? currentTime : 0}
                  duration={song.durationSeconds}
                  isPlaying={playingThis}
                  playLabel={`${playingThis ? 'Pause' : 'Play'} ${song.title}`}
                  onTogglePlay={() => playSong(index)}
                  onSeek={(secs) => seekSong(index, secs, song)}
                  onSkipBack={() => skipSong(index, -10, song)}
                  onSkipForward={() => skipSong(index, 10, song)}
                  onPrev={() => prevSong(index)}
                  onNext={() => nextSong(index)}
                  hasPrev={index > 0}
                  hasNext={index + 1 < SONGS.length}
                  prevLabel="Previous song"
                  nextLabel="Next song"
                  seekLabel={`Seek in ${song.title}`}
                  footerContent={
                    <button
                      type="button"
                      className="song-lyrics-toggle"
                      aria-expanded={lyricsOpen}
                      aria-controls={`lyrics-${song.id}`}
                      onClick={() => toggleLyrics(song.id)}
                    >
                      {lyricsOpen ? 'Hide lyrics' : 'Show lyrics'}
                    </button>
                  }
                />
              </div>

              {lyricsOpen && (
                <div className="song-lyrics" id={`lyrics-${song.id}`}>
                  {song.lyrics.map((section, i) => (
                    <div key={i} className="song-lyrics-section">
                      {section.label && <p className="song-lyrics-label">{section.label}</p>}
                      {section.lines.map((line, j) => (
                        <p key={j} className="song-lyrics-line">
                          {line}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default SongsPage
