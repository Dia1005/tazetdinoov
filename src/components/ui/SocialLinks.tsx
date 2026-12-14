import { ArrowUpRight } from 'lucide-react'
import { siteConfig, whatsappHref } from '../../data/siteConfig'
import { ui } from '../../data/siteContent'

/** Renders only the channels that are configured in siteConfig. */
export function SocialLinks({ className = '' }: { className?: string }) {
  const links = [
    siteConfig.instagramUrl && {
      href: siteConfig.instagramUrl,
      label: 'Instagram',
      aria: 'Instagram Даниила',
    },
    whatsappHref && { href: whatsappHref, label: 'WhatsApp', aria: 'Написать в WhatsApp' },
    siteConfig.telegramUrl && {
      href: siteConfig.telegramUrl,
      label: 'Telegram',
      aria: 'Написать в Telegram',
    },
  ].filter(Boolean) as { href: string; label: string; aria: string }[]

  if (!links.length) return null
  return (
    <ul className={`label flex flex-wrap gap-6 ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${l.aria} ${ui.newTab}`}
            className="inline-flex min-h-11 items-center gap-1 hover:text-accent"
          >
            {l.label}
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  )
}
