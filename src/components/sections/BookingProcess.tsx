import { process } from '../../data/siteContent'
import { useInView } from '../../hooks/useInView'
import { goToContact } from '../../lib/events'
import { Button } from '../ui/Button'
import { RevealText } from '../ui/RevealText'
import { SectionLabel } from '../ui/SectionLabel'

export function BookingProcess() {
  const { ref: viewRef, className: viewClass } = useInView<HTMLDivElement>()
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="light on-light relative z-[2] py-24 md:py-36"
    >
      <div ref={viewRef} className={`wrap ${viewClass}`}>
        <SectionLabel index="05" className="mb-8">
          {process.label}
        </SectionLabel>
        <RevealText
          id="process-title"
          lines={process.heading}
          className="display section-heading"
          lineClasses={['', 'md:pl-[24vw]']}
        />

        <ol className="relative mt-16 grid grid-cols-1 gap-12 md:mt-28 md:grid-cols-3 md:gap-8">
          <span
            aria-hidden
            className="absolute left-[11px] top-3 bottom-3 w-px origin-top scale-y-0 bg-obsidian/20 transition-transform duration-[1600ms] ease-[var(--ease-out-expo)] [.is-in_&]:scale-y-100 md:inset-x-0 md:bottom-auto md:left-0 md:top-[11px] md:h-px md:w-full md:origin-left md:scale-x-0 md:scale-y-100 md:[.is-in_&]:scale-x-100"
          />
          {process.steps.map((s, i) => (
            <li
              key={s.title}
              className="fade-up relative pl-12 md:pl-0"
              style={{ '--i': i + 2 } as React.CSSProperties}
            >
              <span
                aria-hidden
                className={`absolute left-0 top-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-obsidian ${i === 2 ? 'bg-accent' : 'bg-ivory'}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-obsidian" />
              </span>
              <p
                aria-hidden
                className="display text-[clamp(3.5rem,2.7rem+3.8vw,7rem)] leading-[0.8] text-obsidian/[0.12] md:mt-14"
              >
                0{i + 1}
              </p>
              <h3 className="display mt-4 text-[clamp(1.3rem,0.95rem+1vw,1.9rem)] tracking-[-0.03em] md:mt-6 leading-[0.95]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-xs text-obsidian/70">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="fade-up mt-16 md:mt-24" style={{ '--i': 6 } as React.CSSProperties}>
          <Button
            onClick={() => goToContact()}
            className="!bg-obsidian !text-ivory before:!bg-accent hover:!text-ivory"
          >
            {process.cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
