import { Link } from 'react-router-dom'

export default function WeavingProcess() {
  return (
    <>
      {/* 1. Hero Quote Banner */}
      <section
        className="journey-hero-banner"
        style={{
          backgroundImage: 'url(/images/3.jpg)'
        }}
      >
        <div className="journey-hero-content">
          <span className="journey-hero-quote-mark">{'“'}</span>
          <h2 className="journey-hero-quote">
            EACH PIPE HOLDS MEMORY.
            <br />
            EACH WEAVE HOLDS TIME.
          </h2>
          <div className="journey-hero-divider"></div>
          <span className="journey-hero-name">Shreya Mahanot</span>
        </div>
      </section>

      {/* 2. Main Page Content */}
      <div className="journey-container" style={{ paddingBottom: '48px' }}>
        <section className="journey-section">
          <h2 className="journey-title-dark">
            Weaving Process
          </h2>
          <div className="journey-body-text">
            <p>
              Components are not glued — they are interwoven with other pipes, creating <strong>jointless strength</strong>.
            </p>
            <p>
              Once assembled, the relic is coated with an archival-grade, eco-safe sealant and hand-painted in vintage hues like ivory, maroon, charcoal, or gold.
            </p>
            <p>
              <Link to="/3d-car" className="weaving-3d-link">See the weave up close on the 3D car</Link>
            </p>
          </div>
        </section>
      </div>

      {/* 3. Flush Image Row */}
      <div className="method-gallery-row" style={{ marginBottom: 0 }}>
        <div className="method-gallery-item">
          <img src="/images/2.jpg" alt="Woven paper body, steering wheel and dashboard" />
        </div>
        <div className="method-gallery-item">
          <img src="/images/6.jpg" alt="Woven paper hood with the mascot and a headlamp" />
        </div>
        <div className="method-gallery-item">
          <img src="/images/13.jpg" alt="Finished woven car with red fenders" />
        </div>
      </div>
    </>
  )
}
