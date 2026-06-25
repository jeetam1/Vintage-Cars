import { PageBanner, ContentSection, Divider } from '../components/Layout'

const quotes = [
  "Time doesn't slip through her fingers — it takes shape under them.",
  "Memory is her blueprint, and time is her palette.",
  "She doesn't rush against time — she rewinds it softly, with paper.",
  "In her world, memories are not faded — they are folded, rolled, and sculpted anew.",
  "In a world that moves too fast, her relics ask us to pause… and remember.",
  "Each relic is a timestamp carved with care — a quiet witness to once-upon-a-time.",
  "Her art is not aged — it's ageless.",
  "Her relics don't restore time — they relive it.",
  "A century lives in each corner of her creation.",
  "She makes memory tangible — not in words, but in woven time.",
]

export default function TimeAndMemory() {
  return (
    <>
      <PageBanner title="Time & Memory" gold />

      <ContentSection>
        <div className="content-block text-center">
          <h2 className="section-title section-title--gold">Relic Diaries</h2>
          <Divider />
          <p className="body-text">
            On preservation, patience, and the sacred art of holding time still.
          </p>
        </div>

        <div style={{ maxWidth: '700px', margin: '40px auto 0' }}>
          {quotes.map((quote, idx) => (
            <div className="quote-list-item" key={idx}>
              "{quote}"
            </div>
          ))}
        </div>
      </ContentSection>
    </>
  )
}
