import { wedding } from '../data/wedding'
import Section from './Section'
import Icon from './Icons'

export default function Bring() {
  const b = wedding.bring
  if (!b) return null

  return (
    <Section id="bring" eyebrow={b.eyebrow} title={b.title} className="bring-section">
      <div className="bring-grid">
        {b.items.map((item, i) => (
          <div className="bring-item reveal" key={i} style={{ '--i': i }}>
            <span className="bring-icon">
              <Icon name={item.icon} />
            </span>
            <h3 className="bring-title">{item.title}</h3>
            <p className="bring-text">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
