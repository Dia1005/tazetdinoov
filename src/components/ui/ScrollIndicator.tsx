import { hero } from '../../data/siteContent'
export function ScrollIndicator({ href = '#about' }: { href?: string }) {
  return (
    <a href={href} className="group flex items-center gap-3 label text-ivory/70 hover:text-ivory">
      <span className="relative block h-12 w-px overflow-hidden bg-ivory/20">
        <span className="absolute inset-x-0 top-0 h-1/3 bg-accent motion-safe:animate-[scroll-dot_1.8s_var(--ease-in-out-quart)_infinite]" />
      </span>
      <span>{hero.scroll}</span>
    </a>
  )
}
