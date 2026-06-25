import { PageBanner, EmptyState } from '../components/Layout'

export default function PlaceholderPage({ title }) {
  return (
    <>
      <PageBanner title={title} gold />
      <EmptyState message="Content coming soon." />
    </>
  )
}
