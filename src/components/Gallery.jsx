import { wedding } from '../data/wedding'
import Section from './Section'

export default function Gallery() {
  const g = wedding.gallery
  if (!g || !g.photos?.length) return null

  return (
    <Section id="gallery" eyebrow={g.eyebrow} title={g.title} className="gallery-section">
      <div className="gallery-grid">
        {g.photos.map((src, i) => (
          <figure className="gallery-item reveal" key={i} style={{ '--i': i }}>
            <img src={src} alt={`Фото ${i + 1}`} loading="lazy" />
          </figure>
        ))}
      </div>
    </Section>
  )
}
