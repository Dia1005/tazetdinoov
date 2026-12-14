# Daniil Tazetdinoov — Event Host

Single-page brand and booking site. The design brief and project rules are in [PROJECT.md](./PROJECT.md).

The site is in Russian only. Stack: React 19, Vite, TypeScript, Tailwind CSS v4, Zod and Lucide. The fonts (Geologica, Inter and Cormorant Garamond, all with Cyrillic) are self-hosted through Fontsource. Animations use CSS plus IntersectionObserver and a small scroll-progress hook, with no animation library.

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

## Booking form

`POST /api/booking` is handled by `server/booking.ts`. The same handler runs in three places: as a Vercel function (`api/booking.ts`), on the Vite dev server and in `vite preview`.

- Validation uses the same Zod schema on the client and the server (`src/lib/bookingSchema.ts`).
- Spam protection: a honeypot field, a minimum time to fill the form and a per-IP rate limit (5 requests per 10 minutes, kept in memory and best-effort on serverless).
- Requests are delivered to Telegram, a JSON webhook, or both. See `.env.example`. Put the secrets in the hosting provider's environment variables, never in a `VITE_` variable.
- **If no delivery channel is configured, the form shows the error state.** It never shows a fake success.

## Deploy (Vercel)

1. Import the repository. Vercel detects Vite.
2. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`, or `BOOKING_WEBHOOK_URL`, under Project → Settings → Environment Variables.
3. After connecting a domain, set `siteConfig.siteUrl` and add `canonical`, `og:url` and `og:image` in `index.html`, plus a `sitemap.xml`.

## Easter eggs

1. On desktop, a lime cursor shows labels over photos and cards.
2. The browser tab title changes when the visitor switches to another tab.
3. Microcopy: "Scroll — the plot thickens", "Back to the beginning. Again?" and a 404 page that says "Wrong room. The party is next door."

## Before launch

- [ ] Real photos in every slot
- [ ] Real contacts in `siteConfig.ts`
- [ ] All texts approved by Daniil (they are proposed copy from PROJECT.md)
- [ ] Event formats confirmed
- [ ] Form delivery channel configured and tested on the live domain
- [ ] Privacy notice or consent checked against the law where Daniil works, plus a `/privacy` page if needed
- [ ] Domain, canonical URL, Open Graph image, sitemap
