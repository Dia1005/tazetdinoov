import { ArrowUp } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { footer, hero, ui } from '../../data/siteContent'
import { Navigation } from './Navigation'
import { SocialLinks } from '../ui/SocialLinks'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ivory/10 pt-20 md:pt-28">
      <div className="wrap grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="serif text-3xl italic text-ivory/80 md:text-4xl">{footer.tagline}</p>
        </div>
        <nav aria-label={ui.footerNav} className="md:col-span-3 md:col-start-7">
          <Navigation
            active=""
            className="label flex flex-col gap-3 text-[12px] text-ivory/70"
            itemClassName="min-h-8 hover:text-ivory"
          />
        </nav>
        <div className="flex flex-col items-start gap-6 md:col-span-3 md:col-start-10 md:items-end">
          <SocialLinks className="md:justify-end" />
          <a
            href="#top"
            className="label group inline-flex min-h-11 items-center gap-3 text-[12px] text-ivory/70 hover:text-ivory"
          >
            {footer.backToTop}
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 transition group-hover:-translate-y-1 group-hover:border-accent group-hover:text-accent">
              <ArrowUp size={16} aria-hidden />
            </span>
          </a>
        </div>
      </div>
      <p
        aria-hidden
        className="display mt-16 select-none normal-case whitespace-nowrap text-center text-[11.4vw] leading-[0.8] text-ivory md:mt-24"
      >
        {hero.last}
      </p>
      <div className="wrap label flex flex-col justify-between gap-2 border-t border-ivory/10 py-6 text-[10px] text-ivory/40 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
        <span>{footer.madeWith}</span>
      </div>
    </footer>
  )
}
