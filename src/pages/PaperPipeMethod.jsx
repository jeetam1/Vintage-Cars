import { PageBanner, ContentSection, Divider } from '../components/Layout'

const steps = [
  {
    title: 'Paper Selection',
    description:
      'The process begins with choosing the right paper — evaluating grain direction, weight, and absorbency. Only paper with optimal characteristics is selected, ensuring each pipe will hold its shape through rolling, curing, and weaving.',
    image: '/images/car-detail.jpg',
  },
  {
    title: 'Rolling',
    description:
      'Each pipe is rolled diagonally over a fine wire or stick, creating a tight, uniform cylinder. The angle, pressure, and speed of the roll determine the pipe\'s diameter and strength. No two pipes are ever identical — each carries the fingerprint of its making.',
    image: '/images/car-front.jpg',
  },
  {
    title: 'Curing',
    description:
      'After rolling, the pipes are left to dry naturally. No heat, no force — just time. This slow curing process allows the paper fibres to settle and bond, giving the pipe its structural integrity. Rushing this step would compromise everything that follows.',
    image: '/images/car-side-view.jpg',
  },
  {
    title: 'Shaping',
    description:
      'Once cured, each pipe is sanded, trimmed, and formed to match the exact dimensions required for its role in the sculpture. Wheels, chassis, fenders, dashboards — every component begins as a shaped pipe.',
    image: '/images/hero-car.jpg',
  },
  {
    title: 'Weaving',
    description:
      'This is the heart of the method. Pipes are interwoven without glue, without joints — held together purely by tension and structure. The weave creates a surface that is both lightweight and remarkably strong, mimicking the body panels of the original vehicles.',
    image: '/images/car-red-accent.jpg',
  },
  {
    title: 'Finishing',
    description:
      'The completed sculpture receives an archival-grade eco-sealant coat, protecting it while preserving the natural texture of the paper. Finally, it is hand-painted in vintage hues — ivory, maroon, charcoal, and gold — chosen to evoke the era each car represents.',
    image: '/images/car-grayscale.jpg',
  },
]

export default function PaperPipeMethod() {
  return (
    <>
      <PageBanner title="The Paper Pipe Method" gold />

      <ContentSection>
        <div className="content-block text-center">
          <h2 className="section-title section-title--gold">Six Steps. One Vision.</h2>
          <Divider />
          <p className="body-text">
            Every sculpture follows a six-step process that transforms flat sheets of paper
            into three-dimensional vintage automobiles. There are no shortcuts, no machines,
            no compromises.
          </p>
        </div>
      </ContentSection>

      <div className="process-steps">
        {steps.map((step, idx) => (
          <div className="process-step" key={idx}>
            <div className="step-image">
              <img src={step.image} alt={step.title} loading="lazy" />
            </div>
            <div className="step-content">
              <div className="step-number">{step.title}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="body-text">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
