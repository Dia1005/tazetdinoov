import { about, ui } from '../../data/siteContent'
import { photos } from '../../data/photos'
import { useInView } from '../../hooks/useInView'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { Button } from '../ui/Button'
import { Photo } from '../ui/Photo'
import { RevealText } from '../ui/RevealText'
import { SectionLabel } from '../ui/SectionLabel'

export function About() {
  const { ref: viewRef, className: viewClass } = useInView<HTMLDivElement>()
  const scroll = useScrollProgress<HTMLDivElement>('through')

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="light on-light relative z-[2] overflow-hidden py-24 md:py-40"
    >
      <div ref={viewRef} className={`wrap ${viewClass}`}>
        <div className="flex items-start justify-between">
          <SectionLabel index="01">{about.label}</SectionLabel>
          <span
            aria-hidden
            className="display text-[clamp(3rem,10.8vw,10rem)] leading-[0.7] text-obsidian/[0.07]"
          >
            01
          </span>
        </div>

        <RevealText
          lines={about.heading}
          className="display section-heading -mt-6 md:-mt-20"
          lineClasses={['', 'md:pl-[16vw]']}
          id="about-title"
        />

        <div
          ref={scroll}
          className="mt-16 grid grid-cols-1 gap-12 md:mt-24 md:grid-cols-12 md:gap-8"
        >
          <div className="relative md:col-span-6 md:col-start-1">
            <div className="img-reveal" data-cursor={ui.cursor.about}>
              <Photo photo={photos.about} sizes="(min-width: 768px) 45vw, 100vw" />
            </div>
            <div
              className="absolute -bottom-10 right-[-6%] w-[42%] border-[6px] border-ivory md:-right-[18%] md:w-[44%]"
              style={{ translate: '0 calc((0.5 - var(--p, 0.5)) * 120px)' }}
            >
              <div className="img-reveal" style={{ '--d': '300ms' } as React.CSSProperties}>
                <Photo photo={photos.aboutDetail} sizes="20vw" />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-12 pt-6 md:col-span-4 md:col-start-9 md:pt-24">
            <div className="space-y-5 text-[1.0625rem] leading-relaxed text-obsidian/80">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`fade-up ${i === 2 ? 'text-obsidian' : ''}`}
                  style={{ '--i': i + 2 } as React.CSSProperties}
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="fade-up space-y-8" style={{ '--i': 6 } as React.CSSProperties}>
              <p className="serif border-t border-obsidian/15 pt-6 text-4xl italic leading-none md:text-5xl">
                {about.highlight.split('. ').map((s, i, a) => (
                  <span key={i} className="block">
                    {i === 1 && (
                      <span className="mr-2 inline-block h-[0.5em] w-[0.5em] rounded-full bg-accent align-middle ring-1 ring-obsidian" />
                    )}
                    {s}
                    {i < a.length - 1 ? '.' : ''}
                  </span>
                ))}
              </p>
              <Button href="#formats" variant="ghost">
                {about.cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
