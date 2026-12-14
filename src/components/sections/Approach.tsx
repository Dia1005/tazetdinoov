import type { CSSProperties } from 'react'
import { approach } from '../../data/siteContent'
import { photos } from '../../data/photos'
import { useInView } from '../../hooks/useInView'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { Photo } from '../ui/Photo'
import { SectionLabel } from '../ui/SectionLabel'

/**
 * Pinned scrollytelling (desktop): as you scroll, each principle is typed out
 * letter by letter while the portrait and halo drift across the frame —
 * the motion idea from the reference video. On mobile it becomes a simple stack.
 */
export function Approach() {
  const pin = useScrollProgress<HTMLElement>('pin')
  const { ref: viewRef, className: viewClass } = useInView<HTMLDivElement>()
  const n = approach.principles.length

  return (
    <section
      id="approach"
      ref={pin}
      aria-labelledby="approach-title"
      className="relative md:h-[340vh]"
    >
      <div
        ref={viewRef}
        className={`md:sticky md:top-0 md:h-[100svh] md:overflow-hidden ${viewClass}`}
      >
        {/* Portrait */}
        <div
          className="pointer-events-none absolute right-[4vw] top-[14vh] hidden h-[76vh] w-[min(34vw,520px)] md:block"
          style={{ translate: 'calc((0.5 - var(--p, 0)) * 14vw) calc(var(--p, 0) * -6vh)' }}
          aria-hidden
        >
          <div
            className="halo left-[-22%] top-[2%] w-[86%]"
            style={{
              translate: 'calc(var(--p, 0) * 30%) 0',
              rotate: 'calc(var(--p, 0) * 90deg)',
              opacity: 'calc(1 - var(--p, 0) * 0.6)',
            }}
          />
          <div className="absolute inset-0" style={{ scale: 'calc(1.08 - var(--p, 0) * 0.08)' }}>
            <Photo photo={photos.approach} fill sizes="34vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-transparent" />
          </div>
        </div>

        <div className="wrap relative flex h-full flex-col justify-center py-24 md:py-0">
          <SectionLabel index="03" className="mb-6 text-ivory/60">
            {approach.label}
          </SectionLabel>
          <h2
            id="approach-title"
            className="display mb-12 max-w-[11ch] text-[clamp(1.85rem,0.8rem+3.5vw,4.2rem)] md:mb-[6vh]"
          >
            {approach.heading} <span className="text-accent">{approach.headingAccent}</span>
          </h2>

          <ol className="relative flex flex-col gap-10 md:max-w-[58vw] md:gap-[4.5vh]">
            {approach.principles.map((p, i) => {
              const start = 0.08 + (i * 0.8) / n
              const vars = {
                '--start': start,
                '--len': 0.8 / n,
                '--n': p.title.length,
              } as CSSProperties
              return (
                <li
                  key={p.title}
                  className="approach-item fade-up grid grid-cols-[auto_1fr] gap-x-5 md:gap-x-8"
                  style={{ ...vars, '--i': i } as CSSProperties}
                >
                  <span className="label pt-3 text-accent md:pt-5">0{i + 1}</span>
                  <div>
                    <h3
                      className="serif text-[clamp(2rem,0.8rem+3.85vw,4.8rem)] leading-[0.9]"
                      aria-label={p.title}
                    >
                      {[...p.title].map((ch, k) => (
                        <span
                          key={k}
                          aria-hidden
                          className="ltr"
                          style={{ '--k': k } as CSSProperties}
                        >
                          {ch}
                        </span>
                      ))}
                    </h3>
                    <p className="ltr-body mt-3 max-w-md text-ivory/65">{p.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Progress rail */}
        <div
          aria-hidden
          className="absolute bottom-10 left-[var(--gutter)] hidden h-px w-40 bg-ivory/15 md:block"
        >
          <div className="h-full origin-left bg-accent" style={{ scale: 'var(--p, 0) 1' }} />
        </div>
      </div>
    </section>
  )
}
