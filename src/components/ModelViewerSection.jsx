import { useState, useRef, useEffect } from 'react'

const modelsList = [
  {
    id: 'video1',
    name: 'video1',
    src: '/video1.glb',
    size: '6.48 MB',
  },
  {
    id: 'video2',
    name: 'video2',
    src: '/video2.glb',
    size: '6.48 MB',
  },
  {
    id: 'video3',
    name: 'video3',
    src: '/video3.glb',
    size: '22.32 MB',
  },
  {
    id: 'video4',
    name: 'video4 HD',
    src: '/video1-hd.glb',
    size: '21.58 MB',
    minFieldOfView: '2deg', // sharp enough to zoom in much closer than the others
  },
]

export default function ModelViewerSection({
  showHeader = false,
  title = '',
  subtitle = '',
}) {
  const [activeModelId, setActiveModelId] = useState('video1')
  const [autoRotate, setAutoRotate] = useState(true)
  const [shadows, setShadows] = useState(true)
  const [bgColor, setBgColor] = useState('#0f0f0f')
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  const viewerRef = useRef(null)

  const activeModel = modelsList.find((m) => m.id === activeModelId) || modelsList[0]

  useEffect(() => {
    setIsLoading(true)
    setLoadingProgress(0)
  }, [activeModelId])

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer) return

    const handleProgress = (event) => {
      const totalProgress = event.detail?.totalProgress ?? 0
      const percent = Math.round(totalProgress * 100)
      setLoadingProgress(percent)
      if (percent >= 100) {
        setTimeout(() => setIsLoading(false), 200)
      }
    }

    const handleLoad = () => {
      setLoadingProgress(100)
      setTimeout(() => setIsLoading(false), 200)
    }

    viewer.addEventListener('progress', handleProgress)
    viewer.addEventListener('load', handleLoad)

    return () => {
      viewer.removeEventListener('progress', handleProgress)
      viewer.removeEventListener('load', handleLoad)
    }
  }, [activeModelId])

  const handleResetCamera = () => {
    const viewer = viewerRef.current
    if (!viewer) return
    // Clear first: the viewer ignores a value it already has, so a second reset would do nothing
    viewer.cameraTarget = ''
    viewer.cameraOrbit = ''
    viewer.fieldOfView = ''
    viewer.cameraTarget = 'auto auto auto'
    viewer.cameraOrbit = 'auto auto auto'
    viewer.fieldOfView = 'auto'
  }

  return (
    <section className="sustainability-model-section">
      <div className="sustainability-model-header" style={{ marginTop: showHeader ? undefined : '0' }}>
        {showHeader && title && (
          <>
            <h2 className="method-section-title">{title}</h2>
            <div className="method-divider"></div>
            {subtitle && <p className="sustainability-model-subtitle">{subtitle}</p>}
          </>
        )}

        {/* Video Model Selector & Feature Toggles */}
        <div className="model-controls-bar" style={{ marginTop: showHeader ? undefined : '0' }}>
          <div className="model-selector-tabs">
            {modelsList.map((model) => (
              <button
                key={model.id}
                className={`model-tab-btn ${activeModelId === model.id ? 'active' : ''}`}
                onClick={() => setActiveModelId(model.id)}
              >
                <span className="model-tab-title">{model.name}</span>
              </button>
            ))}
          </div>

          <div className="model-feature-toggles">
            <button
              className={`model-toggle-btn ${autoRotate ? 'active' : ''}`}
              onClick={() => setAutoRotate(!autoRotate)}
              title="Toggle Auto Rotate"
            >
              {autoRotate ? 'Pause Rotate' : 'Auto Rotate'}
            </button>
            <button
              className={`model-toggle-btn ${shadows ? 'active' : ''}`}
              onClick={() => setShadows(!shadows)}
              title="Toggle Shadows"
            >
              {shadows ? 'Shadows On' : 'Shadows Off'}
            </button>
            <div className="model-bg-selector">
              <span className="bg-selector-label">Background:</span>
              <button
                className={`bg-color-dot ${bgColor === '#0f0f0f' ? 'active' : ''}`}
                style={{ background: '#0f0f0f' }}
                onClick={() => setBgColor('#0f0f0f')}
                title="Dark Background"
              />
              <button
                className={`bg-color-dot ${bgColor === '#1e1e24' ? 'active' : ''}`}
                style={{ background: '#1e1e24' }}
                onClick={() => setBgColor('#1e1e24')}
                title="Slate Background"
              />
              <button
                className={`bg-color-dot ${bgColor === '#2c251e' ? 'active' : ''}`}
                style={{ background: '#2c251e' }}
                onClick={() => setBgColor('#2c251e')}
                title="Warm Gold Background"
              />
            </div>
          </div>
        </div>
      </div>

      {/* High-Quality 3D Model Focus View */}
      <div className="sustainability-model-container">
        <div
          className="sustainability-model-wrapper"
          style={{ background: bgColor, position: 'relative' }}
        >
          {isLoading && (
            <div className="model-loading-overlay">
              <div className="model-spinner-container">
                <div className="model-spinner"></div>
                <div className="model-loading-text">Loading 3D Sculpture...</div>
                <div className="model-progress-bar-bg">
                  <div
                    className="model-progress-bar-fill"
                    style={{ width: `${loadingProgress}%` }}
                  ></div>
                </div>
                <div className="model-progress-percent">{loadingProgress}%</div>
              </div>
            </div>
          )}

          <div className="model-info-overlay">
            <button
              className="model-reset-btn"
              onClick={handleResetCamera}
            >
              Reset Camera
            </button>
          </div>

          <model-viewer
            ref={viewerRef}
            key={activeModel.id}
            src={activeModel.src}
            alt={activeModel.name}
            auto-rotate={autoRotate ? '' : undefined}
            camera-controls
            min-field-of-view={activeModel.minFieldOfView}
            touch-action="pan-y"
            shadow-intensity={shadows ? '1.5' : '0'}
            shadow-softness={shadows ? '0.3' : '0'}
            exposure="1.2"
            environment-image="neutral"
            tone-mapping="neutral"
            interaction-prompt="auto"
            loading="eager"
            style={{
              width: '100%',
              height: '100%',
              background: 'transparent',
            }}
          ></model-viewer>
        </div>
      </div>
    </section>
  )
}

