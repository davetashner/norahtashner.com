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

// Gentle per-frame easing factor while following along.
const EASE = 0.065

// Cap scroll velocity during line-by-line reading so motion always feels calm and readable.
const MAX_READING_STEP_PX = 16

// Only update the vertical scroll target when the spoken word moves to a different visual line.
const LINE_LOCK_PX = 12

// Where in the viewport the spoken line should comfortably sit (fraction of viewport height).
const FOLLOW_LINE = 0.42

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
// real-time word/line highlighting from aligned timestamps, click-to-seek, and calm follow-along scrolling.
export function useNarration(story) {
  const parts = useMemo(() => story.narration ?? [], [story])
  const timings = useMemo(() => narrationTimingsFor(story.id), [story.id])
  const layouts = useMemo(
    () => parts.map((part) => buildPartWordLayout(story, part)),
    [story, parts]
  )

  const audioRef = useRef(null)
  const modeRef = useRef('single')
  const [current, setCurrent] = useState(null)
  const [playing, setPlaying] = useState(false)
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

  const resetWordState = useCallback(() => {
    wordStateRef.current = IDLE_WORD_STATE
    setWordState(IDLE_WORD_STATE)
  }, [])

  const startPart = useCallback(
    (index, mode, { seekSeconds = null, skipHold = false } = {}) => {
      const audio = audioRef.current
      if (!audio || !parts[index]) return
      clearTimeout(holdTimer.current)
      modeRef.current = mode
      setCurrent(index)

      const partTimings = timings?.[index]?.words ?? null
      const firstWordStart = partTimings && partTimings.length >= 2 ? partTimings[0] : 0
      const hasBuiltInIntro = firstWordStart >= BUILTIN_INTRO_THRESHOLD_S

      audio.src = parts[index].src
      const targetTime = seekSeconds !== null ? seekSeconds : 0
      audio.currentTime = targetTime

      if (partTimings) {
        const initial = findActiveWordState(targetTime, partTimings)
        wordStateRef.current = initial
        setWordState(initial)
      } else {
        resetWordState()
      }

      const begin = () => {
        setHolding(false)
        if (seekSeconds !== null) {
          audio.currentTime = seekSeconds
        }
        const attempt = audio.play()
        if (attempt && typeof attempt.catch === 'function') attempt.catch(() => setPlaying(false))
      }

      // When following along on a clip without a built-in music intro, rest briefly on the illustration first.
      const first = parts[index].pages[0]
      const hasPicture = Boolean((first === 'end' ? story.ending : story.pages[first])?.image)
      if (!skipHold && seekSeconds === null && followRef.current && hasPicture && !hasBuiltInIntro) {
        setHolding(true)
        holdTimer.current = setTimeout(begin, PICTURE_HOLD_MS)
      } else {
        begin()
      }
    },
    [story, parts, timings, resetWordState]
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
        const next = findActiveWordState(t, partTimings)
        wordStateRef.current = next
        setWordState(next)
        if (!playing) {
          const attempt = audio.play()
          if (attempt && typeof attempt.catch === 'function') attempt.catch(() => setPlaying(false))
        }
      } else {
        startPart(partIndex, modeRef.current || 'single', { seekSeconds: t, skipHold: true })
      }
    },
    [timings, current, playing, startPart]
  )

  // Audio element lifecycle events.
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => {
      setPlaying(false)
      if (modeRef.current === 'all' && current !== null && current + 1 < parts.length) {
        startPart(current + 1, 'all')
      } else {
        setCurrent(null)
        resetWordState()
      }
    }
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
    }
  }, [current, parts.length, startPart, resetWordState])

  // Real-time word/line tracking + calm follow-along scrolling (60fps rAF loop while active).
  useEffect(() => {
    if (!(playing || holding) || current === null) return undefined
    const part = parts[current]
    const partTimings = timings?.[current]?.words ?? null

    let frame
    let y = window.scrollY
    let lockedLineY = null

    const pictureDesiredY = () => {
      const spreadEl = document.getElementById(spreadId(part.pages[0]))
      const pic = spreadEl?.querySelector('.story-picture') || spreadEl
      if (!pic) return null
      const box = pic.getBoundingClientRect()
      const vh = window.innerHeight
      const top = box.top + window.scrollY
      return box.height > vh * 0.85 ? top - vh * 0.08 : top + box.height / 2 - vh / 2
    }

    const tick = () => {
      const audio = audioRef.current
      let nextState = wordStateRef.current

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
        let isLineTracking = false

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
            isLineTracking = true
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
            isLineTracking = true
          }
        }

        if (desired !== null) {
          const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          )
          desired = Math.min(maxScroll, Math.max(0, desired))
          const delta = desired - y
          if (Math.abs(delta) < 0.5) {
            y = desired
          } else {
            let step = delta * EASE
            // Keep line-by-line tracking extra calm; allow faster gliding when jumping to a new spread.
            if (isLineTracking && Math.abs(delta) < window.innerHeight * 0.65) {
              step = Math.max(-MAX_READING_STEP_PX, Math.min(MAX_READING_STEP_PX, step))
            }
            y += step
          }
          window.scrollTo({ top: y, behavior: 'auto' })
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
    playing,
    holding,
    wordState,
    mode: modeRef.current,
    follow,
    setFollow,
    playAll,
    listen,
    seekToWord,
    partFor,
  }
}
