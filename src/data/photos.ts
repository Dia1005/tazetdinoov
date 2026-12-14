/**
 * Photography. Originals live in assets/originals; `npm run images` builds the
 * responsive AVIF/WebP files in /public/images and imageManifest.json.
 *
 * A slot points at one source image (`src`) and can crop it differently:
 * `ratio` sets the frame shape in layouts, `focus` keeps the face in frame.
 * Event captions are confirmed by the client.
 */
import manifest from './imageManifest.json'

export type Photo = {
  id: string
  /** Base name inside /public/images (key of imageManifest.json). Empty = placeholder frame. */
  src: string
  alt: string
  /** Intrinsic size of the source image. */
  width: number
  height: number
  /** Frame aspect ratio in layouts, e.g. "4 / 5". Defaults to the intrinsic ratio. */
  ratio?: string
  /** object-position to keep faces in frame */
  focus?: string
  /** Short confirmed context, shown in the portfolio and lightbox. */
  caption?: string
}

type ImageName = keyof typeof manifest

const photo = (
  id: string,
  src: ImageName,
  alt: string,
  extra: Partial<Pick<Photo, 'ratio' | 'focus' | 'caption'>> = {},
): Photo => ({ id, src, alt, width: manifest[src].width, height: manifest[src].height, ...extra })

export const imageWidths = (src: string): number[] =>
  (manifest as Record<string, { widths: number[] }>)[src]?.widths ?? []

export const photos = {
  hero: photo(
    'hero',
    'hero-portrait',
    'Daniil Tazetdinoov in a pinstripe suit and glasses, leaning against a wooden door',
    {
      focus: '42% 18%',
    },
  ),
  about: photo(
    'about',
    'portrait-brick',
    'Daniil smiling, holding a microphone, in a pinstripe suit with a chain brooch',
    {
      ratio: '4 / 5',
      focus: '50% 22%',
    },
  ),
  aboutDetail: photo(
    'about-detail',
    'corporate',
    'Daniil pouring a drink at a party, looking over tinted glasses',
    {
      ratio: '1 / 1',
      focus: '66% 20%',
    },
  ),
  formats: {
    weddings: photo(
      'format-weddings',
      'wedding-rain',
      'Daniil hosting an outdoor wedding ceremony in the rain',
      {
        focus: '50% 50%',
      },
    ),
    private: photo(
      'format-private',
      'birthday',
      'Daniil with a microphone at a birthday party, next to a guest in a superhero costume',
      {
        focus: '42% 40%',
      },
    ),
    corporate: photo(
      'format-corporate',
      'gazprombank-eef',
      'Daniil hosting at the Gazprombank stand at the Eastern Economic Forum',
      {
        focus: '36% 55%',
      },
    ),
    special: photo(
      'format-special',
      'hc-admiral',
      'Daniil with the HC Admiral mascot at a fan event',
      {
        focus: '55% 38%',
      },
    ),
  },
  approach: photo(
    'approach',
    'concert-orchestra',
    'Daniil hosting a concert on stage in front of an orchestra',
    {
      focus: '49% 35%',
    },
  ),
  portfolio: [
    photo(
      'hanukkah',
      'hanukkah',
      'Daniil in a hat and pinstripe suit hosting a Hanukkah celebration',
      {
        caption: 'Hanukkah celebration',
        focus: '55% 35%',
      },
    ),
    photo('gazprombank', 'gazprombank-eef', 'Daniil on stage at the Gazprombank stand', {
      caption: 'Gazprombank stand · Eastern Economic Forum',
    }),
    photo(
      'wedding',
      'wedding-rain',
      'Wedding ceremony in the rain with the couple under umbrellas',
      {
        caption: 'Wedding in the rain',
      },
    ),
    photo('concert', 'concert-orchestra', 'Daniil hosting a concert with an orchestra', {
      caption: 'Concert with orchestra · Natalia Kuchmey school',
    }),
    photo('admiral', 'hc-admiral', 'Daniil with the HC Admiral mascot', {
      caption: 'HC Admiral fan event',
    }),
    photo('birthday', 'birthday', 'Daniil hosting a birthday party', {
      caption: 'Birthday',
    }),
    photo('fitness', 'fitness-opening', 'Daniil presenting a prize at a fitness club opening', {
      caption: 'Fitness club grand opening',
    }),
    photo('corporate', 'corporate', 'Daniil pouring a drink for guests at a corporate party', {
      caption: 'Corporate party',
      ratio: '2 / 1',
      focus: '60% 30%',
    }),
  ],
}
