import { useEffect, useState } from 'react'

const links = [
  { id: 'story', label: 'История' },
  { id: 'schedule', label: 'Программа' },
  { id: 'dresscode', label: 'Дресс-код' },
  { id: 'gifts', label: 'Подарки' },
  { id: 'bring', label: 'Что взять' },
  { id: 'location', label: 'Локация' },
  { id: 'transfer', label: 'Трансфер' },
  { id: 'rsvp', label: 'Подтвердить' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const toTop = (e) => {
    e.preventDefault()
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <button
        type="button"
        className={`nav-toggle ${shown || open ? 'is-shown' : ''} ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`nav-overlay ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <ul>
          <li>
            <a href="#top" onClick={toTop}>
              В начало
            </a>
          </li>
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={(e) => go(e, l.id)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
