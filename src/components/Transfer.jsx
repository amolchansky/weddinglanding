import { wedding } from '../data/wedding'
import Icon from './Icons'

export default function Transfer() {
  const t = wedding.transfer
  if (!t) return null

  return (
    <section id="transfer" className="transfer">
      <div className="transfer-card reveal">
        <span className="transfer-icon">
          <Icon name="bus" />
        </span>
        <p className="section-eyebrow">{t.eyebrow}</p>
        <h2 className="transfer-title">{t.title}</h2>
        <p className="transfer-text">{t.text}</p>

        <div className="transfer-routes">
          {t.routes.map((r, i) => (
            <div className="transfer-route" key={i}>
              <span className="transfer-time">{r.time}</span>
              <span className="transfer-label">{r.label}</span>
              <span className="transfer-place">{r.place}</span>
            </div>
          ))}
        </div>

        {t.note && <p className="transfer-note">{t.note}</p>}
      </div>
    </section>
  )
}
