import { wedding } from '../data/wedding'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-names">
        {wedding.groom} &amp; {wedding.bride}
      </div>
      <p className="footer-date">{wedding.dateLabel}</p>
      <span className="footer-heart">♥</span>
    </footer>
  )
}
