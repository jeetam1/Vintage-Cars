import ModelViewerSection from '../components/ModelViewerSection'

export default function Sustainability() {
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
          <span className="journey-hero-quote-mark">{'\u201C'}</span>
          <h2 className="journey-hero-quote">
            WHAT THE WORLD DISCARDS, I WEAVE INTO LEGACY — BECAUSE
            <br />
            TRUE LUXURY IS WHAT ENDURES.
          </h2>
          <div className="journey-hero-divider"></div>
          <span className="journey-hero-name">Shreya Mahanot</span>
        </div>
      </section>

      {/* 2. Main Page Content */}
      <div className="journey-container" style={{ paddingBottom: '48px' }}>
        <section className="journey-section" style={{ marginBottom: '0' }}>
          <h2 className="journey-title-dark">
            Sustainability Through Craft
          </h2>
          <div className="journey-body-text">
            <p>
              At the core of Shreya Mahanot's artistry lies an unwavering commitment to <strong>sustainability</strong>. Every vintage car sculpture is born from discarded newspapers — materials the world considers waste.
            </p>
            <p>
              Through the <strong>Paper Pipe Method</strong>, these forgotten pages are transformed into enduring works of art. No trees are felled. No toxins are released. Each creation is a quiet act of environmental reverence.
            </p>
          </div>
        </section>
      </div>

      {/* 3. Interactive 3D Model Viewer Showcase & Testing */}
      <ModelViewerSection />


      {/* 4. Additional Content */}
      <div className="journey-container" style={{ paddingBottom: '48px' }}>
        <section className="journey-section">
          <h2 className="journey-title-dark">
            Zero Waste. Infinite Art.
          </h2>
          <div className="journey-body-text">
            <p>
              Every paper pipe is rolled by hand. Every joint is woven without synthetic adhesive. The finishing coats use <strong>eco-safe, archival-grade sealants</strong> — ensuring that each sculpture lasts generations without harming the earth.
            </p>
            <p>
              Shreya's practice proves that <strong>luxury and sustainability are not opposites</strong> — they are partners. Her work stands as living proof that the most refined beauty can emerge from the most humble origins.
            </p>
          </div>
        </section>
      </div>

      {/* 5. Closing Quote Banner */}
      <section
        className="journey-hero-banner"
        style={{
          backgroundImage: 'url(/images/8.jpg)'
        }}
      >
        <div className="journey-hero-content">
          <span className="journey-hero-quote-mark">{'\u201C'}</span>
          <h2 className="journey-hero-quote">
            I DON'T CREATE FROM NEW. I CREATE FROM MEMORY —
            <br />
            AND MEMORY NEVER WASTES.
          </h2>
          <div className="journey-hero-divider"></div>
          <span className="journey-hero-name">Shreya Mahanot</span>
        </div>
      </section>
    </>
  )
}
