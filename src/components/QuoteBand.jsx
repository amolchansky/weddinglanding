import { wedding } from '../data/wedding'

export default function QuoteBand() {
  return (
    <section
      className="quote-band"
      style={{ backgroundImage: `url(${wedding.images.quote})` }}
    >
      <div className="quote-band-overlay" />
      <p className="quote-band-text reveal">{wedding.quote}</p>
    </section>
  )
}
