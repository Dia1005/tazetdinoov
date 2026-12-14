import { useState } from 'react'
import { portfolio } from '../../data/siteContent'
import { photos } from '../../data/photos'
import { useInView } from '../../hooks/useInView'
import { goToBooking } from '../../lib/events'
import { Button } from '../ui/Button'
import { Lightbox } from '../ui/Lightbox'
import { Photo } from '../ui/Photo'
import { RevealText } from '../ui/RevealText'
import { SectionLabel } from '../ui/SectionLabel'

/** Editorial placement for each slot on the 12-column desktop grid. */
const layout = [
  'md:col-span-7',
  'md:col-span-4 md:col-start-9 md:mt-40',
  'md:col-span-4 md:col-start-2 md:-mt-24',
  'md:col-span-6 md:col-start-7 md:mt-24',
  'md:col-span-3 md:col-start-1 md:mt-8',
  'md:col-span-4 md:col-start-5 md:-mt-16',
  'md:col-span-12 md:mt-16',
]
const sizes = ['58vw', '34vw', '34vw', '50vw', '25vw', '34vw', '100vw']

export function Portfolio() {
  const { ref: viewRef, className: viewClass } = useInView<HTMLDivElement>({
    rootMargin: '0px',
    threshold: 0,
  })
  const [open, setOpen] = useState<number | null>(null)
  const items = photos.portfolio

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="relative py-24 md:py-40">
      <div ref={viewRef} className={`wrap ${viewClass}`}>
        <div className="mb-16 flex flex-col gap-6 md:mb-28 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="04" className="mb-8 text-ivory/60">
              Portfolio
            </SectionLabel>
            <RevealText
              id="portfolio-title"
              lines={['Proof', 'of vibe.']}
              className="display section-heading"
              lineClasses={['', 'pl-[12vw]']}
            />
          </div>
          <p
            className="serif fade-up text-3xl italic text-ivory/60 md:pb-4 md:text-4xl"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            {portfolio.sub}
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-6">
          {items.map((photo, i) => (
            <li
              key={photo.id}
              className={`${i === 0 || i === 6 ? 'col-span-2' : ''} ${layout[i] ?? 'md:col-span-4'}`}
            >
              <PortfolioItem index={i} onOpen={() => setOpen(i)}>
                <Photo
                  photo={photo}
                  sizes={`(min-width: 768px) ${sizes[i] ?? '34vw'}, ${i === 0 || i === 6 ? '100vw' : '50vw'}`}
                />
              </PortfolioItem>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-col items-start gap-6 md:mt-32 md:flex-row md:items-center md:justify-between">
          <p className="display text-[clamp(1.75rem,1rem+2.5vw,3rem)] tracking-[-0.03em]">
            Your event could be{' '}
            <span className="serif normal-case italic tracking-normal text-lime">frame 08.</span>
          </p>
          <Button onClick={() => goToBooking()}>Let’s talk about your event</Button>
        </div>
      </div>
      <Lightbox items={items} index={open} onChange={setOpen} />
    </section>
  )
}

function PortfolioItem({
  index,
  onOpen,
  children,
}: {
  index: number
  onOpen: () => void
  children: React.ReactNode
}) {
  const { ref: itemRef, className: itemClass } = useInView<HTMLButtonElement>()
  return (
    <button
      ref={itemRef}
      type="button"
      onClick={onOpen}
      data-cursor="Look closer"
      aria-label={`Open photo ${index + 1} of ${photos.portfolio.length}`}
      className={`group block w-full text-left ${itemClass}`}
    >
      <div className="img-reveal overflow-hidden">
        <div className="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
          {children}
        </div>
      </div>
      <span className="label mt-3 flex justify-between text-[10px] text-ivory/40 transition-colors group-hover:text-ivory">
        <span>({String(index + 1).padStart(2, '0')})</span>
        <span className="opacity-0 transition-opacity group-hover:opacity-100">View ↗</span>
      </span>
    </button>
  )
}
