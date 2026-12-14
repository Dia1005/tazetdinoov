import { siteConfig, whatsappHref } from '../../data/siteConfig'
import { contact } from '../../data/siteContent'
import { useInView } from '../../hooks/useInView'
import { BookingForm } from '../forms/BookingForm'
import { Button } from '../ui/Button'
import { RevealText } from '../ui/RevealText'
import { SectionLabel } from '../ui/SectionLabel'

export function Contact() {
  const { ref: viewRef, className: viewClass } = useInView<HTMLDivElement>()
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark relative py-24 md:py-40"
    >
      <div ref={viewRef} className={`wrap grid gap-16 md:grid-cols-12 md:gap-8 ${viewClass}`}>
        <div className="md:col-span-5">
          <SectionLabel index="06" className="mb-8 text-ivory/60">
            Contact
          </SectionLabel>
          <RevealText
            id="contact-title"
            lines={contact.heading}
            className="display text-[clamp(2.75rem,1rem+5vw,6rem)]"
            lineClasses={['', 'text-lime']}
          />
          <p
            className="fade-up mt-8 max-w-sm text-lg text-ivory/70"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            {contact.copy}
          </p>
          {(whatsappHref || siteConfig.instagramUrl) && (
            <div
              className="on-dark fade-up mt-10 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row"
              style={{ '--i': 4 } as React.CSSProperties}
            >
              {whatsappHref && (
                <Button href={whatsappHref} target="_blank" variant="ghost">
                  Contact on WhatsApp
                </Button>
              )}
              {siteConfig.instagramUrl && (
                <Button href={siteConfig.instagramUrl} target="_blank" variant="ghost">
                  Follow on Instagram
                </Button>
              )}
            </div>
          )}
        </div>
        <div
          className="fade-up md:col-span-6 md:col-start-7"
          style={{ '--i': 2 } as React.CSSProperties}
        >
          <BookingForm />
        </div>
      </div>
    </section>
  )
}
