import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FACES, faceLabel, faceSrc } from '../data/relicDiaries'
import { playSlide } from './flipSound'

const LAST = 31 // the reader shows the cover and pages 00–30

/** A full-screen view of one page, with zoom, for reading the small print. */
export default function RelicReader({ face, onClose }) {
  const dialogRef = useRef(null)
  const scrollRef = useRef(null)
  const imgRef = useRef(null)
  const swipe = useRef(null)
  const focusAt = useRef(null)
  const [cur, setCur] = useState(Math.min(face, LAST))
  const [zoom, setZoom] = useState(false)
  const curRef = useRef(cur)
  useEffect(() => { curRef.current = cur }, [cur])

  useEffect(() => {
    const d = dialogRef.current
    d.showModal()
    // Start on the page itself, so the arrow keys work and no button looks pressed
    scrollRef.current.focus({ preventScroll: true })
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = 'hidden'
    // A close() from an earlier run of this effect can still deliver its event after showModal()
    const closed = () => { if (!d.open) onClose(curRef.current) }
    d.addEventListener('close', closed)
    return () => {
      d.removeEventListener('close', closed)
      root.style.overflow = before
      if (d.open) d.close()
    }
  }, [onClose])

  // Fetch the neighbouring pages ahead of time
  useEffect(() => {
    ;[cur - 1, cur + 1].forEach(f => {
      if (f >= 0 && f <= LAST) new Image().src = faceSrc(f)
    })
  }, [cur])

  const go = dir => {
    const next = Math.min(LAST, Math.max(0, cur + dir))
    if (next === cur) return
    playSlide()
    setCur(next)
    setZoom(false)
  }

  // Keep the point that was clicked under the pointer when zooming in
  const toggleZoom = e => {
    const img = imgRef.current
    const box = scrollRef.current
    if (!zoom && img && e) {
      const r = img.getBoundingClientRect()
      const b = box.getBoundingClientRect()
      focusAt.current = {
        fx: (e.clientX - r.left) / r.width,
        fy: (e.clientY - r.top) / r.height,
        x: e.clientX - b.left,
        y: e.clientY - b.top,
      }
    } else {
      focusAt.current = null
    }
    setZoom(z => !z)
  }

  useLayoutEffect(() => {
    const box = scrollRef.current
    const img = imgRef.current
    if (!box || !img) return
    if (zoom && focusAt.current) {
      const { fx, fy, x, y } = focusAt.current
      box.scrollLeft = fx * img.offsetWidth - x
      box.scrollTop = fy * img.offsetHeight - y
    } else {
      box.scrollLeft = zoom ? (box.scrollWidth - box.clientWidth) / 2 : 0
      box.scrollTop = 0
    }
  }, [zoom, cur])

  const onKeyDown = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    else if (e.key === '+' || e.key === '=') setZoom(true)
    else if (e.key === '-') setZoom(false)
  }

  const onPointerDown = e => {
    if (e.pointerType === 'mouse' || zoom) return
    swipe.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = e => {
    const s = swipe.current
    swipe.current = null
    if (!s || zoom) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.2) go(dx < 0 ? 1 : -1)
  }

  const f = FACES[cur]

  return (
    <dialog
      ref={dialogRef}
      className="rr"
      aria-label={`Relic Diaries — ${f.title}`}
      onKeyDown={onKeyDown}
      onClick={e => { if (e.target === dialogRef.current) dialogRef.current.close() }}
    >
      <div className="rr-bar">
        <div className="rr-title">
          <span className="rr-eyebrow">{faceLabel(cur)}</span>
          <span className="rr-name">{f.title}</span>
        </div>
        <div className="rr-tools">
          <button type="button" className="rr-btn" onClick={() => toggleZoom()} aria-pressed={zoom}>
            {zoom ? 'Fit page' : 'Zoom in'}
          </button>
          <button type="button" className="rr-btn rr-close" onClick={() => dialogRef.current.close()} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className={`rr-view${zoom ? ' is-zoomed' : ''}`}
        tabIndex={-1}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { swipe.current = null }}
      >
        <img
          key={cur}
          ref={imgRef}
          src={faceSrc(cur)}
          alt={`Relic Diaries — ${f.title}`}
          style={{ backgroundColor: f.tone }}
          onClick={toggleZoom}
          draggable="false"
        />
      </div>

      <button type="button" className="rr-arrow rr-arrow--prev" onClick={() => go(-1)} disabled={cur === 0} aria-label="Previous page">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" className="rr-arrow rr-arrow--next" onClick={() => go(1)} disabled={cur === LAST} aria-label="Next page">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      <div className="rr-count">{cur + 1} / {LAST + 1}</div>
    </dialog>
  )
}
