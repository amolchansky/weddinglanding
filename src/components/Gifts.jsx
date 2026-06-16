import { wedding } from '../data/wedding'
import Section from './Section'
import Icon from './Icons'

export default function Gifts() {
  const g = wedding.gifts
  if (!g) return null

  return (
    <Section id="gifts" eyebrow={g.eyebrow} title={g.title}>
      {g.intro && <p className="gifts-intro reveal">{g.intro}</p>}

      <div className="gifts-grid">
        {g.items.map((item, i) => (
          <div className="gift-card reveal" key={i} style={{ '--i': i }}>
            <span className="gift-icon">
              <Icon name={item.icon} />
            </span>
            <h3 className="gift-title">{item.title}</h3>
            <p className="gift-text">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
