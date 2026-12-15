import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Home', path: '/' },
  {
    label: 'The Revivalist',
    children: [
      { label: 'Her Journey', path: '/her-journey' },
      { label: 'Philosophy', path: '/philosophy' },
      { label: 'Artist Statement', path: '/artist-statement' },
    ],
  },
  {
    label: 'Craftsmanship',
    children: [
      { label: 'The Paper Pipe Method', path: '/the-paper-pipe-method' },
      { label: 'Weaving Process', path: '/weaving-process' },
      { label: 'Sustainability', path: '/sustainability' },
    ],
  },
  { label: 'The Loom Series', path: '/the-loom-series' },
  { label: '3D Car', path: '/3d-car' },
  {
    label: 'Bespoke',
    children: [
      { label: 'Bespoke', path: '/bespoke' },
      { label: 'Inquiry', path: '/inquiry' },
    ],
  },
  { label: 'Relic Diaries', path: '/relic-diaries' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
    document.body.classList.remove('nav-open')
  }, [location])

  const toggleMobile = () => {
    setMobileOpen(!mobileOpen)
    document.body.classList.toggle('nav-open', !mobileOpen)
  }

  const closeMobile = () => {
    setMobileOpen(false)
    document.body.classList.remove('nav-open')
  }

  const toggleMobileDropdown = (idx) => {
    setOpenDropdown(openDropdown === idx ? null : idx)
  }

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="site-header">
        <nav className="nav-wrapper">
          {/* Desktop Navigation */}
          <ul className="nav-menu">
            {navItems.map((item, idx) => {
              const hasActiveChild = item.children && item.children.some(child => location.pathname === child.path);
              return (
                <li className="nav-item" key={idx}>
                  {item.children ? (
                    <>
                      <button className={`nav-link${hasActiveChild ? ' active' : ''}`} aria-expanded="false">
                        {item.label}
                        <span className="nav-arrow"></span>
                      </button>
                      <div className="dropdown">
                        {item.children.map((child, cidx) => (
                          <Link
                            key={cidx}
                            to={child.path}
                            className={`dropdown-item${location.pathname === child.path ? ' active' : ''}`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`nav-link${location.pathname === item.path ? ' active' : ''}`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Hamburger Toggle */}
          <button
            className={`menu-toggle${mobileOpen ? ' active' : ''}`}
            onClick={toggleMobile}
            aria-label="Toggle navigation menu"
            id="menu-toggle"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </header>
      {/* Global Logo Text */}
      <div className="header-logo-wrap">
        <Link to="/" className="header-logo-text">
          SHREYA MAHANOT
        </Link>
      </div>

      {/* Mobile Nav Overlay */}
      <div
        className={`mobile-nav-overlay${mobileOpen ? ' active' : ''}`}
        onClick={closeMobile}
      ></div>

      {/* Mobile Nav Panel */}
      <nav className={`mobile-nav${mobileOpen ? ' active' : ''}`} id="mobile-nav">
        <button className="mobile-nav-close" onClick={closeMobile} aria-label="Close menu">
          ✕
        </button>
        <ul className="mobile-nav-list">
          {navItems.map((item, idx) => {
            const hasActiveChild = item.children && item.children.some(child => location.pathname === child.path);
            return (
              <li
                className={`mobile-nav-item${openDropdown === idx ? ' open' : ''}`}
                key={idx}
              >
                {item.children ? (
                  <>
                    <button
                      className={`mobile-nav-link${hasActiveChild ? ' active' : ''}`}
                      onClick={() => toggleMobileDropdown(idx)}
                    >
                      {item.label}
                      <span className="mobile-arrow"></span>
                    </button>
                    <div className="mobile-dropdown">
                      {item.children.map((child, cidx) => (
                        <Link
                          key={cidx}
                          to={child.path}
                          onClick={closeMobile}
                          className={location.pathname === child.path ? 'active' : ''}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    className={`mobile-nav-link${location.pathname === item.path ? ' active' : ''}`}
                    to={item.path}
                    onClick={closeMobile}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  )
}
