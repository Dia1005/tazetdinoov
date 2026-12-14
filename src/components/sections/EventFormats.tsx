import { ArrowUpRight } from 'lucide-react'
import { formats } from '../../data/siteContent'
import { useInView } from '../../hooks/useInView'
import { goToBooking, type EventFormat } from '../../lib/events'
import { Button } from '../ui/Button'
import { Photo } from '../ui/Photo'
import { RevealText } from '../ui/RevealText'
import { SectionLabel } from '../ui/SectionLabel'

const formatValue: Record<string, EventFormat> = {
  weddings: 'Wedding',
  private: 'Private event',
  corporate: 'Corporate event',
  special: 'Special event',
}

export function EventFormats() {
  const { ref: viewRef, className: viewClass } = useInView<HTMLDivElement>()
  return (
    <section
      id="formats"
      aria-labelledby="formats-title"
      className="on-dark relative py-24 md:py-40"
    >
      <div ref={viewRef} className={`wrap ${viewClass}`}>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="02" className="mb-8 text-ivory/60">
              Formats
            </SectionLabel>
            <RevealText
              id="formats-title"
              lines={['What are we', 'celebrating?']}
              className="display section-heading"
              lineClasses={['', 'md:pl-[8vw]']}
            />
          </div>
          <p
            className="fade-up serif text-2xl italic text-ivory/60 md:col-span-3 md:col-start-10 md:text-right"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            Pick one. Or don’t — <br className="hidden md:block" />
            plot twists welcome.
          </p>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 md:mt-24 lg:grid-cols-4 lg:gap-6">
          {formats.items.map((item, i) => (
            <li
              key={item.id}
              className={`fade-up ${i % 2 ? 'lg:translate-y-20' : ''}`}
              style={{ '--i': i + 2 } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={() => goToBooking(formatValue[item.id])}
                data-cursor="Book this"
                className="group relative flex h-full w-full flex-col overflow-hidden border border-ivory/10 bg-graphite/40 text-left transition-colors duration-500 hover:border-lime/60"
                aria-label={`${item.title}: ${item.text} Request this format.`}
              >
                <div className="flex items-start justify-between p-5">
                  <span className="display text-5xl text-ivory/15 transition-colors duration-500 group-hover:text-lime">
                    0{i + 1}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 transition duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-obsidian">
                    <ArrowUpRight size={18} aria-hidden />
                  </span>
                </div>
                <div className="relative mx-5 aspect-[4/4.4] overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]">
                    <Photo
                      photo={item.photo}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5 pt-6">
                  <h3 className="display text-[1.75rem] leading-[0.95] tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[0.95rem] leading-snug text-ivory/60">{item.text}</p>
                </div>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
              </button>
            </li>
          ))}
        </ul>

        <div
          className="fade-up mt-20 flex flex-col items-start justify-between gap-6 border-t border-ivory/10 pt-10 md:mt-40 md:flex-row md:items-center"
          style={{ '--i': 6 } as React.CSSProperties}
        >
          <p className="display text-[clamp(1.75rem,1rem+2.5vw,3rem)] tracking-[-0.03em]">
            {formats.ctaLead}
          </p>
          <Button onClick={() => goToBooking('Something else')}>{formats.cta}</Button>
        </div>
      </div>
    </section>
  )
}
