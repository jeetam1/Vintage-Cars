import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-content">
        <div className="footer-divider"></div>
        <p className="footer-credit">
          Designed by Shorya Mahanot | ©{' '}
          <a href="https://shreyamahanot.com" target="_blank" rel="noopener noreferrer">
            shreyamahanot.com
          </a>{' '}
          – All Rights Reserved. All images, photographs, and designs are registered and
          protected under applicable intellectual property laws.
          <br />
          Unauthorized use, reproduction, or distribution is strictly prohibited.
        </p>
        <div className="footer-links">
          <Link to="/licensing">Licensing</Link>
        </div>
      </div>
    </footer>
  )
}
