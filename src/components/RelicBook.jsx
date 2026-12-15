import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FACES, LAST_FACE, LAST_SPREAD, faceSrc, isPicture, spreadOf } from '../data/relicDiaries'
import { playTurn, primeSound, restSound } from './flipSound'

// Leaves lie flat on the right (0°) until they are turned over the spine to the left (−180°).
// Two-page view: a book of 17 leaves; leaf L carries face 2L on its front and face 2L+1 on its back.
// One-page view: a stack of 33 sheets, one page each; only the right side is shown, so the page
// being read lifts away over its left edge and uncovers the next one, with nothing else in sight.
const SPREAD_LEAVES = Math.ceil(FACES.length / 2)
const SINGLE_SHEETS = LAST_FACE + 1
const ease = p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2)
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Pages within this many leaves of the open spread get their image; the rest stay a plain tone
const NEAR = 1
const isNear = (i, t) => i >= t - 1 - NEAR && i <= t + NEAR

function Face({ face, side, near, onRead }) {
  // The blank back of a sheet in one-page view; it is never seen face-on
  if (face === null) return <div className={`rb-face rb-face--${side} rb-face--blank`} />
  const f = FACES[face]
  const picture = isPicture(face)
  return (
    <div className={`rb-face rb-face--${side}`} style={{ backgroundColor: f.tone }}>
      {picture && near && (
        <img src={faceSrc(face)} alt={`Relic Diaries — ${f.title}`} draggable="false" loading="lazy" decoding="async" />
      )}
      {f.id === 'end' && <EndPage />}
      {f.id === 'back' && <div className="rb-back-cover"><span>R</span></div>}
      {picture && (
        <button
          type="button"
          className="rb-zoom"
          aria-label={`Read ${f.title} closely`}
          onClick={e => { e.stopPropagation(); onRead(face) }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" /></svg>
        </button>
      )}
      <div className="rb-shade" />
    </div>
  )
}

function EndPage() {
  return (
    <div className="rb-end">
      <div className="rb-end-frame">
        <span className="rb-end-eyebrow">Relic Diaries</span>
        <h3 className="rb-end-title">Thank you for turning these pages</h3>
        <div className="rb-end-rule" />
        <p className="rb-end-text">Every relic has a beginning.<br />This is mine.</p>
        <span className="rb-end-sign">Shreya Mahanot</span>
        <div className="rb-end-actions">
          <button type="button" className="rb-end-btn" data-action="restart">Back to the cover</button>
          <Link to="/bespoke" className="rb-end-btn">Commission a relic</Link>
        </div>
      </div>
    </div>
  )
}

/**
 * face   – the page being read (see FACES)
 * single – show one page at a time (phones); otherwise two pages lie open.
 *          The page remounts the book when this changes, since the two views have different leaves.
 * onStep(dir), onGo(face), onRead(face) – navigation requests handled by the page
 */
export default function RelicBook({ face, single, onStep, onGo, onRead }) {
  const LEAVES = single ? SINGLE_SHEETS : SPREAD_LEAVES
  // How many leaves lie turned to the left
  const t = single ? face : Math.min(spreadOf(face), LAST_SPREAD)
  const frontOf = i => (single ? i : 2 * i)
  const backOf = i => (single ? null : 2 * i + 1)
  const bookRef = useRef(null)
  const leafRefs = useRef([])
  const anim = useRef(null)
  const frame = useRef(0)
  const gesture = useRef(null)
  const swipedAt = useRef(-1e9)
  const [hover, setHover] = useState(null)
  const [peek, setPeek] = useState(false)
  const peeked = useRef(false)
  // Leaves whose images have been shown once keep them, so turning back never flashes
  const [seen, setSeen] = useState(() => new Set())

  if (!anim.current) {
    anim.current = Array.from({ length: LEAVES }, (_, i) => {
      const a = i < t ? -180 : 0
      return { a, from: a, to: a, start: 0, dur: 1 }
    })
  }

  useEffect(() => {
    setSeen(prev => {
      const add = []
      for (let i = 0; i < LEAVES; i++) if (isNear(i, t) && !prev.has(i)) add.push(i)
      if (!add.length) return prev
      const next = new Set(prev)
      add.forEach(i => next.add(i))
      return next
    })
  }, [t, LEAVES])

  // Draw every leaf at its current angle. Lifted leaves rise above flat ones; among flat leaves,
  // the lowest leaf is on top on the right side and the highest one on top on the left.
  // Only what can be seen is drawn: turning leaves and the top resting leaf on each side (plus the
  // one beneath it while the top one is lifted), and of each leaf only the side facing the reader.
  // Keeping every page as a drawn layer needs hundreds of megabytes of graphics memory at phone
  // sharpness; phones then drop parts of the top page and the pages beneath show through.
  const paint = useCallback(() => {
    const list = anim.current
    const now = performance.now()
    const turning = s => s.a !== s.to && now >= s.start
    const show = list.map(turning)
    const keep = (order, onSide) => {
      for (const i of order) {
        const s = list[i]
        if (turning(s) || !onSide(s)) continue
        show[i] = true
        // A flat top page covers everything below it; a lifted one shows the page beneath
        if (s.a === 0 || s.a === -180) return
      }
    }
    const up = list.map((_, i) => i)
    keep(up, s => s.a > -90)
    // In one-page view the left side is out of sight; the sheet that comes back is still kept ready
    keep(up.reverse(), s => s.a <= -90)

    list.forEach((s, i) => {
      const el = leafRefs.current[i]
      if (!el) return
      const right = s.a > -90
      const lift = right ? -s.a : 180 + s.a
      const tie = right ? LEAVES - i : i
      const z = lift > 0.5 ? 100 + Math.round(lift * 4) * 20 + tie : tie
      const transform = `rotateY(${s.a.toFixed(2)}deg)`
      if (el.style.transform !== transform) el.style.transform = transform
      el.style.zIndex = z
      const shade = Math.sin((lift * Math.PI) / 180).toFixed(3)
      if (el.style.getPropertyValue('--lift') !== shade) el.style.setProperty('--lift', shade)
      const [front, back] = el.children
      const vf = show[i] && right ? 'visible' : 'hidden'
      const vb = show[i] && !right ? 'visible' : 'hidden'
      if (front.style.visibility !== vf) front.style.visibility = vf
      if (back.style.visibility !== vb) back.style.visibility = vb
    })
  }, [LEAVES])

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current)
    const tick = now => {
      let busy = false
      anim.current.forEach(s => {
        if (s.a === s.to) return
        const p = Math.min(1, Math.max(0, (now - s.start) / s.dur))
        s.a = p >= 1 ? s.to : s.from + (s.to - s.from) * ease(p)
        if (s.a !== s.to) busy = true
      })
      paint()
      if (busy) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [paint])

  // Aim every leaf at its resting angle for the open spread (plus a small lift under the mouse)
  useLayoutEffect(() => {
    const goal = anim.current.map((_, i) => (i < t ? -180 : 0))
    if (!single && hover === 'next' && t < LEAVES - 1) goal[t] = -9
    if (!single && hover === 'prev' && t > 0) goal[t - 1] = -171
    if (peek && t === 0) goal[0] = -22

    const changed = []
    anim.current.forEach((s, i) => { if (s.to !== goal[i]) changed.push(i) })
    if (!changed.length) return

    const still = reducedMotion()
    const forward = changed.some(i => goal[i] < anim.current[i].to)
    if (!forward) changed.reverse()
    const turns = changed.filter(i => Math.abs(goal[i] - anim.current[i].a) > 60).length
    const gap = turns > 1 ? Math.min(110, 640 / turns) : 0
    const now = performance.now()
    const sounds = []
    let k = 0
    changed.forEach(i => {
      const s = anim.current[i]
      const big = Math.abs(goal[i] - s.a) > 60
      s.from = s.a
      s.to = goal[i]
      s.start = now + (big ? k++ * gap : 0)
      s.dur = big ? (turns > 1 ? 620 : 900) : 380
      // Only real page turns make a sound, not the small lift under the mouse or the cover's hint
      if (big) {
        sounds.push({
          delay: (s.start - now) / 1000,
          dur: s.dur / 1000,
          riffle: turns > 1,
          cover: i === 0,
        })
      }
      if (still) s.a = s.to
    })
    if (still) {
      paint()
      // Without the animation, one quick turn stands for however many pages moved
      if (sounds.length) playTurn({ ...sounds[0], delay: 0, dur: 0.5, riffle: false })
    } else {
      run()
      sounds.forEach(playTurn)
    }
  }, [t, hover, peek, single, LEAVES, paint, run])

  // Sound may only start after a click, tap or key press, so wake the audio on the first one
  useEffect(() => {
    const opts = { capture: true, passive: true }
    const events = ['pointerdown', 'keydown', 'touchend']
    events.forEach(e => window.addEventListener(e, primeSound, opts))
    return () => {
      events.forEach(e => window.removeEventListener(e, primeSound, opts))
      restSound()
    }
  }, [])

  useLayoutEffect(() => { paint() })
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  // A first-time hint: once the closed book comes into view, the cover lifts a little and settles
  useEffect(() => {
    if (t !== 0 || peeked.current || reducedMotion()) return
    let timer
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      peeked.current = true
      timer = setTimeout(() => {
        setPeek(true)
        timer = setTimeout(() => setPeek(false), 650)
      }, 900)
    }, { threshold: 0.6 })
    io.observe(bookRef.current)
    return () => { io.disconnect(); clearTimeout(timer) }
  }, [t])

  // In two-page view, a click on the right page turns forward and on the left page turns back.
  // In one-page view (the page lies right of the spine), the left third turns back and the rest forward.
  const sideOf = clientX => {
    const r = bookRef.current.getBoundingClientRect()
    const spine = r.left + r.width / 2
    if (t === 0) return 1
    if (!single) return clientX >= spine ? 1 : -1
    return clientX < spine + (r.width / 2) * 0.3 ? -1 : 1
  }

  const onClick = e => {
    // A swipe can be followed by a click from the same touch; it has already turned the page
    if (performance.now() - swipedAt.current < 500) return
    if (e.target.closest('[data-action="restart"]')) { onGo(0); return }
    if (e.target.closest('a, button')) return
    onStep(sideOf(e.clientX))
  }

  const onPointerMove = e => {
    if (e.pointerType !== 'mouse' || single) return
    const side = sideOf(e.clientX) > 0 ? 'next' : 'prev'
    if (side !== hover) setHover(side)
  }

  const onPointerDown = e => {
    gesture.current = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY }
  }

  const onPointerUp = e => {
    const g = gesture.current
    gesture.current = null
    if (!g) return
    const dx = e.clientX - g.x
    const dy = e.clientY - g.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swipedAt.current = performance.now()
      onStep(dx < 0 ? 1 : -1)
    }
  }

  // The closed book, and the one-page view, sit centred on the right-hand page
  const shift = single || t === 0 ? -25 : 0
  const leftCount = single ? 0 : t
  const rightCount = LEAVES - t

  return (
    <div className={`rb-stage${single ? ' rb-stage--single' : ''}`}>
      <div
        ref={bookRef}
        className="rb-book"
        style={{ transform: `translateX(${shift}%)`, '--left-n': leftCount, '--right-n': rightCount }}
        onClick={onClick}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHover(null)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { gesture.current = null }}
      >
        <div className={`rb-under rb-under--left${leftCount ? ' is-on' : ''}`} />
        <div className={`rb-under rb-under--right${rightCount ? ' is-on' : ''}`} />
        <div className="rb-leaves">
          {anim.current.map((_, i) => {
            const show = seen.has(i) || isNear(i, t)
            return (
              <div
                key={i}
                ref={el => { leafRefs.current[i] = el }}
                className={`rb-leaf${i === 0 ? ' rb-leaf--cover' : ''}`}
                inert={single ? i !== t : !(i === t || i === t - 1)}
              >
                <Face face={frontOf(i)} side="front" near={show} onRead={onRead} />
                <Face face={backOf(i)} side="back" near={show} onRead={onRead} />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
