import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Writes the element's scroll progress (0 → 1 while it passes through the viewport)
 * into the CSS variable `--p` on every animation frame. No React re-renders.
 * mode "pin": 0 when the top hits the top of the viewport, 1 when the bottom hits the bottom.
 * mode "through": 0 when the top enters the bottom of the viewport, 1 when the bottom leaves the top.
 * mode "exit": 0 while the top is at the top of the viewport, 1 when the element has fully scrolled out.
 */
export function useScrollProgress<T extends HTMLElement>(
  mode: 'pin' | 'through' | 'exit' = 'through',
) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.style.setProperty('--p', mode === 'through' ? '0.5' : '0')
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p =
        mode === 'pin'
          ? -r.top / Math.max(1, r.height - vh)
          : mode === 'exit'
            ? -r.top / Math.max(1, r.height)
            : (vh - r.top) / (r.height + vh)
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [mode])
  return ref
}
