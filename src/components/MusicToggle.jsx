import { useEffect, useRef, useState } from 'react'
import { wedding } from '../data/wedding'

export default function MusicToggle() {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = ref.current
    if (audio) audio.volume = 0.35
  }, [])

  if (!wedding.musicUrl) return null

  const toggle = () => {
    const audio = ref.current
    if (!audio) return
    if (playing) {
      audio.pause()
    } else {
      audio.play().catch(() => {})
    }
    setPlaying(!playing)
  }

  return (
    <>
      <audio ref={ref} src={wedding.musicUrl} loop preload="none" />
      <button
        type="button"
        className={`music-toggle ${playing ? 'is-playing' : ''}`}
        onClick={toggle}
        aria-label={playing ? 'Выключить музыку' : 'Включить музыку'}
      >
        <span className="music-bars">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </>
  )
}
