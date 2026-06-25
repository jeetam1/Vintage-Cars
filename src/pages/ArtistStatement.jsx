import { PageBanner, ContentSection, Divider } from '../components/Layout'

export default function ArtistStatement() {
  return (
    <>
      <PageBanner title="Artist Statement" gold />

      <ContentSection>
        <div className="content-block text-center">
          <h2 className="section-title section-title--gold">
            I Do Not Build to Decorate. I Build to Remember.
          </h2>
          <Divider />
          <p className="body-text">
            Every car I create is a memory preserved in paper. I do not seek perfection
            in the way machines do. I seek honesty — the kind that comes from hands
            that have touched, rolled, shaped, and woven every single pipe into place.
          </p>
        </div>
      </ContentSection>

      <div className="two-col">
        <div
          className="col col-bg-image"
          style={{
            backgroundImage: 'url(/images/car-grayscale.jpg)',
            backgroundPosition: '50% 50%',
          }}
        />
        <div className="col col-text">
          <div className="content-block">
            <p className="body-text">
              My sculptures are not about luxury. They are about time. About the hours
              spent researching a 1908 Model T, the days spent rolling pipes to the right
              diameter, the weeks spent weaving them into a body that breathes.
            </p>
            <p className="body-text">
              I come from a background of diamond grading, where precision is everything.
              That training taught me to see what others miss — the grain of the paper,
              the tension of the weave, the balance of the form.
            </p>
            <p className="body-text">
              When I sit down to build, I am not crafting an object. I am having a
              conversation with the past. And paper is my language.
            </p>
          </div>
        </div>
      </div>

      <ContentSection gray>
        <div className="content-block text-center">
          <p className="body-text italic" style={{ fontSize: '20px' }}>
            "Each car I build carries a century of memory, shaped by nothing more
            than paper, patience, and reverence for what once was."
          </p>
          <Divider />
          <p className="body-text" style={{ color: 'var(--color-gold)' }}>
            — Shreya Mahanot
          </p>
        </div>
      </ContentSection>
    </>
  )
}
