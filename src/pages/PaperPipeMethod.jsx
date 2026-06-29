export default function PaperPipeMethod() {
  return (
    <>
      {/* 1. Hero Quote Banner */}
      <section
        className="journey-hero-banner"
        style={{
          backgroundImage: 'url(/images/4.jpg)'
        }}
      >
        <div className="journey-hero-content">
          <span className="journey-hero-quote-mark">{'\u201C'}</span>
          <h2 className="journey-hero-quote">
            BEFORE IT BECOMES A RELIC, IT BEGINS AS A ROLL — SOFT, SILENT,
            <br />
            AND SHAPELESS.
          </h2>
          <div className="journey-hero-divider"></div>
          <span className="journey-hero-name">Shreya Mahanot</span>
        </div>
      </section>

      {/* 2. Main Page Content Container */}
      <div className="journey-container" style={{ paddingBottom: '48px' }}>
        {/* Section 1: Intro */}
        <section className="journey-section" style={{ marginBottom: '0' }}>
          <h2 className="journey-title-dark">
            Where Silence Finds Structure
          </h2>
          <div className="journey-body-text">
            <p>
              At the heart of Shreya Mahanot’s sculptural work lies a revolutionary, self-invented technique: <strong>The Paper Pipe Method</strong>. Rooted in tradition but executed with radical care, this method transforms ordinary newspaper into <strong>sculptural paper pipes</strong>, which are then woven into vintage car forms.
            </p>
            <p>
              Each pipe holds memory. Each weave holds time.
            </p>
          </div>
        </section>
      </div>

      {/* 3. Flush Triple Image Row */}
      <div className="method-gallery-row">
        <div className="method-gallery-item">
          <img
            src="/images/5.jpg"
            alt="Paper Pipe Method Front view"
          />
        </div>
        <div className="method-gallery-item">
          <img
            src="/images/6.jpg"
            alt="Paper Pipe Method Detail view"
          />
        </div>
        <div className="method-gallery-item">
          <img
            src="/images/7.jpg"
            alt="Paper Pipe Method Rear view"
          />
        </div>
      </div>

      {/* 4. Steps Grid Section */}
      <div className="method-grid-container">
        <h2 className="method-section-title">
          WELCOME TO SHREYA MAHANOT’S ART GALLERY
        </h2>
        <div className="method-divider"></div>

        <div className="method-grid">
          <div className="method-grid-item">
            <h3>Paper Selection</h3>
            <p>
              Only specific grades of newspaper are chosen — with optimal grain, flexibility, and absorbency.
            </p>
          </div>
          <div className="method-grid-item">
            <h3>Rolling</h3>
            <p>
              Each strip is rolled diagonally using a fine wire or stick to form seamless pipes. No pipe is identical.
            </p>
          </div>
          <div className="method-grid-item">
            <h3>Curing</h3>
            <p>
              The pipes are dried naturally — a slow, meditative process to gain strength and resilience.
            </p>
          </div>
          <div className="method-grid-item">
            <h3>Shaping</h3>
            <p>
              Pipes are bent, cut, sanded, and formed into structural car parts. Every curve is intentional.
            </p>
          </div>
          <div className="method-grid-item">
            <h3>Weaving</h3>
            <p>
              Components are not glued — they are interwoven with other pipes, creating <strong>jointless strength</strong>.
            </p>
          </div>
          <div className="method-grid-item">
            <h3>Finishing</h3>
            <p>
              Once assembled, the relic is coated with an archival-grade, eco-safe sealant and hand-painted in vintage hues like ivory, maroon, charcoal, or gold.
            </p>
          </div>
        </div>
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
            MY PIPES ARE NOT DECORATION. THEY ARE THE BONES OF MEMORY,
            <br />
            BUILT WITH SILENCE AND SPUN WITH PATIENCE.
          </h2>
          <div className="journey-hero-divider"></div>
          <span className="journey-hero-name">Shreya Mahanot</span>
        </div>
      </section>
    </>
  )
}
