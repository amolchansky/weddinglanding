import { useEffect, useState } from 'react'
import { wedding } from '../data/wedding'

export default function Preloader() {
  const [hidden, setHidden] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 1100)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!hidden) return
    document.body.style.overflow = ''
    const t = setTimeout(() => setGone(true), 700)
    return () => clearTimeout(t)
  }, [hidden])

  if (gone) return null

  return (
    <div className={`preloader ${hidden ? 'is-hidden' : ''}`}>
      <div className="preloader-inner">
        <span className="preloader-monogram">
          {wedding.groom[0]} <span className="amp">&amp;</span> {wedding.bride[0]}
        </span>
        <span className="preloader-bar" />
      </div>
    </div>
  )
}
