export default function Bespoke() {
  return (
    <>
      {/* Intro: Woven Dreams, Crafted for You */}
      <section className="bespoke-intro">
        <div className="bespoke-intro-inner">
          <h2 className="bespoke-intro-heading">Woven Dreams, Crafted for You</h2>
          <p className="bespoke-intro-text">
            In a world of fleeting moments, a custom creation by Shreya Mahanot is a timeless whisper — a piece of artistry that carries your story, woven gently through threads of paper and passion. Each bespoke vintage car sculpture is not just an object; it is a reflection of memory, sentiment, and soul.
          </p>
          <p className="bespoke-intro-text">
            With a deep reverence for craftsmanship and sustainability, Shreya invites you to embark on a journey of creating your own masterpiece. From the first thread to the final curve, every element is shaped by hand, by heart, and by heritage.
          </p>
          <p className="bespoke-intro-text">
            Whether commemorating a cherished memory, celebrating a journey, or bringing a dream to life, Shreya's custom Weavistry pieces embody emotion in tangible form — a fusion of vintage elegance and delicate artistry.
          </p>
        </div>
      </section>

      {/* The Process — two-column layout */}
      <section className="bespoke-process">
        <div className="bespoke-process-inner">
          <div className="bespoke-process-col bespoke-process-col--text">
            <h2 className="bespoke-process-title">The Process</h2>
            <div className="bespoke-process-divider"></div>

            <div className="bespoke-step">
              <h3 className="bespoke-step-title">Discovery</h3>
              <p className="bespoke-step-text">
                A conversation where your story, inspirations, and visions are gently gathered.
              </p>
            </div>

            <div className="bespoke-step">
              <h3 className="bespoke-step-title">Design</h3>
              <p className="bespoke-step-text">
                Shreya sketches and envisions the soul of your piece — where every weave holds meaning.
              </p>
            </div>

            <div className="bespoke-step">
              <h3 className="bespoke-step-title">Creation</h3>
              <p className="bespoke-step-text">
                Through the patient art of weaving, humble paper transforms into a timeless sculpture crafted uniquely for you.
              </p>
            </div>

            <div className="bespoke-step">
              <h3 className="bespoke-step-title">Delivery</h3>
              <p className="bespoke-step-text">
                Your personal piece of Weavistry, a vessel of memories and artistry, is carefully brought to life and delivered with care.
              </p>
            </div>
          </div>

          <div className="bespoke-process-col bespoke-process-col--image">
            <img
              src="/images/17.jpg"
              alt="Shreya Mahanot crafting a bespoke vintage car sculpture"
              className="bespoke-process-image"
            />
          </div>
        </div>
      </section>

      {/* A Testament to Slow Art */}
      <section className="bespoke-testament">
        <div className="bespoke-testament-inner">
          <h2 className="bespoke-testament-title">A Testament to Slow Art</h2>
          <p className="bespoke-testament-text">
            Each custom creation takes time — honoring the values of patience, authenticity, and individuality. In every curve, every weave, Shreya's hands infuse poetry, heritage, and a piece of your spirit.
          </p>
          <p className="bespoke-testament-text">
            Custom Weavistry is not simply a commission. It is a conversation between artist, material, and memory — resulting in a treasure that transcends time.
          </p>
        </div>
      </section>

      {/* Bottom Banner Image */}
      <section
        className="bespoke-banner"
        style={{
          backgroundImage: 'url(/images/19.jpg)',
          backgroundPosition: '50% 50%'
        }}
      ></section>
    </>
  )
}
