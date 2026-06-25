import { Link } from 'react-router-dom'
import { PageBanner, ContentSection, Divider } from '../components/Layout'

const sectors = [
  { name: 'Travel & Lifestyle', path: '/travel-and-lifestyle', products: ['Hand Bag', 'Sipper', 'Diary', 'Pouch'] },
  { name: 'Advertising & Branding', path: '/advertising-and-branding', products: ['Ceramic Tiles'] },
  { name: 'Home Decor', path: '/home-decore', products: ['Table Lamp'] },
  { name: 'Art & Craft Supplies', path: '/art-and-craft-supplies', products: ['Note Book'] },
  { name: 'Stationery Supplies', path: '/stationery-supplies', products: ['Note Book', 'Calendar'] },
]

export default function Licensing() {
  return (
    <>
      <PageBanner title="Licensing" gold />

      <ContentSection>
        <div className="content-block text-center">
          <h2 className="section-title section-title--gold">Partnership & Licensing</h2>
          <Divider />
          <p className="body-text">
            Shreya Mahanot's paper pipe designs are available for licensing across multiple
            sectors. Whether you're a brand, retailer, or gallery — explore opportunities
            to bring handcrafted artistry to your products.
          </p>
        </div>

        <div className="category-grid">
          {sectors.map((sector, idx) => (
            <Link to={sector.path} className="category-card" key={idx}>
              <h3>{sector.name}</h3>
              <p>{sector.products.join(' · ')}</p>
            </Link>
          ))}
        </div>
      </ContentSection>
    </>
  )
}
