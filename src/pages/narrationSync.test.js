import { describe, it, expect } from 'vitest'
import { STORIES } from '../data/stories'
import { narrationTimingsFor } from '../data/narrationTimings'
import {
  buildPartWordLayout,
  findActiveWordState,
  scrollTargetFor,
  segmentsFor,
  tokenizeText,
  wordStartTime,
} from './narrationSync'

describe('scrollTargetFor', () => {
  const segments = [
    { top: 0, bottom: 100, weight: 10 }, // heading + picture
    { top: 100, bottom: 300, weight: 30 }, // paragraph 1
    { top: 300, bottom: 400, weight: 60 }, // paragraph 2
  ]

  it('starts at the top of the first segment and ends at the bottom of the last', () => {
    expect(scrollTargetFor(0, segments)).toBe(0)
    expect(scrollTargetFor(1, segments)).toBe(400)
  })

  it('moves through a segment in proportion to the weight it has been read', () => {
    expect(scrollTargetFor(0.1, segments)).toBe(100)
    expect(scrollTargetFor(0.25, segments)).toBe(200)
  })

  it('skips zero-weight segments and clamps out-of-range progress', () => {
    const withNotes = [...segments, { top: 400, bottom: 600, weight: 0 }]
    expect(scrollTargetFor(1, withNotes)).toBe(400)
    expect(scrollTargetFor(-1, segments)).toBe(0)
    expect(scrollTargetFor(5, segments)).toBe(400)
  })

  it('returns null with nothing to follow', () => {
    expect(scrollTargetFor(0.5, [])).toBeNull()
  })
})

describe('segmentsFor', () => {
  it('builds weighted segments from a rendered spread, silencing the heading and notes when asked', () => {
    document.body.innerHTML = `
      <article id="a">
        <h2 class="story-chip">Hello</h2>
        <p class="story-text">Twelve chars</p>
        <dl class="story-notes">Notes!</dl>
      </article>`
    const el = document.getElementById('a')
    const segs = segmentsFor([{ el, headingSilent: true }], { readsNotes: false })
    expect(segs.map((s) => s.weight)).toEqual([0, 12, 0])
    const spoken = segmentsFor([{ el }], { readsNotes: true })
    expect(spoken.map((s) => s.weight)).toEqual([5, 12, 6])
  })
})

describe('tokenizeText and findActiveWordState', () => {
  it('preserves exact text when tokenizing words and spaces', () => {
    const sample = 'Hello,   Camille!\n"Let\'s go!"'
    const tokens = tokenizeText(sample)
    expect(tokens.map((t) => t.text).join('')).toBe(sample)
    expect(tokens.filter((t) => t.type === 'word').map((t) => t.text)).toEqual([
      'Hello,',
      'Camille!',
      '"Let\'s',
      'go!"',
    ])
  })

  it('stays in intro phase during a music intro before the first spoken word', () => {
    // 3 words starting at 19.5s
    const timings = [19.5, 20.1, 20.1, 20.5, 22.0, 22.4]
    expect(findActiveWordState(5.0, timings)).toEqual({
      phase: 'intro',
      wordIndex: -1,
      anchorWordIndex: -1,
      firstWordStart: 19.5,
    })
  })

  it('highlights the exact spoken word and holds line anchor calmly across pauses', () => {
    const timings = [19.5, 20.1, 20.1, 20.5, 22.0, 22.4]
    // Speaking word 0
    expect(findActiveWordState(19.7, timings)).toMatchObject({
      phase: 'speaking',
      wordIndex: 0,
      anchorWordIndex: 0,
    })
    // Speaking word 1
    expect(findActiveWordState(20.3, timings)).toMatchObject({
      phase: 'speaking',
      wordIndex: 1,
      anchorWordIndex: 1,
    })
    // Long pause (1.5s) between word 1 (ends 20.5) and word 2 (starts 22.0):
    // word highlight rests (-1) while anchorWordIndex keeps the line calmly lit
    expect(findActiveWordState(21.2, timings)).toMatchObject({
      phase: 'speaking',
      wordIndex: -1,
      anchorWordIndex: 1,
    })
    // Outro after last word finishes
    expect(findActiveWordState(25.0, timings)).toMatchObject({
      phase: 'outro',
      wordIndex: -1,
      anchorWordIndex: 2,
    })
    expect(wordStartTime(2, timings)).toBe(22.0)
  })
})

describe('aligned narration timing tables', () => {
  it('match every spoken word of every narrated story 1-to-1 with monotonic timestamps', () => {
    for (const story of STORIES) {
      if (!story.narration) continue
      const timings = narrationTimingsFor(story.id)
      expect(timings, `Missing timings for ${story.id}`).not.toBeNull()
      expect(timings).toHaveLength(story.narration.length)

      story.narration.forEach((part, idx) => {
        const layout = buildPartWordLayout(story, part)
        const words = timings[idx].words
        expect(words.length, `${story.id} part ${idx} word count mismatch`).toBe(layout.totalWords * 2)

        for (let w = 0; w < layout.totalWords; w++) {
          const s = words[w * 2]
          const e = words[w * 2 + 1]
          expect(e).toBeGreaterThanOrEqual(s)
          if (w > 0) {
            expect(s).toBeGreaterThanOrEqual(words[(w - 1) * 2])
          }
        }
      })
    }
  })
})
