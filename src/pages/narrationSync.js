// Maps audio playback time to exact spoken words, active lines, and calm scroll targets.
//
// Primary path: pre-aligned word-level timestamps `[start0, end0, start1, end1, ...]` generated
// from each narration clip. This keeps highlighting and follow-along locked to the narrator's
// actual voice — respecting music intros, pauses, and variable reading speed.
//
// Fallback path: weighted segment interpolation (`segmentsFor` / `scrollTargetFor`) when a clip
// does not yet have word-level timing data.

const INTRO_LEAD_IN_S = 0.08
const WORD_LINGER_S = 0.35
const OUTRO_GRACE_S = 0.7

// Splits display text into alternating whitespace and non-whitespace tokens, preserving exact spacing.
// Every token with `type === 'word'` corresponds 1-to-1 with a word index in the clip's timing table.
export function tokenizeText(text) {
  if (!text) return []
  return text
    .split(/(\s+)/)
    .filter((chunk) => chunk.length > 0)
    .map((chunk) => ({
      type: /^\s+$/.test(chunk) ? 'space' : 'word',
      text: chunk,
    }))
}

export function countSpokenWords(text) {
  if (!text) return 0
  const trimmed = text.trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).length
}

// Computes exact word-index ranges for every spoken element in a narration part, in reading order.
// Matches the Python alignment script (`extract_clip_tokens`) 1-to-1.
export function buildPartWordLayout(story, part) {
  let cursor = 0
  const spreads = {}

  for (const ref of part.pages) {
    const page = ref === 'end' ? story.ending : story.pages[ref]
    if (!page) continue

    let heading = null
    if (!page.headingSilent && page.heading) {
      const count = countSpokenWords(page.heading)
      heading = { start: cursor, end: cursor + count }
      cursor += count
    }

    const paragraphs = (page.text || '').split('\n\n').map((para) => {
      const count = countSpokenWords(para)
      const range = { start: cursor, end: cursor + count }
      cursor += count
      return range
    })

    let notes = null
    if (part.readsNotes && page.notes) {
      notes = page.notes.map((note) => {
        const labelCount = countSpokenWords(note.label)
        const label = { start: cursor, end: cursor + labelCount }
        cursor += labelCount
        const textCount = countSpokenWords(note.text)
        const text = { start: cursor, end: cursor + textCount }
        cursor += textCount
        return { label, text }
      })
    }

    spreads[ref] = { heading, paragraphs, notes }
  }

  return { spreads, totalWords: cursor }
}

// Given `currentTime` (seconds) and flat `[s0, e0, s1, e1, ...]` word timings, returns:
//   - phase: 'intro' | 'speaking' | 'outro'
//   - wordIndex: index of the word actively being spoken (-1 during intro/outro or long pauses)
//   - anchorWordIndex: word index anchoring the current line highlight & scroll position (-1 in intro)
//   - firstWordStart: timestamp (s) where the narrator says the first word
export function findActiveWordState(currentTime, wordTimings) {
  if (!wordTimings || wordTimings.length < 2) {
    return { phase: 'speaking', wordIndex: -1, anchorWordIndex: -1, firstWordStart: 0 }
  }

  const count = Math.floor(wordTimings.length / 2)
  const firstStart = wordTimings[0]
  const lastEnd = wordTimings[(count - 1) * 2 + 1]

  if (currentTime < firstStart - INTRO_LEAD_IN_S) {
    return { phase: 'intro', wordIndex: -1, anchorWordIndex: -1, firstWordStart: firstStart }
  }

  if (currentTime > lastEnd + OUTRO_GRACE_S) {
    return {
      phase: 'outro',
      wordIndex: -1,
      anchorWordIndex: count - 1,
      firstWordStart: firstStart,
    }
  }

  // Binary search for the last word whose start time <= currentTime + small lead-in
  const probe = currentTime + INTRO_LEAD_IN_S
  let lo = 0
  let hi = count - 1
  let best = 0
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    if (wordTimings[mid * 2] <= probe) {
      best = mid
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }

  const bestEnd = wordTimings[best * 2 + 1]
  // Hold highlight smoothly across tiny inter-word gaps, release during longer pauses (> 0.7s)
  const nextStart = best + 1 < count ? wordTimings[(best + 1) * 2] : lastEnd
  const gapAfter = nextStart - bestEnd
  const active =
    currentTime <= bestEnd + WORD_LINGER_S || (gapAfter <= 0.7 && currentTime <= nextStart)

  return {
    phase: 'speaking',
    wordIndex: active ? best : -1,
    anchorWordIndex: best,
    firstWordStart: firstStart,
  }
}

export function wordStartTime(wordIndex, wordTimings) {
  if (!wordTimings || wordIndex < 0 || wordIndex * 2 >= wordTimings.length) return null
  return wordTimings[wordIndex * 2]
}

// Fallback character-weighted scroll target for clips without word-level timings.
export function scrollTargetFor(progress, segments) {
  const live = segments.filter((s) => s.weight > 0)
  if (live.length === 0) return segments.length ? segments[0].top : null
  const total = live.reduce((sum, s) => sum + s.weight, 0)
  let at = Math.min(Math.max(progress, 0), 1) * total
  for (const seg of live) {
    if (at <= seg.weight) {
      return seg.top + (seg.bottom - seg.top) * (at / seg.weight)
    }
    at -= seg.weight
  }
  const last = live[live.length - 1]
  return last.bottom
}

// Builds weighted segments for one narration part from the rendered spreads it covers.
export function segmentsFor(spreads, { readsNotes = false, scrollY = 0 } = {}) {
  const pieces = []
  for (const { el, headingSilent } of spreads) {
    if (!el) continue
    const top = (node) => node.getBoundingClientRect().top + scrollY
    const nodes = Array.from(el.querySelectorAll('.story-chip, .story-text, .story-notes'))
    nodes.forEach((node) => {
      const isChip = node.classList.contains('story-chip')
      const isNotes = node.classList.contains('story-notes')
      let weight = (node.textContent || '').length
      if (isChip && headingSilent) weight = 0
      if (isNotes && !readsNotes) weight = 0
      pieces.push({ top: top(node), weight, articleBottom: top(el) + el.getBoundingClientRect().height })
    })
  }
  return pieces.map((p, i) => ({
    top: p.top,
    bottom: i + 1 < pieces.length ? pieces[i + 1].top : p.articleBottom,
    weight: p.weight,
  }))
}
