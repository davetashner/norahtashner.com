import { useState, useRef, useEffect } from 'react'
import PropTypes from 'prop-types'
import WaveformPlayer from './WaveformPlayer'
import './AudioPlayer.css'

const AudioPlayer = ({
  src,
  title,
  peaks,
  initialDuration = 0,
  onEnded,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  prevLabel = 'Previous episode',
  nextLabel = 'Next episode',
  showDownload = true,
}) => {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(initialDuration)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setDuration(initialDuration)
    setCurrentTime(0)
    setIsPlaying(false)
  }, [src, initialDuration])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    const handleLoadedMetadata = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration)
      }
      setIsLoading(false)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
      onEnded?.()
    }
    const handleWaiting = () => setIsLoading(true)
    const handleCanPlay = () => setIsLoading(false)

    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('waiting', handleWaiting)
    audio.addEventListener('canplay', handleCanPlay)

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('waiting', handleWaiting)
      audio.removeEventListener('canplay', handleCanPlay)
    }
  }, [onEnded])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      const attempt = audio.play()
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(() => setIsPlaying(false))
      }
    } else {
      audio.pause()
    }
  }

  const seek = (seconds) => {
    const audio = audioRef.current
    if (!audio) return
    const maxDur =
      (audio.duration && Number.isFinite(audio.duration) ? audio.duration : 0) || duration
    const clamped = maxDur > 0 ? Math.min(maxDur, Math.max(0, seconds)) : Math.max(0, seconds)
    audio.currentTime = clamped
    setCurrentTime(clamped)
  }

  const skip = (delta) => {
    const audio = audioRef.current
    const base = audio ? audio.currentTime : currentTime
    seek(base + delta)
  }

  return (
    <div className="audio-player-wrap" onClick={(e) => e.stopPropagation()}>
      <audio ref={audioRef} src={src} preload="metadata" />
      <WaveformPlayer
        peaks={peaks}
        trackKey={title || src}
        currentTime={currentTime}
        duration={duration}
        isPlaying={isPlaying}
        isLoading={isLoading}
        playLabel={isPlaying ? 'Pause' : currentTime > 0 ? 'Resume' : 'Play'}
        onTogglePlay={togglePlay}
        onSeek={seek}
        onSkipBack={() => skip(-10)}
        onSkipForward={() => skip(10)}
        onPrev={onPrev}
        onNext={onNext}
        hasPrev={hasPrev}
        hasNext={hasNext}
        prevLabel={prevLabel}
        nextLabel={nextLabel}
        seekLabel={`Seek in ${title || 'episode'}`}
        footerContent={
          showDownload ? (
            <a
              href={src}
              download
              className="download-btn"
              aria-label={`Download ${title || 'episode'}`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
              </svg>
              Download
            </a>
          ) : null
        }
      />
    </div>
  )
}

AudioPlayer.propTypes = {
  src: PropTypes.string.isRequired,
  title: PropTypes.string,
  peaks: PropTypes.arrayOf(PropTypes.number),
  initialDuration: PropTypes.number,
  onEnded: PropTypes.func,
  onPrev: PropTypes.func,
  onNext: PropTypes.func,
  hasPrev: PropTypes.bool,
  hasNext: PropTypes.bool,
  prevLabel: PropTypes.string,
  nextLabel: PropTypes.string,
  showDownload: PropTypes.bool,
}

export default AudioPlayer
