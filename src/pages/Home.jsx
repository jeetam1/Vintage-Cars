import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const slideshowImages = [
  'https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3412.JPG',
  'https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3346.JPG',
  'https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3512.JPG'
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideshowImages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slideshowImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slideshowImages.length) % slideshowImages.length)
  }

  return (
    <>
      {/* Section 1: Logo + Hero Image */}
      <section className="home-hero-section" id="hero" style={{ paddingTop: '0px' }}>
        <div className="home-hero-image-wrap">
          <img
            src="https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/IMG_16902.jpg"
            alt="Handcrafted vintage car sculpture by Shreya Mahanot"
            className="home-hero-image"
          />
        </div>
      </section>

      {/* Section 2: Tagline */}
      <section className="home-tagline-section">
        <h2 className="home-tagline-title">Discreet Handcrafted Vintage Cars</h2>
        <p className="home-tagline-sub">Treasure | Art | Emotions</p>
      </section>

      {/* Section 3: Two-column — Artist photo + Name */}
      <section className="home-artist-section">
        <div className="home-artist-col home-artist-col--image">
          <div
            className="home-artist-bg"
            style={{
              backgroundImage: 'url(https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3404.JPG)',
              backgroundPosition: '50% 50%',
            }}
          />
        </div>
        <div className="home-artist-col home-artist-col--text">
          <h2 className="home-artist-name">Shreya Mahanot</h2>
        </div>
      </section>

      {/* Section 4: Ethereal Craft Text */}
      <section className="home-about-section">
        <div className="home-about-inner">
          <h2 className="home-about-title">Ethereal Craft Woven with Timeless Elegance</h2>
          <p className="home-about-text">
            Shreya, an artist driven by passion and creativity, brings life to the world of vintage
            cars through her intricate handcrafted masterpieces. Each car is a testament to her
            dedication, made from weaved newspaper pipes that breathe new life into forgotten relics
            of the past. Shreya's work is not just about crafting vintage cars; it's about evoking
            memories, capturing timeless elegance, and weaving stories into every detail. With every
            piece, she invites you to take a journey back in time, celebrating both artistry and
            sustainability.
          </p>
        </div>
      </section>

      {/* Section 5: The Loom Series CTA Banner */}
      <section
        className="home-loom-banner"
        style={{
          backgroundImage: 'url(https://img1.wsimg.com/isteam/ip/50760ed1-3642-4d94-a247-fc1fc9cb4599/345A3348.JPG)',
          backgroundPosition: '50% 50%',
        }}
      >
        <div className="home-loom-banner-inner">
          <h2 className="home-loom-banner-title">The Loom Series</h2>
          <Link to="/the-loom-series" className="btn btn--lines home-loom-btn">
            Find Out More
          </Link>
        </div>
      </section>

      {/* Section 6: Bottom Slideshow Gallery */}
      <section className="home-slideshow-section">
        <div className="home-slideshow-container">
          {slideshowImages.map((src, index) => (
            <div
              key={src}
              className={`home-slide ${index === currentSlide ? 'active' : ''}`}
              style={{
                backgroundImage: `url(${src})`,
                backgroundPosition: '50% 50%',
              }}
            />
          ))}

          {/* Navigation Arrows */}
          <button
            className="slideshow-arrow slideshow-arrow--prev"
            onClick={prevSlide}
            aria-label="Previous image"
          >
            &#10216;
          </button>
          <button
            className="slideshow-arrow slideshow-arrow--next"
            onClick={nextSlide}
            aria-label="Next image"
          >
            &#10217;
          </button>

          {/* Dots Indicator */}
          <div className="slideshow-dots">
            {slideshowImages.map((_, index) => (
              <button
                key={index}
                className={`slideshow-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
