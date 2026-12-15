import { useEffect, useRef, useState } from 'react'
import { createCarScene, VIEWS } from '../car3d/carScene'
import '../styles/car3d.css'

const backgrounds = [
  { id: 'dusk', label: 'Dusk' },
  { id: 'night', label: 'Night' },
  { id: 'daylight', label: 'Daylight' },
]

export default function Car3D() {
  const stageRef = useRef(null)
  const sceneRef = useRef(null)
  const viewsRef = useRef(null)
  const [attempt, setAttempt] = useState(0)
  const [phase, setPhase] = useState('loading') // loading, driving, ready, error, no3d
  const [progress, setProgress] = useState(0)
  const [view, setView] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [turning, setTurning] = useState(true)
  const [touring, setTouring] = useState(false)
  const [background, setBackground] = useState('night')

  useEffect(() => {
    let scene
    try {
      scene = createCarScene(stageRef.current, {
        onProgress: (p) => setProgress(Math.round(p * 100)),
        onPhase: setPhase,
        onView: setView,
        onZoomed: setZoomed,
        onTurning: setTurning,
        onTouring: setTouring,
      })
    } catch (error) {
      console.error(error)
      setPhase('no3d')
      return undefined
    }
    sceneRef.current = scene
    if (import.meta.env.DEV) window.__car = scene
    return () => {
      sceneRef.current = null
      setTouring(false)
      scene.dispose()
    }
  }, [attempt])

  useEffect(() => {
    sceneRef.current?.setTheme(background)
  }, [background, attempt])

  // On a phone the row of views is wider than the screen: keep the chosen one in sight
  useEffect(() => {
    const row = viewsRef.current
    const button = row?.children[view]
    if (button) row.scrollTo({ left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' })
  }, [view])

  const retry = () => {
    setPhase('loading')
    setProgress(0)
    setAttempt((n) => n + 1)
  }

  const ready = phase === 'ready'

  return (
    <section className={`car3d car3d--${background}${ready ? ' is-ready' : ''}`} aria-label="Vintage paper car in 3D">
      <div className="car3d-stage" ref={stageRef}></div>

      <header className={`car3d-title${zoomed ? ' is-away' : ''}`}>
        <h1>Vintage paper car</h1>
        <p>Drag to turn it. Scroll or pinch to zoom in.</p>
      </header>

      {phase === 'loading' && (
        <div className="car3d-message" role="status">
          <span>{progress < 100 ? `The car is on its way, ${progress}%` : 'Almost here'}</span>
          <div className="car3d-bar">
            <div style={{ transform: `scaleX(${progress / 100})` }}></div>
          </div>
        </div>
      )}
      {phase === 'error' && (
        <div className="car3d-message" role="alert">
          <span>The car didn’t load. Check your connection and try again.</span>
          <button className="car3d-tool" onClick={retry}>Try again</button>
        </div>
      )}
      {phase === 'no3d' && (
        <div className="car3d-message" role="alert">
          <span>This browser has 3D graphics switched off, so the car can’t be shown.</span>
        </div>
      )}
      {phase === 'driving' && (
        <button className="car3d-tool car3d-skip" onClick={() => sceneRef.current?.skip()}>Skip</button>
      )}
      {ready && touring && (
        <button className="car3d-tool car3d-skip car3d-skip--tour" onClick={() => sceneRef.current?.skip()}>
          Skip tour
        </button>
      )}

      <div className="car3d-tools" inert={!ready}>
        <button className="car3d-tool" onClick={() => sceneRef.current?.driveIn()}>Drive in again</button>
        <button className="car3d-tool" onClick={() => sceneRef.current?.setTurning(!turning)}>
          {turning ? 'Stop turning' : 'Turn slowly'}
        </button>
        <div className="car3d-backgrounds" role="group" aria-label="Background">
          {backgrounds.map((b) => (
            <button
              key={b.id}
              className={`car3d-swatch car3d-swatch--${b.id}`}
              aria-label={b.label}
              title={b.label}
              aria-pressed={background === b.id}
              onClick={() => setBackground(b.id)}
            ></button>
          ))}
        </div>
      </div>

      <div className="car3d-views" inert={!ready} role="group" aria-label="Views of the car" ref={viewsRef}>
        {VIEWS.map((v, i) => (
          <button key={v.label} aria-pressed={view === i} onClick={() => sceneRef.current?.go(i)}>
            {v.label}
          </button>
        ))}
      </div>
    </section>
  )
}
