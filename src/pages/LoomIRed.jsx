export default function LoomIRed() {
  return (
    <>
      {/* Hero Image Section */}
      <section className="loom-detail-hero">
        <div className="loom-detail-hero-image-wrap">
          <img
            src="/images/13.jpg"
            alt="Loom II — vintage car model crafted from paper pipes"
            className="loom-detail-hero-image"
          />
        </div>
      </section>

      {/* Title Section (LOOM II) */}
      <section className="loom-detail-intro">
        <h1 className="loom-detail-title">LOOM II</h1>
      </section>

      {/* Description Paragraph */}
      <section className="loom-detail-description">
        <div className="loom-detail-description-inner">
          <p className="loom-detail-desc-text">
            Loom II continues a legacy shaped by thought and touch. Every detail reflects deeper understanding,
            greater presence. Composed in rhythm and refined through silence, it weaves tradition into form—expressing
            grace, intention, and timeless craftsmanship in every line and fold.
          </p>
        </div>
      </section>

      {/* Craftsmanship Quote Section */}
      <section className="loom-detail-craftsmanship">
        <h2 className="loom-detail-section-title">CRAFTMANSHIP</h2>
        <p className="loom-detail-section-quote">
          "Held by hands, built through rhythm—this is legacy in structure."
        </p>
      </section>

      {/* The Elegance Section (2x2 Grid) */}
      <section className="loom-detail-richness-section">
        <div className="loom-detail-richness-grid">
          {/* Row 1, Left: Steering Wheel Image */}
          <div className="loom-detail-richness-cell-image-left">
            <img
              src="/images/19.jpg"
              alt="Close-up detail of the handcrafted paper pipe mechanism"
              className="loom-detail-richness-img"
            />
          </div>

          {/* Row 1, Right: Heading */}
          <div className="loom-detail-richness-cell-title-right">
            <h2 className="loom-detail-richness-title">ELEGANCE</h2>
          </div>

          {/* Row 2, Left: Description Paragraph */}
          <div className="loom-detail-richness-cell-text-left">
            <p className="loom-detail-richness-paragraph loom-detail-elegance-quote">
              "Elegance needs no gesture—its presence alone completes the room."
            </p>
          </div>

          {/* Row 2, Right: Mascot Image */}
          <div className="loom-detail-richness-cell-image-right">
            <img
              src="/images/18.jpg"
              alt="Golden detail of the vintage car model showing rich craftsmanship"
              className="loom-detail-richness-img"
            />
          </div>
        </div>
      </section>

      {/* IP Registration */}
      <section className="loom-detail-registration">
        <p className="loom-detail-reg-text">
          IP Design Registration No. – 389049-001
        </p>
      </section>

      {/* Bottom Detail Image Banner */}
      <section className="loom-detail-bottom-banner">
        <img
          src="/images/14.jpg"
          alt="Bottom detailed view of Loom II Red model"
          className="loom-detail-bottom-img"
        />
      </section>
    </>
  )
}
