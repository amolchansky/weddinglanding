import { useEffect, useState } from 'react'

function diff(target) {
  const total = Math.max(0, target - Date.now())
  return {
    total,
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  }
}

const plural = (n, forms) => {
  const n10 = n % 10
  const n100 = n % 100
  if (n10 === 1 && n100 !== 11) return forms[0]
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1]
  return forms[2]
}

export default function Countdown({ date }) {
  const target = new Date(date).getTime()
  const [t, setT] = useState(() => diff(target))

  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const units = [
    { value: t.days, label: plural(t.days, ['день', 'дня', 'дней']) },
    { value: t.hours, label: plural(t.hours, ['час', 'часа', 'часов']) },
    { value: t.minutes, label: plural(t.minutes, ['минута', 'минуты', 'минут']) },
    { value: t.seconds, label: plural(t.seconds, ['секунда', 'секунды', 'секунд']) },
  ]

  if (t.total === 0) {
    return <p className="countdown-done">Сегодня тот самый день ✨</p>
  }

  return (
    <div className="countdown">
      {units.map((u) => (
        <div className="countdown-unit" key={u.label}>
          <span className="countdown-value">{String(u.value).padStart(2, '0')}</span>
          <span className="countdown-label">{u.label}</span>
        </div>
      ))}
    </div>
  )
}
