import PropTypes from 'prop-types'
import { Link, Navigate, useParams } from 'react-router-dom'
import WaveformPlayer from '../components/WaveformPlayer'
import { STORIES } from '../data/stories'
import { tokenizeText } from './narrationSync'
import { spreadId, useNarration } from './useNarration'
import './StoryPage.css'

function rangeContains(range, index) {
  return Boolean(range) && index >= range.start && index < range.end
}

// Renders text as individual word spans when a spread has word-level narration timings,
// highlighting the exact spoken word and allowing tap/click to jump straight to that word.
function SpokenText({ text, partIndex, startWordIndex, activeWordIndex, onSeekWord }) {
  if (partIndex === undefined || startWordIndex === undefined) {
    return text
  }

  let wordIdx = startWordIndex
  return tokenizeText(text).map((token) => {
    if (token.type === 'space') {
      return token.text
    }
    const idx = wordIdx++
    const isActive = idx === activeWordIndex
    return (
      <span
        key={idx}
        data-part-idx={partIndex}
        data-word-idx={idx}
        className={`story-word${isActive ? ' story-word-active' : ''}`}
        onClick={onSeekWord ? () => onSeekWord(partIndex, idx) : undefined}
        title={onSeekWord ? 'Click to listen from here' : undefined}
      >
        {token.text}
      </span>
    )
  })
}

SpokenText.propTypes = {
  text: PropTypes.string.isRequired,
  partIndex: PropTypes.number,
  startWordIndex: PropTypes.number,
  activeWordIndex: PropTypes.number,
  onSeekWord: PropTypes.func,
}

function Paragraphs({ text, partIndex, paragraphRanges, activeWordIndex, anchorWordIndex, onSeekWord }) {
  return text.split('\n\n').map((para, i) => {
    const range = paragraphRanges?.[i]
    const isReadingLine = rangeContains(range, anchorWordIndex)
    return (
      <p
        key={`${i}-${para.slice(0, 24)}`}
        className={`story-text${isReadingLine ? ' story-line-active' : ''}`}
      >
        <SpokenText
          text={para}
          partIndex={range ? partIndex : undefined}
          startWordIndex={range?.start}
          activeWordIndex={activeWordIndex}
          onSeekWord={onSeekWord}
        />
      </p>
    )
  })
}

Paragraphs.propTypes = {
  text: PropTypes.string.isRequired,
  partIndex: PropTypes.number,
  paragraphRanges: PropTypes.arrayOf(
    PropTypes.shape({ start: PropTypes.number.isRequired, end: PropTypes.number.isRequired })
  ),
  activeWordIndex: PropTypes.number,
  anchorWordIndex: PropTypes.number,
  onSeekWord: PropTypes.func,
}

// `eager` loads pictures up front. Narrated stories need it: lazy images popping in below the reader shift the
// layout, which would make the follow-along scroll lurch.
function Spread({ page, id, narration, eager }) {
  const layout = narration?.layout
  const activeWord = narration?.reading ? narration.activeWordIndex : -1
  const anchorWord = narration?.reading ? narration.anchorWordIndex : -1
  const headingActive = rangeContains(layout?.heading, anchorWord)
  const canSeek = Boolean(narration?.canSeek)
  const onSeekWord = canSeek ? narration.onSeekWord : undefined

  return (
    <article id={id} className={`story-spread${narration?.reading ? ' story-spread-reading' : ''}`}>
      <h2 className={`story-chip${headingActive ? ' story-chip-reading' : ''}`}>
        <SpokenText
          text={page.heading}
          partIndex={layout?.heading ? narration.partIndex : undefined}
          startWordIndex={layout?.heading?.start}
          activeWordIndex={activeWord}
          onSeekWord={onSeekWord}
        />
      </h2>
      {narration && (
        <button type="button" className="story-listen" onClick={narration.onListen} aria-pressed={narration.active}>
          {narration.active ? '⏸ Pause' : '🔊 Listen to this page'}
        </button>
      )}
      {page.image && (
        <img className="story-picture" src={page.image} alt={page.imageAlt} loading={eager ? 'eager' : 'lazy'} />
      )}
      <Paragraphs
        text={page.text}
        partIndex={narration?.partIndex}
        paragraphRanges={layout?.paragraphs}
        activeWordIndex={activeWord}
        anchorWordIndex={anchorWord}
        onSeekWord={onSeekWord}
      />
      {page.notes && (
        <dl className="story-notes">
          {page.notes.map((note, idx) => {
            const noteRange = layout?.notes?.[idx]
            const isReadingNote =
              rangeContains(noteRange?.label, anchorWord) || rangeContains(noteRange?.text, anchorWord)
            return (
              <div key={note.label} className={isReadingNote ? 'story-note-active' : undefined}>
                <dt>
                  <SpokenText
                    text={note.label}
                    partIndex={noteRange ? narration.partIndex : undefined}
                    startWordIndex={noteRange?.label?.start}
                    activeWordIndex={activeWord}
                    onSeekWord={onSeekWord}
                  />
                </dt>
                <dd>
                  <SpokenText
                    text={note.text}
                    partIndex={noteRange ? narration.partIndex : undefined}
                    startWordIndex={noteRange?.text?.start}
                    activeWordIndex={activeWord}
                    onSeekWord={onSeekWord}
                  />
                </dd>
              </div>
            )
          })}
        </dl>
      )}
    </article>
  )
}

Spread.propTypes = {
  page: PropTypes.shape({
    heading: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    image: PropTypes.string,
    imageAlt: PropTypes.string,
    notes: PropTypes.arrayOf(
      PropTypes.shape({ label: PropTypes.string.isRequired, text: PropTypes.string.isRequired })
    ),
  }).isRequired,
  id: PropTypes.string.isRequired,
  narration: PropTypes.shape({
    partIndex: PropTypes.number,
    reading: PropTypes.bool,
    active: PropTypes.bool,
    canSeek: PropTypes.bool,
    activeWordIndex: PropTypes.number,
    anchorWordIndex: PropTypes.number,
    layout: PropTypes.object,
    onListen: PropTypes.func,
    onSeekWord: PropTypes.func,
  }),
  eager: PropTypes.bool,
}

function NarrationBar({ story, narration }) {
  const {
    parts,
    current,
    activePartIndex,
    currentTime,
    duration,
    peaks,
    introSeconds,
    playing,
    holding,
    wordState,
    follow,
    setFollow,
    playAll,
    seek,
    skip,
    prevPart,
    nextPart,
    hasPrev,
    hasNext,
  } = narration

  const first = parts[activePartIndex]?.pages[0]
  const activePage = first === 'end' ? story.ending : story.pages[first]

  let status = activePage ? `Ready: ${activePage.heading}` : 'Hear the whole story read aloud.'
  if (current !== null && activePage) {
    if ((playing || holding) && wordState.phase === 'intro' && wordState.firstWordStart >= 3) {
      status = `🎵 Music intro: ${activePage.heading}`
    } else if (holding) {
      status = `Getting ready: ${activePage.heading}`
    } else {
      status = `${playing ? 'Reading' : 'Paused'}: ${activePage.heading}`
    }
  }

  const isActivePlaying = current !== null && (playing || holding)
  const playText = isActivePlaying ? 'Pause' : current !== null ? 'Resume' : 'Play all'

  return (
    <div className="story-narration" role="region" aria-label="Narration">
      <WaveformPlayer
        compact
        peaks={peaks}
        trackKey={`${story.id}-${activePartIndex}`}
        currentTime={currentTime}
        duration={duration}
        isPlaying={isActivePlaying}
        playLabel={playText}
        playButtonText={playText}
        onTogglePlay={playAll}
        onSeek={seek}
        onSkipBack={() => skip(-10)}
        onSkipForward={() => skip(10)}
        onPrev={prevPart}
        onNext={nextPart}
        hasPrev={hasPrev}
        hasNext={hasNext}
        prevLabel="Previous chapter"
        nextLabel="Next chapter"
        seekLabel={`Seek in ${activePage?.heading || story.title}`}
        introSeconds={introSeconds}
        headerContent={
          <>
            <span className="story-narration-status" aria-live="polite">
              <span className="story-narration-part-badge">
                {activePartIndex + 1} / {parts.length}
              </span>
              {status}
            </span>
            <label className="story-narration-follow">
              <input type="checkbox" checked={follow} onChange={(e) => setFollow(e.target.checked)} /> Follow along
            </label>
          </>
        }
      />
    </div>
  )
}

NarrationBar.propTypes = {
  story: PropTypes.object.isRequired,
  narration: PropTypes.object.isRequired,
}

function Story({ story }) {
  const narration = useNarration(story)
  const hasNarration = narration.parts.length > 0

  const spreadNarration = (ref) => {
    if (!hasNarration) return undefined
    const index = narration.partFor(ref)
    if (index < 0) return undefined
    const active = narration.current === index
    const layout = narration.hasWordTimings ? narration.layouts[index]?.spreads?.[ref] : undefined
    return {
      partIndex: index,
      reading: active,
      active: active && (narration.playing || narration.holding) && narration.mode === 'single',
      canSeek: narration.hasWordTimings,
      activeWordIndex: active ? narration.wordState.wordIndex : -1,
      anchorWordIndex: active ? narration.wordState.anchorWordIndex : -1,
      layout,
      onListen: () => narration.listen(index),
      onSeekWord: narration.seekToWord,
    }
  }

  return (
    <section className="story-page">
      <h1 className="story-title">{story.title}</h1>
      <p className="story-byline">Written by {story.author}</p>
      {hasNarration && (
        <>
          <NarrationBar story={story} narration={narration} />
          <audio ref={narration.audioRef} preload="none" />
        </>
      )}

      <figure className="story-cover">
        <img src={story.image} alt={story.imageAlt} />
      </figure>

      {story.pages.map((page, i) => (
        <Spread key={page.heading} page={page} id={spreadId(i)} narration={spreadNarration(i)} eager={hasNarration} />
      ))}

      <article className="story-spread story-log">
        <h2 className="story-chip">{story.logTitle}</h2>
        <ol className="story-log-list">
          {story.log.map((stop, i) => (
            <li key={`${stop.place}-${i}`}>
              <span className="story-log-place">{stop.place}</span>
              <span className="story-log-hello">
                {stop.hello ? <>I said &ldquo;{stop.hello}&rdquo;</> : stop.note}
              </span>
            </li>
          ))}
        </ol>
      </article>

      <Spread page={story.ending} id={spreadId('end')} narration={spreadNarration('end')} eager={hasNarration} />

      <aside className="story-print">
        <h2>Print your own book</h2>
        <p>
          Print the booklet on letter paper, two-sided, flipping on the short edge. Fold the stack in half
          and staple along the fold.
        </p>
        <a className="story-print-button" href={story.printPdf} download>
          Download the printable booklet (PDF)
        </a>
        {story.printPdfSingleSided && (
          <p style={{ marginTop: '0.75rem' }}>
            Single-sided printer?{' '}
            <a href={story.printPdfSingleSided} download>
              Download the 1-pass single-sided version (PDF)
            </a>{' '}
            — fold each sheet printed-side-out, stack 1–8 with folds on the right, and staple the left edge.
          </p>
        )}
      </aside>

      <p className="story-back">
        <Link to="/stories">← All stories</Link>
      </p>
    </section>
  )
}

Story.propTypes = {
  story: PropTypes.object.isRequired,
}

function StoryPage() {
  const { slug } = useParams()
  const story = STORIES.find((s) => s.id === slug)
  const renamed = !story && STORIES.find((s) => s.aliases?.includes(slug))
  if (renamed) return <Navigate to={renamed.to} replace />

  if (!story) {
    return (
      <section className="story-page">
        <h1 className="story-title">Story not found</h1>
        <p className="story-byline">
          <Link to="/stories">See all stories</Link>
        </p>
      </section>
    )
  }

  return <Story story={story} />
}

export default StoryPage
