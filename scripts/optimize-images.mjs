/**
 * Builds responsive AVIF + WebP derivatives from assets/originals/* into public/images/
 * and writes src/data/imageManifest.json (available widths + intrinsic size per image).
 * Run: npm run images
 */
import sharp from 'sharp'
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'assets/originals'
const OUT = 'public/images'
const TARGETS = [640, 1024, 1600, 2200]

await mkdir(OUT, { recursive: true })
const manifest = {}

const ogOnly = process.env.OG_ONLY === '1'
for (const file of ogOnly ? [] : (await readdir(SRC)).sort()) {
  if (!/\.(jpe?g|png|webp|avif|tiff?)$/i.test(file)) continue
  const name = path.parse(file).name
  const input = sharp(path.join(SRC, file)).rotate()
  const { width, height } = await input.metadata()
  const widths = TARGETS.filter((w) => w < width * 0.95)
  widths.push(Math.min(width, TARGETS.at(-1)))
  const unique = [...new Set(widths)].sort((a, b) => a - b)
  for (const w of unique) {
    const img = input.clone().resize({ width: w, withoutEnlargement: true })
    await img.clone().avif({ quality: 52, effort: 5 }).toFile(`${OUT}/${name}-${w}.avif`)
    await img.clone().webp({ quality: 78, effort: 5 }).toFile(`${OUT}/${name}-${w}.webp`)
  }
  manifest[name] = { width, height, widths: unique }
  console.log(name, unique.join(', '))
}

if (!ogOnly)
  await writeFile('src/data/imageManifest.json', JSON.stringify(manifest, null, 2) + '\n')

// Social sharing image (1200×630): hero portrait on obsidian.
const portrait = await sharp(`${SRC}/hero-portrait.jpg`)
  .rotate()
  .resize({ width: 560, height: 630, fit: 'cover', position: 'top' })
  .toBuffer()
const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="630">
  <style>.d{font:700 76px 'Helvetica Neue',Arial,sans-serif;fill:#F2F0EA;letter-spacing:-3px}
  .l{font:500 20px Arial,sans-serif;fill:#E3262C;letter-spacing:4px}
  .s{font:italic 34px Georgia,serif;fill:#F2F0EA;opacity:.75}</style>
  <text x="64" y="110" class="l">ВЕДУЩИЙ МЕРОПРИЯТИЙ</text>
  <text x="60" y="380" class="d">ДАНИИЛ</text>
  <text x="60" y="456" class="d">ТАЗЕТДИНОВ</text>
  <text x="64" y="530" class="s">Праздники не обязаны</text>
  <text x="64" y="572" class="s">быть скучными.</text>
</svg>`)
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#101010' } })
  .composite([
    { input: portrait, left: 640, top: 0 },
    { input: label, left: 0, top: 0 },
  ])
  .jpeg({ quality: 84 })
  .toFile('public/og-image.jpg')
console.log('og-image.jpg')
