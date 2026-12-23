import { useMemo, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import './WaveformPlayer.css'

function formatTrackTime(seconds) {
  if (!seconds || !Number.isFinite(seconds) || seconds < 0) return '0:00'
  const total = Math.floor(seconds)
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

// Deterministic fallback bars if a track does not have precomputed peaks yet.
function fallbackPeaks(seed = 'track', count = 72) {
  let hash = 2166136261
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  const bars = []
  for (let i = 0; i < count; i++) {
    hash = Math.imul(hash ^ (i + 17), 1664525) + 1013904223
    const r = ((hash >>> 0) % 1000) / 1000
    const wave = 0.5 + 0.5 * Math.sin(i * 0.28 + r * 1.4)
    bars.push(Math.round(20 + (wave * 0.55 + r * 0.45) * 74))
  }
  return bars
}

function WaveformPlayer({
  peaks,
  trackKey = 'track',
  currentTime = 0,
  duration = 0,
  isPlaying = false,
  isLoading = false,
  playLabel,
  playButtonText,
  onTogglePlay,
  onSeek,
  onSkipBack,
  onSkipForward,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  prevLabel = 'Previous',
  nextLabel = 'Next',
  seekLabel = 'Seek audio',
  introSeconds = 0,
  compact = false,
  headerContent = null,
  footerContent = null,
}) {
  const waveRef = useRef(null)
  const draggingRef = useRef(false)
  const [hoverPercent, setHoverPercent] = useState(null)

  const bars = useMemo(
    () => (Array.isArray(peaks) && peaks.length > 0 ? peaks : fallbackPeaks(trackKey)),
    [peaks, trackKey]
  )

  const safeDuration = duration > 0 ? duration : 0
  const clampedTime = safeDuration > 0 ? Math.min(safeDuration, Math.max(0, currentTime)) : 0
  const progress = safeDuration > 0 ? (clampedTime / safeDuration) * 100 : 0
  const introPercent =
    safeDuration > 0 && introSeconds >= 3 ? Math.min(95, (introSeconds / safeDuration) * 100) : 0

  const percentFromClientX = (clientX) => {
    const el = waveRef.current
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return 0
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  }

  const seekAtClientX = (clientX) => {
    if (!onSeek || safeDuration <= 0) return
    onSeek(percentFromClientX(clientX) * safeDuration)
  }

  const handlePointerDown = (e) => {
    if (!onSeek || safeDuration <= 0) return
    draggingRef.current = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    seekAtClientX(e.clientX)
  }

  const handlePointerMove = (e) => {
    const pct = percentFromClientX(e.clientX)
    setHoverPercent(pct * 100)
    if (draggingRef.current) {
      seekAtClientX(e.clientX)
    }
  }

  const handlePointerUp = (e) => {
    if (draggingRef.current) {
      draggingRef.current = false
      e.currentTarget.releasePointerCapture?.(e.pointerId)
    }
  }

  const handleKeyDown = (e) => {
    if (!onSeek || safeDuration <= 0) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      onSeek(Math.min(safeDuration, clampedTime + 10))
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      onSeek(Math.max(0, clampedTime - 10))
    } else if (e.key === 'Home') {
      e.preventDefault()
      onSeek(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      onSeek(safeDuration)
    }
  }

  const hoverTime =
    hoverPercent !== null && safeDuration > 0 ? (hoverPercent / 100) * safeDuration : null

  return (
    <div className={`wf-player${compact ? ' wf-player--compact' : ''}`}>
      {headerContent && <div className="wf-header">{headerContent}</div>}

      {/* Interactive Waveform Window */}
      <div className="wf-wave-row">
        <span className="wf-time wf-time--elapsed" aria-label="Elapsed time">
          {formatTrackTime(clampedTime)}
        </span>

        <div
          ref={waveRef}
          className={`wf-canvas${safeDuration > 0 ? ' wf-canvas--seekable' : ''}`}
          role="slider"
          tabIndex={0}
          aria-label={seekLabel}
          aria-valuemin={0}
          aria-valuemax={Math.round(safeDuration)}
          aria-valuenow={Math.round(clampedTime)}
          aria-valuetext={`${formatTrackTime(clampedTime)} of ${formatTrackTime(safeDuration)}`}
          onClick={(e) => seekAtClientX(e.clientX)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={() => {
            draggingRef.current = false
            setHoverPercent(null)
          }}
          onKeyDown={handleKeyDown}
        >
          {introPercent > 0 && (
            <span
              className="wf-intro-zone"
              style={{ width: `${introPercent}%` }}
              aria-hidden="true"
              title="Music intro"
            />
          )}

          <div className="wf-bars" aria-hidden="true">
            {bars.map((height, i) => {
              const barPct = ((i + 0.5) / bars.length) * 100
              const isPlayed = barPct <= progress
              const isHovered =
                hoverPercent !== null &&
                ((barPct <= hoverPercent && barPct > progress) ||
                  (barPct >= hoverPercent && barPct <= progress))
              return (
                <span
                  key={i}
                  className={`wf-bar${isPlayed ? ' wf-bar--played' : ''}${
                    isHovered ? ' wf-bar--preview' : ''
                  }`}
                  style={{ height: `${height}%` }}
                />
              )
            })}
          </div>

          <span
            className="wf-playhead"
            style={{ left: `${progress}%` }}
            aria-hidden="true"
          />

          {hoverPercent !== null && hoverTime !== null && (
            <span
              className="wf-hover-tip"
              style={{ left: `${Math.min(94, Math.max(6, hoverPercent))}%` }}
              aria-hidden="true"
            >
              {formatTrackTime(hoverTime)}
            </span>
          )}
        </div>

        <span className="wf-time wf-time--duration" aria-label="Track duration">
          {formatTrackTime(safeDuration)}
        </span>
      </div>

      {/* Transport Controls */}
      <div className="wf-controls-row">
        <div className="wf-transport">
          {onPrev && (
            <button
              type="button"
              className="wf-btn wf-btn--nav"
              onClick={onPrev}
              disabled={!hasPrev}
              aria-label={prevLabel}
              title={prevLabel}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
              </svg>
            </button>
          )}

          {onSkipBack && (
            <button
              type="button"
              className="wf-btn wf-btn--skip"
              onClick={onSkipBack}
              aria-label="Back 10 seconds"
              title="Back 10 seconds"
            >
              <svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">
                <path
                  d="M7.5 8.5A9 9 0 1 1 5.2 15.8"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M7.8 4.4L6.8 9.1L11.5 8.6"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="14"
                  y="17.5"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="var(--font-sans)"
                >
                  10
                </text>
              </svg>
            </button>
          )}

          <button
            type="button"
            className={`wf-btn wf-btn--play${playButtonText ? ' wf-btn--play-pill' : ''}${
              isPlaying ? ' is-playing' : ''
            }`}
            onClick={onTogglePlay}
            aria-label={playLabel || (isPlaying ? 'Pause' : 'Play')}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="wf-spinner" aria-hidden="true" />
            ) : isPlaying ? (
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
            {playButtonText && <span>{playButtonText}</span>}
          </button>

          {onSkipForward && (
            <button
              type="button"
              className="wf-btn wf-btn--skip"
              onClick={onSkipForward}
              aria-label="Forward 10 seconds"
              title="Forward 10 seconds"
            >
              <svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">
                <path
                  d="M20.5 8.5A9 9 0 1 0 22.8 15.8"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M20.2 4.4L21.2 9.1L16.5 8.6"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="14"
                  y="17.5"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="var(--font-sans)"
                >
                  10
                </text>
              </svg>
            </button>
          )}

          {onNext && (
            <button
              type="button"
              className="wf-btn wf-btn--nav"
              onClick={onNext}
              disabled={!hasNext}
              aria-label={nextLabel}
              title={nextLabel}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
              </svg>
            </button>
          )}
        </div>

        {footerContent && <div className="wf-footer">{footerContent}</div>}
      </div>
    </div>
  )
}

WaveformPlayer.propTypes = {
  peaks: PropTypes.arrayOf(PropTypes.number),
  trackKey: PropTypes.string,
  currentTime: PropTypes.number,
  duration: PropTypes.number,
  isPlaying: PropTypes.bool,
  isLoading: PropTypes.bool,
  playLabel: PropTypes.string,
  playButtonText: PropTypes.string,
  onTogglePlay: PropTypes.func.isRequired,
  onSeek: PropTypes.func,
  onSkipBack: PropTypes.func,
  onSkipForward: PropTypes.func,
  onPrev: PropTypes.func,
  onNext: PropTypes.func,
  hasPrev: PropTypes.bool,
  hasNext: PropTypes.bool,
  prevLabel: PropTypes.string,
  nextLabel: PropTypes.string,
  seekLabel: PropTypes.string,
  introSeconds: PropTypes.number,
  compact: PropTypes.bool,
  headerContent: PropTypes.node,
  footerContent: PropTypes.node,
}

export default WaveformPlayer
