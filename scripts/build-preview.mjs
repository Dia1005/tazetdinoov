/**
 * Builds a private preview copy into dist-preview/ (for a claude.ai artifact link):
 * WebP only (no AVIF), no AVIF preload, plus the page description tag the host asks for.
 * Run: npm run build:preview
 */
import { execSync } from 'node:child_process'
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'

const OUT = 'dist-preview'
execSync(`npx vite build --outDir ${OUT} --emptyOutDir`, {
  stdio: 'inherit',
  env: { ...process.env, VITE_NO_AVIF: '1' },
})

for (const f of await readdir(`${OUT}/images`)) {
  if (f.endsWith('.avif')) await rm(`${OUT}/images/${f}`)
}

let html = await readFile(`${OUT}/index.html`, 'utf8')
html = html.replace(/\s*<link\s+rel="preload"[^>]*hero-portrait[^>]*>/s, '')
html = html.replace(
  '</title>',
  `</title>
    <meta name="claude:search" content="Одностраничный сайт ведущего мероприятий: тёмная редакционная вёрстка с крупной типографикой, светящимся кольцом и лаймовыми акцентами. Разделы: обо мне, форматы событий, подход, портфолио с галереей, как это работает и контакты в WhatsApp, Telegram и Instagram. Лендинг, сайт-визитка, портфолио ведущего." />`,
)
await writeFile(`${OUT}/index.html`, html)
console.log('Preview ready in', OUT)
