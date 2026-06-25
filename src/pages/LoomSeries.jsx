import { Link } from 'react-router-dom'

export default function LoomSeries() {
  return (
    <>
      {/* Widget 1: Loom I (White) */}
      <section className="loom-section">
        <div className="loom-two-col">
          <div className="loom-col">
            <div className="loom-split-image-container">
              <img
                src="https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3412.JPG"
                alt="Loom I (White) vintage car model"
                className="loom-split-image"
              />
            </div>
          </div>
          <div className="loom-col loom-split-text">
            <h6 className="loom-split-subtitle">White</h6>
            <h1 className="loom-split-title">Loom I</h1>
            <h2 className="loom-split-reg">IP Design Registration No. – 389049-001</h2>
            <Link to="/inquiry" className="loom-btn-link">
              Find out more
            </Link>
          </div>
        </div>
      </section>

      {/* Widget 2: Every Curve, a Craftsman’s Mark */}
      <section className="loom-text-banner">
        <div className="loom-text-banner-inner">
          <h2 className="loom-text-banner-title">Every Curve, a Craftsman’s Mark</h2>
          <p className="loom-text-banner-text">
            Crafted from paper pipes, this vintage car model embodies timeless grace, intricate craftsmanship, and sustainable luxury. Every detail reflects refined design—where simplicity meets sophistication. A tribute to artistry, heritage, and the silent strength of handcrafted elegance.
          </p>
          <Link to="/inquiry" className="loom-btn-link">
            Find out more
          </Link>
        </div>
      </section>

      {/* Widget 3: Loom I (Red) */}
      <section className="loom-section">
        <div className="loom-two-col loom-two-col--alternate">
          <div className="loom-col loom-split-text">
            <h6 className="loom-split-subtitle">Red</h6>
            <h1 className="loom-split-title">Loom I</h1>
            <h2 className="loom-split-reg">IP Design Registration No. – 389049-001</h2>
            <Link to="/inquiry" className="loom-btn-link">
              Find out more
            </Link>
          </div>
          <div className="loom-col">
            <div className="loom-split-image-container">
              <img
                src="https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3373.JPG"
                alt="Loom I (Red) vintage car model"
                className="loom-split-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Widget 4: Designed with Deep Precision */}
      <section className="loom-text-banner">
        <div className="loom-text-banner-inner">
          <h2 className="loom-text-banner-title">Designed with Deep Precision</h2>
          <p className="loom-text-banner-text">
            Where precision guides every curve and mastery defines every line. Each element is shaped with discipline, flowing with strength and clarity. A harmony of bold structure and refined motion—crafted with intention, built to express. This is craftsmanship in motion.
          </p>
          <Link to="/inquiry" className="loom-btn-link">
            Find out more
          </Link>
        </div>
      </section>

      {/* Widget 5: Quote Banner */}
      <section
        className="loom-quote-banner"
        style={{
          backgroundImage: 'url(https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3346.JPG)',
          backgroundPosition: '50% 50%'
        }}
      >
        <h2 className="loom-quote-title">Elegance in every edge</h2>
      </section>
    </>
  )
}
