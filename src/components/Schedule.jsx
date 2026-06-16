import { wedding } from '../data/wedding'
import Section from './Section'
import Icon from './Icons'

export default function Schedule() {
  return (
    <Section id="schedule" eyebrow="Как пройдёт день" title="Программа">
      <div className="timeline">
        {wedding.schedule.map((item, i) => (
          <div className="timeline-item reveal" key={i} style={{ '--i': i }}>
            <span className="timeline-time">{item.time}</span>
            <span className="timeline-icon">
              <Icon name={item.icon} />
            </span>
            <div className="timeline-body">
              <h3 className="timeline-title">{item.title}</h3>
              {item.desc && <p className="timeline-desc">{item.desc}</p>}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
