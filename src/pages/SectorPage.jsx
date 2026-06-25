import { PageBanner, ContentSection, Divider } from '../components/Layout'

const sectorData = {
  'travel-and-lifestyle': {
    title: 'Travel & Lifestyle',
    products: ['Hand Bag', 'Sipper', 'Diary', 'Pouch'],
  },
  'advertising-and-branding': {
    title: 'Advertising & Branding',
    products: ['Ceramic Tiles'],
  },
  'home-decore': {
    title: 'Home Decor',
    products: ['Table Lamp'],
  },
  'art-and-craft-supplies': {
    title: 'Art & Craft Supplies',
    products: ['Note Book'],
  },
  'stationery-supplies': {
    title: 'Stationery Supplies',
    products: ['Note Book', 'Calendar'],
  },
}

export default function SectorPage({ sectorKey }) {
  const data = sectorData[sectorKey]

  if (!data) {
    return (
      <>
        <PageBanner title="Sector" gold />
        <ContentSection>
          <div className="text-center">
            <p className="body-text">Page not found.</p>
          </div>
        </ContentSection>
      </>
    )
  }

  return (
    <>
      <PageBanner title={data.title} gold />

      <ContentSection>
        <div className="content-block text-center">
          <h2 className="section-title section-title--gold">{data.title}</h2>
          <Divider />
          <p className="body-text">
            Explore licensing opportunities for paper pipe designs in the {data.title.toLowerCase()} sector.
          </p>

          <div className="product-list">
            {data.products.map((product, idx) => (
              <div className="product-item" key={idx}>
                {product}
              </div>
            ))}
          </div>
        </div>
      </ContentSection>
    </>
  )
}
