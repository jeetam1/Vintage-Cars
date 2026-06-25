import { useState } from 'react'
import { PageBanner, ContentSection, Divider } from '../components/Layout'

export default function Inquiry() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    country: '',
    phone: '',
    organization: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageBanner title="Inquiry" gold />

      <ContentSection>
        <div className="content-block text-center">
          <h2 className="section-title section-title--gold">Get in Touch</h2>
          <Divider />
          <p className="body-text">
            Whether you're interested in commissioning a bespoke piece, exploring licensing
            opportunities, or simply learning more about Shreya's work — we'd love to hear from you.
          </p>
        </div>
      </ContentSection>

      <ContentSection gray>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          {submitted ? (
            <div className="text-center" style={{ padding: '60px 0' }}>
              <h3 className="section-title section-title--gold">Thank You!</h3>
              <Divider />
              <p className="body-text">
                Your inquiry has been received. We will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} id="inquiry-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="fullName">Full Name</label>
                  <input
                    className="form-input"
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    className="form-input"
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="country">Country</label>
                  <input
                    className="form-input"
                    type="text"
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Contact Number</label>
                  <input
                    className="form-input"
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="organization">
                  Organization / Gallery Name
                </label>
                <input
                  className="form-input"
                  type="text"
                  id="organization"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">
                  Message / Inquiries
                </label>
                <textarea
                  className="form-textarea"
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="text-center" style={{ marginTop: '16px' }}>
                <button type="submit" className="btn btn--gold btn--lines" id="submit-btn">
                  Submit
                </button>
              </div>
            </form>
          )}
        </div>
      </ContentSection>
    </>
  )
}
