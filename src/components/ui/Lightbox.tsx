import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { Photo as PhotoData } from '../../data/photos'
import { Photo } from './Photo'
import { ui } from '../../data/siteContent'

type Props = {
  items: PhotoData[]
  index: number | null
  onChange: (index: number | null) => void
}

export function Lightbox({ items, index, onChange }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const touchX = useRef<number | null>(null)
  const open = index !== null
  const count = items.length

  const go = useCallback(
    (dir: 1 | -1) => index !== null && onChange((index + dir + count) % count),
    [index, count, onChange],
  )
  const close = useCallback(() => onChange(null), [onChange])

  useEffect(() => {
    if (!open) return
    returnFocus.current = document.activeElement as HTMLElement
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      returnFocus.current?.focus()
    }
  }, [open, close, go])

  if (!open) return null
  const photo = items[index]

  // Rendered at the end of <body>: no section styling can clip or cover it.
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${ui.gallery.photo} ${index + 1} ${ui.gallery.of} ${count}`}
      className="fixed inset-0 z-[70] flex flex-col bg-obsidian/96 backdrop-blur-sm motion-safe:animate-[fadeIn_0.4s_ease]"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <p className="label text-ivory/60" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          {photo.caption && <span className="ml-4 text-ivory">{photo.caption}</span>}
        </p>
        <button
          ref={closeRef}
          onClick={close}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 transition hover:border-accent hover:text-accent"
          aria-label={ui.gallery.close}
        >
          <X size={18} />
        </button>
      </div>
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-24"
        onClick={close}
      >
        <div
          key={photo.id}
          className="relative flex h-full max-h-full w-full items-center justify-center motion-safe:animate-[lbIn_0.6s_var(--ease-out-expo)]"
        >
          <div
            className="relative"
            style={{
              aspectRatio: `${photo.width} / ${photo.height}`,
              width: `min(100vw - 2rem, (100dvh - 9rem) * ${photo.width / photo.height})`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Photo photo={photo} fill sizes="90vw" imgClassName="object-contain" />
          </div>
        </div>
        {count > 1 && (
          <>
            <button
              onClick={(e) => (e.stopPropagation(), go(-1))}
              className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-obsidian/60 transition hover:border-accent hover:text-accent md:flex md:left-8"
              aria-label={ui.gallery.prev}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={(e) => (e.stopPropagation(), go(1))}
              className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-obsidian/60 transition hover:border-accent hover:text-accent md:flex md:right-8"
              aria-label={ui.gallery.next}
            >
              <ArrowRight size={18} />
            </button>
          </>
        )}
      </div>
      <p className="label pb-5 text-center text-ivory/40 md:hidden">{ui.gallery.swipe}</p>
    </div>,
    document.body,
  )
}
