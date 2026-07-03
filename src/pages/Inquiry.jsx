import { useState } from 'react'

export default function Inquiry() {
  const [formOpen, setFormOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormOpen(false)
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 2000)
  }

  return (
    <>
      {/* Hero Banner with Background Image */}
      <section
        className="inquiry-hero"
        style={{
          backgroundImage: 'url(/images/18.jpg)',
          backgroundPosition: '50% 30%'
        }}
      >
        <div className="inquiry-hero-overlay"></div>
        <div className="inquiry-hero-content">
          <h1 className="inquiry-hero-title">Inquiry</h1>

          {/* White Card with sliding content */}
          <div className="inquiry-card">
            <div className="inquiry-card-slider">
              {/* CTA Content */}
              <div className={`inquiry-card-cta${formOpen ? ' hidden-left' : ''}`}>
                <h2 className="inquiry-card-heading">
                  Let's craft something timeless together.
                </h2>
                <p className="inquiry-card-subtitle">
                  A message today, a memory tomorrow.
                </p>
                <button
                  className="btn btn--gold btn--lines"
                  id="inquiry-cta-btn"
                  onClick={() => setFormOpen(true)}
                >
                  Drop us a line!
                </button>
              </div>

              {/* Form Content */}
              <div className={`inquiry-card-form${formOpen ? ' active' : ''}`}>
                <button
                  className="inquiry-card-close"
                  onClick={() => setFormOpen(false)}
                  aria-label="Close contact form"
                >
                  ✕
                </button>
                <h2 className="inquiry-card-form-title">Drop us a line!</h2>

                {submitted ? (
                  <div className="inquiry-panel-success">
                    <p>Thank you! Your message has been sent.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} id="inquiry-form">
                    <div className="inquiry-form-group">
                      <input
                        className="inquiry-form-input"
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="inquiry-form-group">
                      <input
                        className="inquiry-form-input"
                        type="email"
                        name="email"
                        placeholder="Email*"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="inquiry-form-group">
                      <textarea
                        className="inquiry-form-textarea"
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <p className="inquiry-panel-privacy">
                      This site is protected by reCAPTCHA and the Google{' '}
                      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
                      {' '}and{' '}
                      <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>
                      {' '}apply.
                    </p>

                    <div className="inquiry-panel-submit">
                      <button type="submit" className="btn btn--gold btn--lines" id="inquiry-send-btn">
                        Send
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
