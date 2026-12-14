import { useEffect, useRef, useState } from 'react'
import { canHover, prefersReducedMotion } from '../../lib/motion'

/**
 * Desktop-only cursor companion. Elements with `data-cursor="..."` make it grow
 * and show a tiny label (easter egg #1). The native cursor stays visible.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled] = useState(() => canHover() && !prefersReducedMotion())
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!enabled) return
    const el = ref.current!
    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      raf = 0
    const loop = () => {
      cx += (x - cx) * 0.18
      cy += (y - cy) * 0.18
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setLabel(t?.dataset.cursor ?? '')
    }
    const leave = () => {
      x = y = -100
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[80]">
      <div
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-[width,height,background-color] duration-500 ease-[var(--ease-out-expo)] ${
          label ? 'h-24 w-24 bg-accent' : 'h-2 w-2 bg-accent'
        }`}
      >
        <span
          className={`label px-2 text-center text-[9px] text-ivory transition-opacity duration-300 ${label ? 'opacity-100' : 'opacity-0'}`}
        >
          {label}
        </span>
      </div>
    </div>
  )
}
