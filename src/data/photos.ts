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
    'Даниил Тазетдинов в костюме в полоску и очках у деревянной двери',
    {
      focus: '42% 18%',
    },
  ),
  about: photo(
    'about',
    'portrait-brick',
    'Даниил улыбается, в руке микрофон, костюм в полоску с брошью-цепочкой',
    {
      ratio: '4 / 5',
      focus: '50% 22%',
    },
  ),
  aboutDetail: photo(
    'about-detail',
    'corporate',
    'Даниил наливает напиток гостям и смотрит поверх цветных очков',
    {
      ratio: '1 / 1',
      focus: '66% 20%',
    },
  ),
  formats: {
    weddings: photo(
      'format-weddings',
      'wedding-rain',
      'Даниил ведёт выездную свадебную церемонию под дождём',
      {
        focus: '50% 50%',
      },
    ),
    private: photo(
      'format-private',
      'birthday',
      'Даниил с микрофоном на дне рождения рядом с гостем в костюме супергероя',
      {
        focus: '42% 40%',
      },
    ),
    corporate: photo(
      'format-corporate',
      'gazprombank-eef',
      'Даниил ведёт программу на стенде Газпромбанка на ВЭФ',
      {
        focus: '36% 55%',
      },
    ),
    special: photo(
      'format-special',
      'hc-admiral',
      'Даниил с талисманом ХК «Адмирал» на мероприятии для болельщиков',
      {
        focus: '55% 38%',
      },
    ),
  },
  approach: photo(
    'approach',
    'concert-orchestra',
    'Даниил ведёт концерт на сцене перед оркестром',
    {
      focus: '49% 35%',
    },
  ),
  portfolio: [
    photo('hanukkah', 'hanukkah', 'Даниил в шляпе и костюме в полоску ведёт праздник Ханука', {
      caption: 'Ханука',
      focus: '55% 35%',
    }),
    photo('gazprombank', 'gazprombank-eef', 'Даниил на сцене стенда Газпромбанка', {
      caption: 'ВЭФ · стенд Газпромбанка',
    }),
    photo(
      'wedding',
      'wedding-rain',
      'Свадебная церемония под дождём, пара под прозрачными зонтами',
      {
        caption: 'Свадьба под дождём',
      },
    ),
    photo('concert', 'concert-orchestra', 'Даниил ведёт концерт с оркестром', {
      caption: 'Концерт школы Наталии Кучмей с оркестром',
      focus: '47% 40%',
    }),
    photo('admiral', 'hc-admiral', 'Даниил с талисманом ХК «Адмирал»', {
      caption: 'Мероприятие для болельщиков ХК «Адмирал»',
    }),
    photo('birthday', 'birthday', 'Даниил ведёт день рождения', {
      caption: 'День рождения',
    }),
    photo('fitness', 'fitness-opening', 'Даниил вручает приз на открытии фитнес-клуба', {
      caption: 'Гранд-открытие фитнес-клуба',
    }),
    photo('corporate', 'corporate', 'Даниил наливает напиток гостям на корпоративе', {
      caption: 'Корпоратив',
      ratio: '2 / 1',
      focus: '60% 30%',
    }),
  ],
}
