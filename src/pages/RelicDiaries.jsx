import { Link } from 'react-router-dom'
import { PageBanner, ContentSection, Divider } from '../components/Layout'

const categories = [
  { name: 'Paper & Craft', path: '/paper-and-craft', desc: 'Reflections on the medium and the making' },
  { name: 'Vintage Aesthetics', path: '/vintage-aesthetics', desc: 'The beauty of bygone design' },
  { name: 'Time & Memory', path: '/time-and-memory', desc: 'On preservation, patience, and the past' },
  { name: 'Emotion & Nostalgia', path: '/emotion-and-nostalgia', desc: 'Feeling what we cannot hold' },
  { name: 'Car & Architecture', path: '/car-and-architecture', desc: 'Structure, form, and engineering' },
]

export default function RelicDiaries() {
  return (
    <>
      <PageBanner title="Relic Diaries" gold />

      <ContentSection>
        <div className="content-block text-center">
          <h2 className="section-title section-title--gold">Words from the Workshop</h2>
          <Divider />
          <p className="body-text">
            Relic Diaries is a collection of reflections, quotes, and meditations by Shreya
            Mahanot — exploring the intersections of art, memory, time, and craft.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((cat, idx) => (
            <Link to={cat.path} className="category-card" key={idx}>
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
            </Link>
          ))}
        </div>
      </ContentSection>
    </>
  )
}
