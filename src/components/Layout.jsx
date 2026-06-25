export function PageBanner({ title, bgImage, gold }) {
  const style = bgImage
    ? { backgroundImage: `url(${bgImage})` }
    : {}

  return (
    <section
      className={`page-banner${gold ? ' page-banner--gold' : ''}`}
      style={style}
    >
      <h1 className="page-banner-title">{title}</h1>
    </section>
  )
}

export function ContentSection({ children, gray, className = '' }) {
  return (
    <section className={`content-section${gray ? ' content-section--gray' : ''} ${className}`}>
      <div className="container">
        {children}
      </div>
    </section>
  )
}

export function TwoCol({ children }) {
  return <div className="two-col">{children}</div>
}

export function ColImage({ src, alt }) {
  return (
    <div className="col col-img">
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

export function ColBgImage({ bgImage }) {
  return (
    <div
      className="col col-bg-image"
      style={{ backgroundImage: `url(${bgImage})` }}
    />
  )
}

export function ColText({ children }) {
  return (
    <div className="col col-text">
      <div className="content-block">
        {children}
      </div>
    </div>
  )
}

export function Divider() {
  return <div className="divider" />
}

export function EmptyState({ message = 'Content coming soon.' }) {
  return (
    <div className="empty-state">
      <p>{message}</p>
    </div>
  )
}
