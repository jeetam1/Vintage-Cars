import { Link } from 'react-router-dom'
import { PageBanner } from '../components/Layout'

export default function NotFound() {
  return (
    <>
      <PageBanner title="Page not found" gold />
      <div className="empty-state">
        <p>This page doesn’t exist, or it has moved.</p>
        <Link to="/" className="btn btn--gold btn--lines not-found-home">
          Back to home
        </Link>
      </div>
    </>
  )
}
