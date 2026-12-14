import { useEffect, useState } from 'react'
import { hero, ui } from '../../data/siteContent'
import { photos } from '../../data/photos'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { goToContact } from '../../lib/events'
import { Button } from '../ui/Button'
import { Photo } from '../ui/Photo'
import { ScrollIndicator } from '../ui/ScrollIndicator'

export function Hero() {
  const ref = useScrollProgress<HTMLElement>('exit')
  const [lit, setLit] = useState(false)
  useEffect(() => {
    const t = requestAnimationFrame(() => {
      document.documentElement.classList.add('hero-lit')
      setLit(true)
    })
    return () => cancelAnimationFrame(t)
  }, [])

  return (
    <section
      id="top"
      ref={ref}
      aria-label={ui.heroRegion}
      className={`relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header-h)] ${lit ? 'is-in' : ''}`}
    >
      {/* Portrait + halo: drift apart on scroll, like the reference */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[82svh] w-full md:left-auto md:right-[6vw] md:top-[12vh] md:h-[80vh] md:w-[min(40vw,620px)]"
        style={{ transform: 'translate3d(0, calc(var(--p, 0) * 18vh), 0)' }}
      >
        <div
          aria-hidden
          className="halo hidden md:block left-[-14%] top-[4%] w-[78%] opacity-0 transition-[opacity,scale] delay-[600ms] duration-[1600ms] ease-[var(--ease-out-expo)] [scale:0.7] [.is-in_&]:opacity-100 [.is-in_&]:[scale:1]"
          style={{
            translate: 'calc(var(--p, 0) * -40%) calc(var(--p, 0) * -20%)',
            rotate: 'calc(var(--p, 0) * -40deg)',
          }}
        />
        <div
          className="img-reveal absolute inset-0"
          style={{ '--d': '150ms' } as React.CSSProperties}
        >
          <div
            className="pointer-events-auto absolute inset-0 origin-bottom"
            data-cursor={ui.cursor.hero}
            style={{ scale: 'calc(1 + var(--p, 0) * 0.12)' }}
          >
            <Photo
              photo={photos.hero}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              imgClassName="origin-[45%_22%] scale-[1.14] md:scale-100"
            />
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-obsidian/80 to-transparent md:hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent md:via-obsidian/0" />
            <div className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-obsidian/90 to-transparent md:block" />
          </div>
        </div>
      </div>

      {/* Editorial labels */}
      <div
        className="wrap fade-up mt-6 hidden justify-between md:flex"
        style={{ '--d': '1100ms' } as React.CSSProperties}
      >
        <p className="label text-ivory/55">{hero.labels[0]}</p>
        <p className="label flex items-center gap-2 text-ivory/55">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-[blink_1.4s_steps(1)_infinite]" />
          {hero.labels[1]}
        </p>
      </div>

      <div className="wrap relative flex flex-1 flex-col justify-end pb-8 pt-[50svh] md:pb-10 md:pt-0">
        <h1 className="display normal-case mix-blend-difference text-[clamp(1.85rem,9.4vw,8.5rem)] text-ivory">
          <span className="sr-only">{`${hero.first} ${hero.last}`}</span>
          <span aria-hidden className="block" style={{ translate: 'calc(var(--p, 0) * -12vw) 0' }}>
            <Letters text={hero.first} delay={350} />
          </span>
          <span
            aria-hidden
            className="block md:-mt-[0.02em]"
            style={{ translate: 'calc(var(--p, 0) * 8vw) 0' }}
          >
            <Letters text={hero.last} delay={550} />
          </span>
        </h1>

        <div className="mt-8 grid grid-cols-1 items-end gap-8 md:mt-10 md:grid-cols-12">
          <p
            className="serif fade-up text-balance text-[clamp(1.75rem,1rem+2.4vw,3rem)] italic leading-[1.02] md:col-span-5"
            style={{ '--d': '900ms' } as React.CSSProperties}
          >
            {hero.statement}
          </p>
          <div
            className="fade-up flex flex-col gap-6 md:col-span-6 md:col-start-7"
            style={{ '--d': '1050ms' } as React.CSSProperties}
          >
            <p className="max-w-md text-ivory/70">{hero.description}</p>
            <div className="on-dark flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => goToContact()}>{hero.primaryCta}</Button>
              <Button href="#about" variant="ghost" arrow={false}>
                {hero.secondaryCta}
              </Button>
            </div>
          </div>
        </div>

        <div
          className="fade-up mt-10 hidden md:block"
          style={{ '--d': '1400ms' } as React.CSSProperties}
        >
          <ScrollIndicator />
        </div>
      </div>
    </section>
  )
}

/** One line of the name; each letter jumps up on its own beat. */
function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="char-line" style={{ '--d': `${delay}ms` } as React.CSSProperties}>
      {[...text].map((ch, i) => (
        <span key={i} className="char" style={{ '--c': i } as React.CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  )
}
