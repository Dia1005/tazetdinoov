import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { handleFrom, siteConfig, whatsappDisplay, whatsappLink } from '../../data/siteConfig'
import { contact, ui } from '../../data/siteContent'
import { useInView } from '../../hooks/useInView'
import { eventFormats, type EventFormat } from '../../lib/events'
import { RevealText } from '../ui/RevealText'
import { SectionLabel } from '../ui/SectionLabel'

type Channel = { key: string; name: string; action: string; detail: string; href: string }

/**
 * Direct contact: visitors write to Daniil themselves (owner decision — no form).
 * Choosing a format card prefills the WhatsApp message with that format.
 */
export function Contact() {
  const { ref: viewRef, className: viewClass } = useInView<HTMLDivElement>()
  const [format, setFormat] = useState<EventFormat | null>(null)

  useEffect(() => {
    const onFormat = (e: Event) => setFormat((e as CustomEvent<EventFormat>).detail)
    window.addEventListener('contact:format', onFormat)
    return () => window.removeEventListener('contact:format', onFormat)
  }, [])

  const message = format
    ? `Здравствуйте, Даниил! Хочу обсудить ${eventFormats[format]}.`
    : siteConfig.whatsappMessage

  const channels = (
    [
      {
        key: 'whatsapp',
        name: 'WhatsApp',
        action: contact.channels.whatsapp,
        detail: whatsappDisplay,
        href: whatsappLink(message),
      },
      {
        key: 'telegram',
        name: 'Telegram',
        action: contact.channels.telegram,
        detail: handleFrom(siteConfig.telegramUrl),
        href: siteConfig.telegramUrl,
      },
      {
        key: 'instagram',
        name: 'Instagram',
        action: contact.channels.instagram,
        detail: handleFrom(siteConfig.instagramUrl),
        href: siteConfig.instagramUrl,
      },
    ] satisfies Channel[]
  ).filter((c) => c.href)

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark relative py-24 md:py-40"
    >
      <div
        ref={viewRef}
        className={`wrap grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-8 ${viewClass}`}
      >
        <div className="md:col-span-5">
          <SectionLabel index="06" className="mb-8 text-ivory/60">
            {contact.label}
          </SectionLabel>
          <RevealText
            id="contact-title"
            lines={contact.heading}
            className="display text-[clamp(2.5rem,1rem+4vw,5rem)]"
            lineClasses={['', 'text-lime']}
          />
          <p
            className="fade-up mt-8 max-w-sm text-lg text-ivory/70"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            {contact.copy}
          </p>
          <div
            className="fade-up mt-10 max-w-sm border-t border-ivory/10 pt-6"
            style={{ '--i': 4 } as React.CSSProperties}
          >
            <p className="label text-ivory/45">{contact.hintLead}</p>
            <ul className="serif mt-3 flex flex-wrap gap-x-3 text-2xl italic text-ivory/85">
              {contact.hints.map((h, i) => (
                <li key={h}>
                  {h}
                  {i < contact.hints.length - 1 && <span className="ml-3 text-lime">·</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7 md:self-end">
          <p
            aria-live="polite"
            className={`label mb-5 min-h-5 text-ivory/60 transition-opacity duration-500 ${
              format ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {format && (
              <>
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-lime align-middle" />
                {contact.chosen}: <span className="text-ivory">{format}</span> —{' '}
                {contact.chosenNote}
              </>
            )}
          </p>
          <ul className="border-t border-ivory/15">
            {channels.map((c, i) => (
              <li
                key={c.key}
                className="fade-up border-b border-ivory/15"
                style={{ '--i': i + 3 } as React.CSSProperties}
              >
                <a
                  id={i === 0 ? 'contact-first' : undefined}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${c.action}${c.detail ? `, ${c.detail}` : ''} ${ui.newTab}`}
                  className="group relative isolate flex min-h-24 items-center gap-5 overflow-hidden px-1 py-6 transition-colors duration-500 hover:text-obsidian focus-visible:text-obsidian md:min-h-32 md:gap-8 md:px-4"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-lime transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                  />
                  <span className="label w-8 shrink-0 text-lime transition-colors group-hover:text-obsidian group-focus-visible:text-obsidian">
                    0{i + 1}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="display text-[clamp(2rem,1.2rem+3vw,4rem)] leading-[0.9] tracking-[-0.04em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                      {c.name}
                    </span>
                    {c.detail && (
                      <span className="text-[0.95rem] text-ivory/55 transition-colors group-hover:text-obsidian/70 group-focus-visible:text-obsidian/70">
                        {c.detail}
                      </span>
                    )}
                  </span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current/30 transition duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:border-obsidian md:h-14 md:w-14">
                    <ArrowUpRight size={20} aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
