import { wedding } from '../data/wedding'
import Section from './Section'

export default function Location() {
  const { location } = wedding
  return (
    <Section id="location" eyebrow="Где встречаемся" title="Локация">
      <div className="location reveal">
        <div className="location-info">
          <h3 className="location-name">{location.name}</h3>
          <p className="location-address">{location.address}</p>
          {location.note && <p className="location-note">{location.note}</p>}
        </div>
        <div className="location-map">
          <iframe
            title="Карта"
            src={location.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </Section>
  )
}
