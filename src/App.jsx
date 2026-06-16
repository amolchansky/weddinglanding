import { useEffect, useRef } from 'react'
import Preloader from './components/Preloader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import LoveStory from './components/LoveStory'
import QuoteBand from './components/QuoteBand'
import Schedule from './components/Schedule'
import Gifts from './components/Gifts'
import Bring from './components/Bring'
import Location from './components/Location'
import Transfer from './components/Transfer'
import Rsvp from './components/Rsvp'
import Footer from './components/Footer'
import MusicToggle from './components/MusicToggle'
import Section from './components/Section'
import { wedding } from './data/wedding'
import './App.css'

export default function App() {
  const rsvpRef = useRef(null)

  const scrollToRsvp = () => {
    rsvpRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Плавное появление блоков при прокрутке
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Preloader />
      <Nav />
      <MusicToggle />

      <div className="app">
        <Hero onRsvpClick={scrollToRsvp} />

        <main>
          <LoveStory />
          <Schedule />

          <QuoteBand />

          {wedding.dressCode && (
            <Section id="dresscode" eyebrow="Несколько слов" title={wedding.dressCode.title}>
              <p className="dresscode-text reveal">{wedding.dressCode.text}</p>
              {wedding.dressCode.palette && (
                <div className="palette reveal">
                  {wedding.dressCode.palette.map((c) => (
                    <div className="swatch" key={c.hex}>
                      <span className="swatch-dot" style={{ background: c.hex }} />
                      <span className="swatch-name">{c.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </Section>
          )}

          <Gifts />
          <Bring />
          <Location />
          <Transfer />
          <Rsvp ref={rsvpRef} />
        </main>

        <Footer />
      </div>
    </>
  )
}
