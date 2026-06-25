import { PageBanner, ContentSection, Divider } from '../components/Layout'

export default function Philosophy() {
  return (
    <>
      <PageBanner title="Philosophy" gold />

      <ContentSection>
        <div className="content-block text-center">
          <h2 className="section-title section-title--gold">Art Is Not to Impress. Art Is to Preserve.</h2>
          <Divider />
          <p className="body-text">
            Shreya Mahanot does not create for applause. She creates to hold time still.
            Her work is a slow, deliberate act of preservation — each sculpture a quiet
            rebellion against the disposable nature of modern creation.
          </p>
        </div>
      </ContentSection>

      <div className="two-col">
        <div
          className="col col-bg-image"
          style={{
            backgroundImage: 'url(/images/car-front.jpg)',
            backgroundPosition: '50% 50%',
          }}
        />
        <div className="col col-text">
          <div className="content-block">
            <h2 className="section-title section-title--gold">Restoration, Not Replication</h2>
            <Divider />
            <p className="body-text">
              The cars Shreya builds are not copies. They are restorations of memory — shaped
              by research, intuition, and a deep respect for the original machines. Every curve,
              every spoke, every dashboard detail is reimagined through the language of paper.
            </p>
          </div>
        </div>
      </div>

      <ContentSection gray>
        <div className="content-block text-center">
          <h2 className="section-title section-title--gold">Natural Materials, Unnatural Patience</h2>
          <Divider />
          <p className="body-text">
            Paper is fragile. But in Shreya's hands, it becomes strong. Through rolling,
            curing, and weaving, she transforms the most delicate of materials into structures
            that feel permanent. There is no glue in the weave. No molds in the shaping.
            Only hands, paper, and time.
          </p>
        </div>
      </ContentSection>

      <div className="two-col">
        <div className="col col-text">
          <div className="content-block">
            <h2 className="section-title section-title--gold">Precision-Led Creation</h2>
            <Divider />
            <p className="body-text">
              Trained as a diamond assorter and grader, Shreya brings the precision of gemology
              to her art. She measures, she grades, she sorts — not stones, but paper pipes.
              Each one is evaluated for consistency, strength, and beauty before it becomes
              part of a sculpture.
            </p>
            <p className="body-text">
              Weaving is her meditation. Shaping is her craft. And the finished car is her
              offering to the memory of machines that once defined an era.
            </p>
          </div>
        </div>
        <div
          className="col col-bg-image"
          style={{
            backgroundImage: 'url(/images/car-detail.jpg)',
            backgroundPosition: '50% 50%',
          }}
        />
      </div>
    </>
  )
}
