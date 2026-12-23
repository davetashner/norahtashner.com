import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { narrationTimingsFor } from '../data/narrationTimings'
import {
  buildPartWordLayout,
  findActiveWordState,
  scrollTargetFor,
  segmentsFor,
  wordStartTime,
} from './narrationSync'

// How long to rest on a page's picture before its narration begins (for clips without a built-in music intro).
export const PICTURE_HOLD_MS = 4000

// Clips whose first spoken word starts at or after this many seconds already have a music intro,
// so we don't add an extra silent picture hold on top.
const BUILTIN_INTRO_THRESHOLD_S = 3.0

// Frame-rate-independent smoothing rates (in 1/seconds).
// Double-smoothed (target -> scrollY) gives gentle ease-in and ease-out with zero chop on 60Hz or 120Hz displays.
const TARGET_SMOOTH_RATE = 4.2
const SCROLL_SMOOTH_RATE = 3.4

// Only update the vertical scroll target when the spoken word moves to a different visual line.
const LINE_LOCK_PX = 14

// Where in the viewport the spoken line should comfortably sit (fraction of viewport height).
const FOLLOW_LINE = 0.44

const IDLE_WORD_STATE = {
  phase: 'idle',
  wordIndex: -1,
  anchorWordIndex: -1,
  firstWordStart: 0,
}

export function spreadId(pageRef) {
  return `spread-${pageRef}`
}

function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

// Drives a story's narration: one shared <audio> element, a "play all" chain through the story's clips,
// real-time word/line highlighting, interactive waveform playback/scrubbing, +/-10s skip, prev/next
// chapter navigation, and silky frame-rate-independent follow-along scrolling.
export function useNarration(story) {
  const parts = useMemo(() => story.narration ?? [], [story])
  const timings = useMemo(() => narrationTimingsFor(story.id), [story.id])
  const layouts = useMemo(
    () => parts.map((part) => buildPartWordLayout(story, part)),
    [story, parts]
  )

  const audioRef = useRef(null)
  const modeRef = useRef('all')
  const [current, setCurrent] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [audioDuration, setAudioDuration] = useState(0)
  const holdTimer = useRef(null)
  const followRef = useRef(true)
  const [holding, setHolding] = useState(false)
  const [follow, setFollow] = useState(() => !prefersReducedMotion())
  const [wordState, setWordState] = useState(IDLE_WORD_STATE)
  const wordStateRef = useRef(IDLE_WORD_STATE)

  useEffect(() => {
    followRef.current = follow
  }, [follow])
  useEffect(() => () => clearTimeout(holdTimer.current), [])

  const activePartIndex = current ?? 0
  const knownDuration = timings?.[activePartIndex]?.duration ?? 0
  const duration = audioDuration > 0 ? audioDuration : knownDuration
  const peaks = timings?.[activePartIndex]?.peaks ?? null
  const activeTimings = timings?.[activePartIndex]?.words ?? null
  const introSeconds = activeTimings && activeTimings.length >= 2 ? activeTimings[0] : 0

  const resetWordState = useCallback(() => {
    wordStateRef.current = IDLE_WORD_STATE
    setWordState(IDLE_WORD_STATE)
  }, [])

  const syncWordStateAt = useCallback(
    (partIndex, seconds) => {
      const partTimings = timings?.[partIndex]?.words ?? null
      if (partTimings) {
        const next = findActiveWordState(seconds, partTimings)
        wordStateRef.current = next
        setWordState(next)
      } else {
        resetWordState()
      }
    },
    [timings, resetWordState]
  )

  const startPart = useCallback(
    (index, mode, { seekSeconds = null, skipHold = false, autoPlay = true } = {}) => {
      const audio = audioRef.current
      if (!audio || !parts[index]) return
      clearTimeout(holdTimer.current)
      modeRef.current = mode
      setCurrent(index)
      setAudioDuration(timings?.[index]?.duration ?? 0)

      const partTimings = timings?.[index]?.words ?? null
      const firstWordStart = partTimings && partTimings.length >= 2 ? partTimings[0] : 0
      const hasBuiltInIntro = firstWordStart >= BUILTIN_INTRO_THRESHOLD_S

      audio.src = parts[index].src
      const targetTime = seekSeconds !== null ? seekSeconds : 0
      audio.currentTime = targetTime
      setCurrentTime(targetTime)
      syncWordStateAt(index, targetTime)

      if (!autoPlay) {
        setHolding(false)
        setPlaying(false)
        return
      }

      const begin = () => {
        setHolding(false)
        if (seekSeconds !== null) {
          audio.currentTime = seekSeconds
        }
        const attempt = audio.play()
        if (attempt && typeof attempt.catch === 'function') attempt.catch(() => setPlaying(false))
      }

      const first = parts[index].pages[0]
      const hasPicture = Boolean((first === 'end' ? story.ending : story.pages[first])?.image)
      if (!skipHold && seekSeconds === null && followRef.current && hasPicture && !hasBuiltInIntro) {
        setHolding(true)
        holdTimer.current = setTimeout(begin, PICTURE_HOLD_MS)
      } else {
        begin()
      }
    },
    [story, parts, timings, syncWordStateAt]
  )

  const pause = useCallback(() => {
    clearTimeout(holdTimer.current)
    setHolding(false)
    audioRef.current?.pause()
  }, [])

  const resume = useCallback(() => {
    const attempt = audioRef.current?.play()
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => setPlaying(false))
  }, [])

  const playAll = useCallback(() => {
    if (current !== null && modeRef.current === 'all') {
      if (playing || holding) pause()
      else resume()
    } else if (current !== null) {
      modeRef.current = 'all'
      if (playing || holding) pause()
      else resume()
    } else {
      startPart(0, 'all')
    }
  }, [current, playing, holding, pause, resume, startPart])

  const listen = useCallback(
    (index) => {
      if (current === index && modeRef.current === 'single') {
        if (playing || holding) pause()
        else resume()
      } else {
        startPart(index, 'single')
      }
    },
    [current, playing, holding, pause, resume, startPart]
  )

  const seek = useCallback(
    (seconds) => {
      const audio = audioRef.current
      if (!audio || parts.length === 0) return
      const targetIndex = current !== null ? current : 0
      const maxDur =
        (audio.duration && Number.isFinite(audio.duration) ? audio.duration : 0) ||
        timings?.[targetIndex]?.duration ||
        0
      const clamped = maxDur > 0 ? Math.min(maxDur, Math.max(0, seconds)) : Math.max(0, seconds)

      if (current === null) {
        startPart(0, 'all', { seekSeconds: clamped, skipHold: true })
        return
      }

      clearTimeout(holdTimer.current)
      setHolding(false)
      audio.currentTime = clamped
      setCurrentTime(clamped)
      syncWordStateAt(targetIndex, clamped)
    },
    [current, parts.length, timings, startPart, syncWordStateAt]
  )

  const skip = useCallback(
    (deltaSeconds) => {
      const audio = audioRef.current
      const base = current !== null && audio ? audio.currentTime : currentTime
      seek(base + deltaSeconds)
    },
    [current, currentTime, seek]
  )

  const prevPart = useCallback(() => {
    if (parts.length === 0) return
    const idx = current !== null ? current : 0
    if (idx <= 0) {
      seek(0)
      return
    }
    startPart(idx - 1, modeRef.current || 'all', { skipHold: true })
  }, [parts.length, current, seek, startPart])

  const nextPart = useCallback(() => {
    if (parts.length === 0) return
    const idx = current !== null ? current : 0
    if (idx + 1 >= parts.length) return
    startPart(idx + 1, modeRef.current || 'all', { skipHold: true })
  }, [parts.length, current, startPart])

  // Jump directly to a spoken word when clicked/tapped.
  const seekToWord = useCallback(
    (partIndex, wordIndex) => {
      const partTimings = timings?.[partIndex]?.words
      const t = wordStartTime(wordIndex, partTimings)
      if (t === null) return

      const audio = audioRef.current
      if (!audio) return

      if (current === partIndex) {
        clearTimeout(holdTimer.current)
        setHolding(false)
        audio.currentTime = t
        setCurrentTime(t)
        syncWordStateAt(partIndex, t)
        if (!playing) {
          const attempt = audio.play()
          if (attempt && typeof attempt.catch === 'function') attempt.catch(() => setPlaying(false))
        }
      } else {
        startPart(partIndex, modeRef.current || 'all', { seekSeconds: t, skipHold: true })
      }
    },
    [timings, current, playing, startPart, syncWordStateAt]
  )

  // Audio element lifecycle events.
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onLoadedMetadata = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setAudioDuration(audio.duration)
      }
    }
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }
    const onEnded = () => {
      setPlaying(false)
      if (modeRef.current === 'all' && current !== null && current + 1 < parts.length) {
        startPart(current + 1, 'all')
      } else {
        setCurrent(null)
        setCurrentTime(0)
        resetWordState()
      }
    }
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('ended', onEnded)
    }
  }, [current, parts.length, startPart, resetWordState])

  // Real-time word/line tracking + silky frame-rate-independent follow-along scrolling.
  useEffect(() => {
    if (!(playing || holding) || current === null) return undefined
    const part = parts[current]
    const partTimings = timings?.[current]?.words ?? null

    let frame
    let lastNow = performance.now()
    let lastUiTime = 0
    let y = window.scrollY
    let lastAppliedY = y
    let smoothTarget = y
    let lockedLineY = null

    const pictureDesiredY = () => {
      const spreadEl = document.getElementById(spreadId(part.pages[0]))
      const pic = spreadEl?.querySelector('.story-picture') || spreadEl
      if (!pic) return null
      const box = pic.getBoundingClientRect()
      const vh = window.innerHeight
      const top = box.top + window.scrollY
      return box.height > vh * 0.85 ? top - vh * 0.14 : top + box.height / 2 - vh / 2
    }

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000))
      lastNow = now

      const audio = audioRef.current
      let nextState = wordStateRef.current

      if (audio && now - lastUiTime > 65) {
        lastUiTime = now
        setCurrentTime(audio.currentTime)
      }

      if (partTimings && audio) {
        nextState = holding
          ? {
              phase: 'intro',
              wordIndex: -1,
              anchorWordIndex: -1,
              firstWordStart: partTimings[0] ?? 0,
            }
          : findActiveWordState(audio.currentTime, partTimings)

        const prev = wordStateRef.current
        if (
          nextState.wordIndex !== prev.wordIndex ||
          nextState.anchorWordIndex !== prev.anchorWordIndex ||
          nextState.phase !== prev.phase
        ) {
          wordStateRef.current = nextState
          setWordState(nextState)
        }
      }

      if (followRef.current) {
        let desired = null

        if (holding || (partTimings && nextState.phase === 'intro')) {
          desired = pictureDesiredY()
          lockedLineY = null
        } else if (partTimings && nextState.anchorWordIndex >= 0) {
          const wordEl = document.querySelector(
            `[data-part-idx="${current}"][data-word-idx="${nextState.anchorWordIndex}"]`
          )
          if (wordEl) {
            const rect = wordEl.getBoundingClientRect()
            const lineCenterY = rect.top + window.scrollY + rect.height / 2
            if (lockedLineY === null || Math.abs(lineCenterY - lockedLineY) > LINE_LOCK_PX) {
              lockedLineY = lineCenterY
            }
            desired = lockedLineY - window.innerHeight * FOLLOW_LINE
          }
        } else if (audio && audio.duration > 0) {
          const spreads = part.pages.map((ref) => ({
            el: document.getElementById(spreadId(ref)),
            headingSilent: Boolean(
              (ref === 'end' ? story.ending : story.pages[ref])?.headingSilent
            ),
          }))
          const segments = segmentsFor(spreads, {
            readsNotes: Boolean(part.readsNotes),
            scrollY: window.scrollY,
          })
          const target = scrollTargetFor(audio.currentTime / audio.duration, segments)
          if (target !== null) {
            desired = target - window.innerHeight * FOLLOW_LINE
          }
        }

        if (desired !== null) {
          const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          )
          desired = Math.min(maxScroll, Math.max(0, desired))

          // Double exponential smoothing produces silky ease-in and ease-out at any refresh rate.
          const targetAlpha = 1 - Math.exp(-dt * TARGET_SMOOTH_RATE)
          const scrollAlpha = 1 - Math.exp(-dt * SCROLL_SMOOTH_RATE)
          smoothTarget += (desired - smoothTarget) * targetAlpha
          y += (smoothTarget - y) * scrollAlpha

          if (Math.abs(desired - y) < 0.35 && Math.abs(desired - smoothTarget) < 0.35) {
            smoothTarget = desired
            y = desired
          }

          if (Math.abs(y - lastAppliedY) >= 0.25) {
            lastAppliedY = y
            // IMPORTANT: use 'instant' (never 'auto') so CSS `html { scroll-behavior: smooth }`
            // does not start a competing smooth animation every frame!
            window.scrollTo({ top: y, behavior: 'instant' })
          }
        }
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, holding, follow, current, story, parts, timings])

  // If the reader manually scrolls, stop auto-steering. They can re-enable Follow along anytime.
  useEffect(() => {
    if (!(playing || holding) || !follow) return undefined
    const stop = () => setFollow(false)
    const keys = new Set(['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End', ' '])
    const onKey = (e) => keys.has(e.key) && stop()
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchmove', stop, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchmove', stop)
      window.removeEventListener('keydown', onKey)
    }
  }, [playing, holding, follow])

  const partFor = useCallback(
    (pageRef) => parts.findIndex((p) => p.pages.includes(pageRef)),
    [parts]
  )

  return {
    audioRef,
    parts,
    layouts,
    hasWordTimings: Boolean(timings),
    current,
    activePartIndex,
    currentTime,
    duration,
    peaks,
    introSeconds,
    playing,
    holding,
    wordState,
    mode: modeRef.current,
    follow,
    setFollow,
    playAll,
    listen,
    seek,
    skip,
    prevPart,
    nextPart,
    hasPrev: activePartIndex > 0,
    hasNext: activePartIndex + 1 < parts.length,
    seekToWord,
    partFor,
  }
}
