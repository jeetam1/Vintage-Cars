import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import RelicBook from '../components/RelicBook'
import RelicReader from '../components/RelicReader'
import { playSlide, primeSound, setSoundOn, soundOn } from '../components/flipSound'
import {
  FACES, INDEX_COLUMNS, LAST_FACE, LAST_SPREAD,
  faceLabel, faceOfPage, faceSrc, firstFaceOf, spreadOf,
} from '../data/relicDiaries'
import '../styles/relic.css'

// Phones and narrow tablets read one page at a time
const SINGLE_QUERY = '(max-width: 899px)'
const subscribe = cb => {
  const mq = matchMedia(SINGLE_QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const useSinglePage = () => useSyncExternalStore(subscribe, () => matchMedia(SINGLE_QUERY).matches, () => false)

function SpeakerIcon({ on }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" />
      {on ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
    </svg>
  )
}

function Arrow({ dir }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

export default function RelicDiaries() {
  const single = useSinglePage()
  const [face, setFace] = useState(0)
  const [reader, setReader] = useState(null)
  const [preview, setPreview] = useState(0)
  const [sound, setSound] = useState(soundOn)
  const roomRef = useRef(null)
  const inView = useRef(false)

  const t = Math.min(spreadOf(face), LAST_SPREAD)

  const step = useCallback(dir => {
    setFace(f => {
      if (single) return Math.min(LAST_FACE, Math.max(0, f + dir))
      const next = Math.min(LAST_SPREAD, Math.max(0, Math.min(spreadOf(f), LAST_SPREAD) + dir))
      return firstFaceOf(next)
    })
  }, [single])

  const closeReader = useCallback(f => {
    setReader(null)
    setFace(f)
  }, [])

  // Arrow keys turn the pages while the book is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting }, { threshold: 0.35 })
    io.observe(roomRef.current)
    const onKey = e => {
      if (!inView.current || reader !== null || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
    }
    window.addEventListener('keydown', onKey)
    return () => { io.disconnect(); window.removeEventListener('keydown', onKey) }
  }, [step, reader])

  const toggleSound = () => {
    const on = !sound
    setSoundOn(on)
    setSound(on)
    // Let the visitor hear what they just switched on
    if (on) { primeSound(); playSlide() }
  }

  // Choosing a chapter in the index brings the book into view, then turns to it
  const openChapter = id => {
    const target = faceOfPage(id)
    const r = roomRef.current.getBoundingClientRect()
    const visible = r.top > -r.height * 0.3 && r.bottom < innerHeight + r.height * 0.3
    if (visible) { setFace(target); return }
    roomRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setTimeout(() => setFace(target), 550)
  }

  // What the caption under the book says
  let eyebrow
  let title
  if (single) {
    eyebrow = faceLabel(face)
    title = FACES[face].title
  } else if (t === 0) {
    eyebrow = 'Cover'
    title = 'Relic Diaries'
  } else {
    eyebrow = `${faceLabel(2 * t - 1)}  ·  ${faceLabel(2 * t)}`
    title = `${FACES[2 * t - 1].title}  —  ${FACES[2 * t].title}`
  }
  const atStart = face === 0
  const atEnd = single ? face >= LAST_FACE : t >= LAST_SPREAD
  const readFace = single || t === 0 ? Math.min(face, 31) : 2 * t - 1

  return (
    <div className="relic-page">
      {/* 1. Opening quote */}
      <section className="journey-hero-banner relic-hero" style={{ backgroundImage: 'url(/images/car-detail.jpg)' }}>
        <div className="journey-hero-content">
          <span className="journey-hero-quote-mark">&ldquo;</span>
          <h2 className="journey-hero-quote">
            Relics aren&rsquo;t just built.{' '}
            <br />
            They&rsquo;re whispered into form.
          </h2>
          <div className="journey-hero-divider"></div>
          <span className="journey-hero-name">Shreya Mahanot</span>
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="relic-intro">
        <span className="relic-eyebrow">A journey of craft, passion &amp; legacy</span>
        <h1 className="relic-intro-title">Relic Diaries</h1>
        <div className="relic-rule"><span /></div>
        <p>
          Relic Diaries is a collection of reflections by Shreya Mahanot — exploring the
          intersections of art, memory, time, and craft.
        </p>
        <p>
          This diary follows one paper relic from its first fold to its final form, across thirty
          illustrated chapters. Open it below and turn the pages, or choose a chapter from the index.
        </p>
      </section>

      {/* 3. The book */}
      <section className="relic-room" ref={roomRef} aria-label="Relic Diaries, the book">
        <div className="relic-room-glow" aria-hidden="true" />
        <RelicBook key={single ? 'one-page' : 'two-page'} face={face} single={single} onStep={step} onGo={setFace} onRead={setReader} />

        <div className="relic-controls">
          <div className="relic-nav">
            <button type="button" className="relic-arrow" onClick={() => step(-1)} disabled={atStart} aria-label="Previous page">
              <Arrow dir={-1} />
            </button>
            <div className="relic-caption" aria-live="polite">
              <span className="relic-caption-eyebrow">{eyebrow}</span>
              <span className="relic-caption-title">{title}</span>
            </div>
            <button type="button" className="relic-arrow" onClick={() => step(1)} disabled={atEnd} aria-label="Next page">
              <Arrow dir={1} />
            </button>
          </div>

          <input
            className="relic-scrub"
            type="range"
            min="0"
            max={single ? LAST_FACE : LAST_SPREAD}
            value={single ? face : t}
            onChange={e => {
              const v = Number(e.target.value)
              setFace(single ? v : firstFaceOf(v))
            }}
            aria-label="Move through the diary"
            aria-valuetext={eyebrow}
            style={{ '--fill': `${((single ? face : t) / (single ? LAST_FACE : LAST_SPREAD)) * 100}%` }}
          />

          <div className="relic-tools">
            <button type="button" className="relic-tool" onClick={() => setFace(1)}>
              Contents
            </button>
            <button type="button" className="relic-tool" onClick={() => setReader(readFace)}>
              Read closely
            </button>
            <button
              type="button"
              className="relic-tool relic-tool--icon"
              onClick={toggleSound}
              aria-pressed={sound}
              aria-label="Page-turn sound"
              title={sound ? 'Turn the page sound off' : 'Turn the page sound on'}
            >
              <SpeakerIcon on={sound} />
            </button>
          </div>
          <p className="relic-hint">
            {single
              ? 'Swipe or tap the page to turn it'
              : 'Click a page or use the arrow keys to turn · the lens on each page opens it full size'}
          </p>
        </div>
      </section>

      {/* 4. The index, laid out like the diary's own contents page */}
      <section className="relic-index" aria-labelledby="relic-index-title">
        <div className="relic-index-frame">
          <span className="relic-eyebrow">Contents &amp; chapter index</span>
          <h2 id="relic-index-title" className="relic-index-title">Inside the Diary</h2>
          <div className="relic-rule"><span /></div>

          <div className="relic-index-grid">
            {INDEX_COLUMNS.map((col, c) => (
              <div className={`relic-index-col relic-index-col--${c}`} key={col.heading}>
                <h3 className="relic-index-heading">{col.heading}</h3>
                <ol>
                  {col.pages.map(p => (
                    <li key={p.id}>
                      <button
                        type="button"
                        className="relic-entry"
                        onClick={() => openChapter(p.id)}
                        onMouseEnter={() => setPreview(faceOfPage(p.id))}
                        onFocus={() => setPreview(faceOfPage(p.id))}
                      >
                        <span className="relic-entry-title">{p.title}</span>
                        <span className="relic-entry-dots" aria-hidden="true" />
                        <span className="relic-entry-num">{p.id}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            ))}

            <figure className="relic-preview" aria-hidden="true">
              <button type="button" tabIndex={-1} onClick={() => setReader(preview)}>
                <img src={faceSrc(preview, true)} alt="" style={{ backgroundColor: FACES[preview].tone }} />
              </button>
              <figcaption>
                <span>{faceLabel(preview)}</span>
                {FACES[preview].title}
              </figcaption>
            </figure>
          </div>

          <p className="relic-index-motto">Imagination · Craftsmanship · Heritage</p>
        </div>
      </section>

      {/* 5. Closing quote */}
      <section className="journey-hero-banner relic-outro" style={{ backgroundImage: 'url(/images/14.jpg)' }}>
        <div className="journey-hero-content">
          <h2 className="journey-hero-quote">
            Some creations belong to today.{' '}
            <br />
            Others belong to every tomorrow.
          </h2>
          <div className="journey-hero-divider"></div>
          <span className="journey-hero-name">Relic Diaries · Crafted Beyond Time</span>
          <Link to="/bespoke" className="btn btn--lines relic-outro-btn">Commission a Relic</Link>
        </div>
      </section>

      {reader !== null && <RelicReader face={reader} onClose={closeReader} />}
    </div>
  )
}
