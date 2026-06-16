import { wedding } from '../data/wedding'
import Section from './Section'

export default function LoveStory() {
  const s = wedding.loveStory
  if (!s) return null

  return (
    <Section id="story" eyebrow={s.eyebrow} title={s.title}>
      <div className="story">
        {s.items.map((item, i) => (
          <div className={`story-item reveal ${i % 2 ? 'is-right' : 'is-left'}`} key={i}>
            <div className="story-media">
              {item.photo ? (
                <img src={item.photo} alt={item.title} loading="lazy" />
              ) : (
                <span className="story-placeholder">ваше фото</span>
              )}
            </div>
            <div className="story-text">
              <span className="story-date">{item.date}</span>
              <h3 className="story-title">{item.title}</h3>
              <p className="story-desc">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
