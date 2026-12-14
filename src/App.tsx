import { useEffect } from 'react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { EventFormats } from './components/sections/EventFormats'
import { Approach } from './components/sections/Approach'
import { Portfolio } from './components/sections/Portfolio'
import { BookingProcess } from './components/sections/BookingProcess'
import { Contact } from './components/sections/Contact'
import { Cursor } from './components/ui/Cursor'
import { Marquee } from './components/ui/Marquee'
import { marquee, ui } from './data/siteContent'

export default function App() {
  // Easter egg: the tab misses you.
  useEffect(() => {
    const title = document.title
    const onVis = () => {
      document.title = document.hidden ? ui.tabAway : title
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <>
      <a
        href="#main"
        className="label sr-only z-[90] bg-lime px-4 py-3 text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {ui.skip}
      </a>
      <div aria-hidden className="grid-lines">
        {[0, 1, 2, 3, 4].map((n) => (
          <span key={n} style={{ '--n': n } as React.CSSProperties} />
        ))}
      </div>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <EventFormats />
        <Approach />
        <Marquee text={marquee} />
        <Portfolio />
        <BookingProcess />
        <Contact />
      </main>
      <Footer />
      <Cursor />
      <div aria-hidden className="grain" />
    </>
  )
}
