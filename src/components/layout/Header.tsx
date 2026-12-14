import { useEffect, useState } from 'react'
import { nav, ui } from '../../data/siteContent'
import { useActiveSection } from '../../hooks/useActiveSection'
import { goToContact } from '../../lib/events'
import { Button } from '../ui/Button'
import { Navigation } from './Navigation'
import { MobileMenu } from './MobileMenu'
import { siteConfig } from '../../data/siteConfig'

const ids = nav.map((n) => n.id)

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`intro-down fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled
            ? 'border-b border-ivory/8 bg-obsidian/90 backdrop-blur-md'
            : 'border-b border-transparent'
        }`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <a
            href="#top"
            className="label group flex items-center gap-2 text-[12px] text-ivory"
            aria-label={ui.home}
            data-cursor={ui.cursor.home}
          >
            <span className="inline-block h-2 w-2 rounded-full bg-lime transition-transform duration-500 group-hover:scale-[2.2]" />
            {siteConfig.name}
          </a>
          <nav aria-label={ui.mainNav} className="hidden md:block">
            <Navigation
              active={active}
              className="label flex gap-8 text-[11px] text-ivory/75 lg:gap-12"
              itemClassName="hover:text-ivory aria-[current=true]:text-ivory"
            />
          </nav>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => goToContact()}
              className="hidden !min-h-11 !px-5 !text-[11px] lg:inline-flex"
            >
              {ui.cta}
            </Button>
            <button
              className="label flex h-11 items-center gap-2 rounded-full border border-ivory/25 px-4 text-[11px] md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              {ui.menu}
              <span aria-hidden className="flex flex-col gap-[3px]">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </>
  )
}
