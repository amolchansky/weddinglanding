import Countdown from './Countdown'
import AddToCalendar from './AddToCalendar'
import { wedding } from '../data/wedding'

export default function Hero({ onRsvpClick }) {
  return (
    <header
      className="hero"
      style={{ backgroundImage: `url(${wedding.images.hero})` }}
    >
      <div className="hero-overlay" />
      <div className="hero-content reveal">
        <p className="hero-eyebrow">{wedding.greeting}</p>
        <p className="hero-sub">{wedding.invitationText}</p>

        <div className="hero-names">
          <span className="name">{wedding.groom}</span>
          <span className="amp">&amp;</span>
          <span className="name">{wedding.bride}</span>
        </div>

        <div className="hero-date">
          <span className="line" />
          <span>{wedding.dateLabel}</span>
          <span className="dot">•</span>
          <span>{wedding.timeLabel}</span>
          <span className="line" />
        </div>

        <Countdown date={wedding.date} />

        <button className="btn btn-primary" onClick={onRsvpClick}>
          Подтвердить присутствие
        </button>

        <AddToCalendar />
      </div>

      <span className="hero-scroll" aria-hidden="true">
        <span className="hero-scroll-line" />
      </span>
    </header>
  )
}
