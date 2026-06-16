import { wedding } from '../data/wedding'

// Дата хранится как местное время Минска (UTC+3)
const start = new Date(`${wedding.date}+03:00`)
const end = new Date(start.getTime() + (wedding.durationHours || 6) * 3600 * 1000)

const toUTC = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const title = `Свадьба ${wedding.groom} и ${wedding.bride}`
const place = `${wedding.location.name}, ${wedding.location.address}`
const details = wedding.invitationText

function downloadIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WeddingLanding//RU',
    'BEGIN:VEVENT',
    'UID:wedding-sula-2027@invitation',
    `DTSTAMP:${toUTC(start)}`,
    `DTSTART:${toUTC(start)}`,
    `DTEND:${toUTC(end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${place}`,
    `DESCRIPTION:${details}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'wedding.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

const googleUrl =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(title)}` +
  `&dates=${toUTC(start)}/${toUTC(end)}` +
  `&location=${encodeURIComponent(place)}` +
  `&details=${encodeURIComponent(details)}`

export default function AddToCalendar() {
  return (
    <div className="add-cal">
      <button type="button" className="add-cal-btn" onClick={downloadIcs}>
        + В календарь
      </button>
      <a
        className="add-cal-link"
        href={googleUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Google&nbsp;Календарь
      </a>
    </div>
  )
}
