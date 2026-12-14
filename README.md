# Daniil Tazetdinoov — Event Host

Single-page brand and booking site. The design brief and project rules are in [PROJECT.md](./PROJECT.md).

The site is in Russian only. Stack: React 19, Vite, TypeScript, Tailwind CSS v4 and Lucide. The fonts (Unbounded, slanted for headings, Inter and Cormorant Garamond, all with Cyrillic) are self-hosted through Fontsource. Animations use CSS plus IntersectionObserver and a small scroll-progress hook, with no animation library.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview
npm run lint
```

## Where to edit

| What | File |
| --- | --- |
| Contacts: Instagram, WhatsApp, Telegram, email, phone, domain | `src/data/siteConfig.ts` |
| All texts, including UI microcopy and screen-reader labels | `src/data/siteContent.ts` |
| Photos | `src/data/photos.ts` + `public/images/` |
| Colours, fonts, buttons, fields | `src/styles/globals.css` |
| Motion | `src/styles/animations.css` |

The WhatsApp, Telegram and Instagram buttons stay hidden while their values are empty in `siteConfig.ts`.

### Photos

Originals live in `assets/originals/`. To add or replace a photo:

1. Put the original file in `assets/originals/` with a descriptive name, for example `wedding-garden.jpg`.
2. Run `npm run images`. It builds AVIF and WebP files at several widths in `public/images/`, updates `src/data/imageManifest.json` and regenerates the share image `public/og-image.jpg`.
3. Use the name in `src/data/photos.ts`, for example `photo('id', 'wedding-garden', 'Alt text in Russian', { focus: '50% 30%', caption: '…' })`. Use `focus` to keep the face in frame and `ratio` to crop the frame.

A slot with an empty `src` shows an art-directed empty frame instead of a photo.

## Contact

There is no booking form: by the owner's decision, visitors write to Daniil directly. The contact section links to WhatsApp, Telegram and Instagram, using the values in `src/data/siteConfig.ts`. Clicking a format card scrolls to the contacts and prefills the WhatsApp message with that format, for example "Здравствуйте, Даниил! Хочу обсудить свадьбу."

The site is fully static: no server, no environment variables, no personal data collected.

## Deploy

Any static host works (Vercel, Netlify, GitHub Pages, your own nginx): `npm run build` and publish `dist/`. After connecting a domain, set `siteConfig.siteUrl` and add `canonical`, `og:url` and an absolute `og:image` in `index.html`, plus a `sitemap.xml`.

## Easter eggs

1. On desktop, a red cursor shows labels over photos and cards.
2. The browser tab title changes when the visitor switches to another tab.
3. Microcopy: "Scroll — the plot thickens", "Back to the beginning. Again?" and a 404 page that says "Wrong room. The party is next door."

## Before launch

- [ ] All texts approved by Daniil (they are proposed copy from PROJECT.md)
- [ ] Event formats confirmed
- [ ] Domain, canonical URL, Open Graph image, sitemap
