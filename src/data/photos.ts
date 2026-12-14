/**
 * Photography slots. Real photos of Daniil go in /public/images and are referenced here.
 * While `src` is empty an art-directed placeholder frame is rendered instead —
 * no stock or AI-generated people are ever used in place of Daniil.
 *
 * Recommended: export each photo as AVIF + WebP at 800 / 1400 / 2000 px wide,
 * e.g. hero-800.avif, hero-800.webp … and set `src` to the base name ("hero").
 */
export type Photo = {
  id: string
  /** Base name inside /public/images, without size suffix and extension. */
  src: string
  alt: string
  width: number
  height: number
  /** object-position to keep faces in frame */
  focus?: string
}

const slot = (id: string, alt: string, width: number, height: number): Photo => ({
  id,
  src: '',
  alt,
  width,
  height,
})

export const photos = {
  hero: slot('hero', 'Portrait of Daniil Tazetdinoov', 1200, 1600),
  about: slot('about', 'Daniil Tazetdinoov', 1200, 1500),
  aboutDetail: slot('about-detail', 'Daniil Tazetdinoov, detail', 900, 900),
  formats: {
    weddings: slot('format-weddings', 'Wedding celebration', 1200, 1500),
    private: slot('format-private', 'Private celebration', 1200, 1500),
    corporate: slot('format-corporate', 'Corporate event', 1200, 1500),
    special: slot('format-special', 'Special event', 1200, 1500),
  },
  approach: slot('approach', 'Daniil Tazetdinoov on stage', 1200, 1600),
  portfolio: [
    slot('portfolio-01', 'Event moment', 1600, 1067),
    slot('portfolio-02', 'Event moment', 1200, 1600),
    slot('portfolio-03', 'Event moment', 1200, 1500),
    slot('portfolio-04', 'Event moment', 1600, 1067),
    slot('portfolio-05', 'Event moment', 1200, 1200),
    slot('portfolio-06', 'Event moment', 1200, 1600),
    slot('portfolio-07', 'Event moment', 2000, 1125),
  ],
} satisfies Record<string, unknown>
