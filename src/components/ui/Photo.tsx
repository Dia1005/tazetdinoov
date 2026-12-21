import type { CSSProperties } from 'react'
import { ui } from '../../data/siteContent'
import { imageWidths, type Photo as PhotoData } from '../../data/photos'

type Props = {
  photo: PhotoData
  sizes?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  /** Fill the parent box instead of keeping intrinsic ratio. */
  fill?: boolean
  style?: CSSProperties
}

const base = import.meta.env.BASE_URL
/** Set VITE_NO_AVIF=1 for builds whose host cannot serve AVIF (e.g. the preview link). */
const withAvif = import.meta.env.VITE_NO_AVIF !== '1'

/**
 * Renders a responsive AVIF/WebP picture, or — while no photo is supplied —
 * an art-directed empty frame. Never stretches: always object-fit: cover.
 */
export function Photo({
  photo,
  sizes = '100vw',
  className = '',
  imgClassName = '',
  priority,
  fill,
  style,
}: Props) {
  const box = fill ? 'absolute inset-0 h-full w-full' : 'relative w-full'
  // The <img> is pinned to its frame with inline styles, so no browser can fall
  // back to the file's intrinsic size and spill the photo past the frame.
  const pin: CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    maxWidth: 'none',
    objectPosition: photo.focus ?? '50% 30%',
  }
  // Frame proportions via padding (works in every Safari, unlike aspect-ratio
  // on items whose size also depends on the image file).
  const [rw, rh] = (photo.ratio ?? `${photo.width} / ${photo.height}`).split('/').map(Number)
  const ratio: CSSProperties | undefined = fill
    ? undefined
    : { height: 0, paddingBottom: `${(rh / rw) * 100}%` }

  if (!photo.src) {
    return (
      <div
        className={`${box} overflow-hidden bg-graphite ${className}`}
        style={{ ...ratio, ...style }}
        role="img"
        aria-label={`${photo.alt} (${ui.photoSoon})`}
      >
        <PlaceholderArt id={photo.id} />
      </div>
    )
  }

  const widths = imageWidths(photo.src)
  const fallback = widths.find((w) => w >= 1024) ?? widths.at(-1)
  const set = (ext: string) =>
    widths.map((w) => `${base}images/${photo.src}-${w}.${ext} ${w}w`).join(', ')
  return (
    <picture
      className={`${box} block overflow-hidden bg-[rgb(128_128_128/0.14)] ${className}`}
      style={{
        ...(fill ? { position: 'absolute', inset: 0 } : { position: 'relative' }),
        ...ratio,
        ...style,
      }}
    >
      {withAvif && <source type="image/avif" srcSet={set('avif')} sizes={sizes} />}
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`${base}images/${photo.src}-${fallback}.webp`}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
        style={pin}
      />
    </picture>
  )
}

function PlaceholderArt({ id }: { id: string }) {
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_20%,#3a3a3a_0%,#1a1a1a_55%,#121212_100%)]" />
      <div className="absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(0deg,#fff_0_1px,transparent_1px_4px)]" />
      <div className="absolute left-1/2 top-[44%] aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ivory/15" />
      <div className="absolute left-1/2 top-[44%] h-px w-[70%] -translate-x-1/2 bg-ivory/10" />
      <div className="absolute left-1/2 top-[44%] h-[46%] w-px -translate-x-1/2 -translate-y-1/2 bg-ivory/10" />
      {[
        'left-3 top-3 border-l border-t',
        'right-3 top-3 border-r border-t',
        'left-3 bottom-3 border-l border-b',
        'right-3 bottom-3 border-r border-b',
      ].map((c) => (
        <span key={c} className={`absolute h-3 w-3 border-ivory/40 ${c}`} />
      ))}
      <p className="label absolute bottom-5 left-5 right-5 flex justify-between gap-2 text-[10px] text-ivory/45">
        <span>{id.replace(/-/g, ' ')}</span>
        <span>
          rec
          <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle motion-safe:animate-[blink_1.4s_steps(1)_infinite]" />
        </span>
      </p>
    </div>
  )
}
