import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { goToContact } from '../../lib/events'
import { Button } from '../ui/Button'
import { SocialLinks } from '../ui/SocialLinks'
import { Navigation } from './Navigation'
import { ui } from '../../data/siteContent'

type Props = { open: boolean; onClose: () => void; active: string }

export function MobileMenu({ open, onClose, active }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.querySelector<HTMLElement>('button')?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <div
      id="mobile-menu"
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={ui.menu}
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-[65] flex flex-col bg-obsidian transition-[clip-path] duration-700 ease-[var(--ease-in-out-quart)] md:hidden ${
        open ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)]'
      }`}
    >
      <div className="wrap flex h-[var(--header-h)] items-center justify-between">
        <span className="label text-[12px]">{ui.menu}</span>
        <button
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25"
          aria-label={ui.closeMenu}
        >
          <X size={18} />
        </button>
      </div>
      <nav aria-label={ui.mainNav} className="wrap flex flex-1 flex-col justify-center">
        <Navigation
          active={active}
          onNavigate={onClose}
          className="display flex flex-col gap-1 text-[clamp(2.1rem,11vw,3.8rem)]"
          itemClassName="py-1"
        />
      </nav>
      <div className="wrap flex flex-col gap-6 pb-10">
        <Button
          onClick={() => {
            onClose()
            goToContact()
          }}
          className="w-full"
        >
          {ui.cta}
        </Button>
        <SocialLinks className="justify-center" />
        <p className="label text-center text-ivory/35">{ui.menuFooter}</p>
      </div>
    </div>
  )
}
