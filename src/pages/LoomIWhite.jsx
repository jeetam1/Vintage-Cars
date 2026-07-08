export default function LoomIWhite() {
  return (
    <>
      {/* Hero Image Section */}
      <section className="loom-detail-hero">
        <div className="loom-detail-hero-image-wrap">
          <img
            src="/images/22.jpg"
            alt="Loom I White — vintage car model crafted from paper pipes"
            className="loom-detail-hero-image"
          />
        </div>
      </section>

      {/* Title & Subtitle */}
      <section className="loom-detail-intro">
        <h1 className="loom-detail-title">Loom I</h1>
        <p className="loom-detail-subtitle">Where Precision Becomes Poetry</p>
      </section>

      {/* Description */}
      <section className="loom-detail-description">
        <div className="loom-detail-description-inner">
          <p className="loom-detail-desc-lead">A vision refined by hand.</p>
          <p className="loom-detail-desc-text">
            Sculpted from paper pipes with surgical precision, this is not just a model—it's a dialogue between legacy
            and design. Crafted slowly, shaped purposefully, it reflects an ethos where every form holds meaning.
          </p>
        </div>
      </section>

      {/* Quote Banner with Hands Crafting background */}
      <section 
        className="loom-detail-quote-banner-img"
        style={{ backgroundImage: 'url(/images/21.jpg)' }}
      >
        <div className="loom-detail-quote-overlay"></div>
        <h2 className="loom-detail-quote-text-img">
          "Rooted in tradition, refined by timeless craftsmanship."
        </h2>
      </section>

      {/* The Craftsmanship Section */}
      <section className="loom-detail-craftsmanship">
        <h2 className="loom-detail-section-title">The Craftsmanship</h2>
        <p className="loom-detail-section-text">
          Each line, each fold, each joint reflects intention and care. This creation is composed with quiet focus,
          shaped through time-honored skill and patient artistry. Crafted entirely by hand, it carries the rhythm of
          refined tradition. Every surface tells a story of touch; every form holds balance and purpose.
        </p>
      </section>

      {/* The Richness Section (2x2 Grid) */}
      <section className="loom-detail-richness-section">
        <div className="loom-detail-richness-grid">
          {/* Row 1, Left: Steering Wheel Image */}
          <div className="loom-detail-richness-cell-image-left">
            <img
              src="/images/24.jpg"
              alt="Close-up detail of the steering wheel and dashboard mechanism"
              className="loom-detail-richness-img"
            />
          </div>

          {/* Row 1, Right: Heading */}
          <div className="loom-detail-richness-cell-title-right">
            <h2 className="loom-detail-richness-title">THE RICHNESS</h2>
          </div>

          {/* Row 2, Left: Description Paragraph */}
          <div className="loom-detail-richness-cell-text-left">
            <p className="loom-detail-richness-paragraph">
              Richness reveals itself in intention, in detail, in presence. This creation,
              shaped from humble material, carries the weight of deep thought and devoted
              craft. Its elegance is felt in the balance of every line, the poise of every curve.
              What emerges is more than a model—it is an experience of rarity and soul. A
              form that speaks with quiet strength, offering timeless value beyond measure.
            </p>
          </div>

          {/* Row 2, Right: Mascot Image */}
          <div className="loom-detail-richness-cell-image-right">
            <img
              src="/images/23.jpg"
              alt="Close-up detail of the front hood ornament and bird mascot"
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
          src="/images/25.jpg"
          alt="Bottom floor panel detail of Loom I White model"
          className="loom-detail-bottom-img"
        />
      </section>
    </>
  )
}
