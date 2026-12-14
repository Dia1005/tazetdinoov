import { useState } from 'react'
import { portfolio, ui } from '../../data/siteContent'
import { photos, type Photo as PhotoData } from '../../data/photos'
import { useInView } from '../../hooks/useInView'
import { goToContact } from '../../lib/events'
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
  'md:col-span-3 md:col-start-1 md:mt-16',
  'md:col-span-4 md:col-start-5 md:mt-40',
  'md:col-span-3 md:col-start-10 md:mt-8',
  'md:col-span-12 md:mt-16',
]
const sizes = ['58vw', '34vw', '34vw', '50vw', '25vw', '34vw', '25vw', '100vw']
/** Full-width on mobile: the lead frame and the closing panorama. */
const isWide = (i: number, total: number) => i === 0 || i === total - 1
/** A photo's frame height as a share of its width, e.g. "66.7%". */
const frame = (p: PhotoData) => {
  const [w, h] = (p.ratio ?? `${p.width} / ${p.height}`).split('/').map(Number)
  return `${((h / w) * 100).toFixed(2)}%`
}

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
              {portfolio.label}
            </SectionLabel>
            <RevealText
              id="portfolio-title"
              lines={portfolio.heading}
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
              className={`${isWide(i, items.length) ? 'col-span-2' : ''} ${layout[i] ?? 'md:col-span-4'}`}
            >
              <PortfolioItem index={i} caption={photo.caption} onOpen={() => setOpen(i)}>
                {/* Phones: equal 4:5 tiles in pairs. Desktop: each photo's own proportions. */}
                <div
                  className="relative h-0 pb-[var(--r-m)] md:pb-[var(--r-d)]"
                  style={
                    {
                      '--r-m': isWide(i, items.length) ? frame(photo) : '125%',
                      '--r-d': frame(photo),
                    } as React.CSSProperties
                  }
                >
                  <Photo
                    photo={photo}
                    fill
                    sizes={`(min-width: 768px) ${sizes[i] ?? '34vw'}, ${isWide(i, items.length) ? '100vw' : '50vw'}`}
                  />
                </div>
              </PortfolioItem>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-col items-start gap-6 md:mt-32 md:flex-row md:items-center md:justify-between">
          <p className="display text-[clamp(1.35rem,0.8rem+1.9vw,2.3rem)] tracking-[-0.03em]">
            {portfolio.closingLead}{' '}
            <span className="serif normal-case italic tracking-normal text-accent">
              {portfolio.closingFrame} {String(items.length + 1).padStart(2, '0')}.
            </span>
          </p>
          <Button onClick={() => goToContact()}>{portfolio.cta}</Button>
        </div>
      </div>
      <Lightbox items={items} index={open} onChange={setOpen} />
    </section>
  )
}

function PortfolioItem({
  index,
  caption,
  onOpen,
  children,
}: {
  index: number
  caption?: string
  onOpen: () => void
  children: React.ReactNode
}) {
  const { ref: itemRef, className: itemClass } = useInView<HTMLButtonElement>()
  return (
    <button
      ref={itemRef}
      type="button"
      onClick={onOpen}
      data-cursor={ui.cursor.photo}
      aria-label={`${ui.gallery.open} ${index + 1} ${ui.gallery.of} ${photos.portfolio.length}${caption ? `: ${caption}` : ''}`}
      className={`group block w-full text-left ${itemClass}`}
    >
      <div className="img-reveal overflow-hidden">
        <div className="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
          {children}
        </div>
      </div>
      <span className="label mt-3 flex justify-between gap-4 text-[10px] text-ivory/45 transition-colors group-hover:text-ivory">
        <span className="flex gap-3">
          <span className="text-accent/80">({String(index + 1).padStart(2, '0')})</span>
          {caption && <span>{caption}</span>}
        </span>
        <span className="hidden shrink-0 opacity-0 transition-opacity group-hover:opacity-100 md:inline">
          {portfolio.view}
        </span>
      </span>
    </button>
  )
}
