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

export default function App() {
  // Easter egg: the tab misses you.
  useEffect(() => {
    const title = document.title
    const onVis = () => {
      document.title = document.hidden ? 'Psst… the party’s still here' : title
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
        Skip to content
      </a>
      <div aria-hidden className="grid-lines">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <EventFormats />
        <Approach />
        <Marquee text="Good people. Good energy. Questionable dance moves." />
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
