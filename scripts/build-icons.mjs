/**
 * Generates every brand asset from src/components/brand/geometry.json:
 *   public/brand/logo-{full,mark,white,mono}.svg
 *   src/app/icon.svg, src/app/favicon.ico, src/app/apple-icon.png
 *   public/icons/icon-{192,512}.png, icon-maskable-512.png
 * Run: npm run brand:icons
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import sharp from 'sharp'

const g = JSON.parse(readFileSync(new URL('../src/components/brand/geometry.json', import.meta.url)))
const out = (p) => new URL(`../${p}`, import.meta.url)
const RED = '#E10600', WHITE = '#F5F5F7', BLACK = '#050505'

const markInner = (fill, id) => `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><rect width="64" height="64" fill="#fff"/><path d="${g.mark.bars}" stroke="#000" stroke-width="${g.mark.cutWidth}"/><path d="${g.mark.slash}" stroke="#000" stroke-width="${g.mark.cutWidth}"/></mask></defs><path d="${g.mark.shield}" fill="${fill}" mask="url(#${id})"/>`

const wordInner = (color, accent) =>
  g.wordmark.letters
    .map((l) => `<g transform="translate(${l.x} 0)">${l.parts
      .map((p) => {
        const c = p.accent ? accent : color
        return p.mode === 'fill'
          ? `<path d="${p.d}" fill="${c}"/>`
          : `<path d="${p.d}" fill="none" stroke="${c}" stroke-width="${g.wordmark.stroke}"/>`
      })
      .join('')}</g>`)
    .join('')

const svg = (viewBox, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`

const full = (markFill, wordColor, accent, id) =>
  svg(g.full.viewBox, `${markInner(markFill, id)}<g transform="translate(${g.full.wordmarkX} ${g.full.wordmarkY}) scale(${g.full.wordmarkScale})">${wordInner(wordColor, accent)}</g>`, 'Zenforce')

mkdirSync(out('public/brand'), { recursive: true })
mkdirSync(out('public/icons'), { recursive: true })

const files = {
  'public/brand/logo-full.svg': full(RED, WHITE, RED, 'zf-a'),
  'public/brand/logo-white.svg': full(WHITE, WHITE, WHITE, 'zf-b'),
  'public/brand/logo-mono.svg': full(BLACK, BLACK, BLACK, 'zf-c'),
  'public/brand/logo-full-on-light.svg': full(RED, BLACK, RED, 'zf-d'),
  'public/brand/logo-mark.svg': svg(g.mark.viewBox, markInner(RED, 'zf-m'), 'Zenforce mark'),
  'public/brand/wordmark.svg': svg(g.wordmark.viewBox, wordInner(WHITE, RED), 'Zenforce'),
  'src/app/icon.svg': svg(g.mark.viewBox, markInner(RED, 'zf-i'), 'Zenforce'),
}
for (const [p, s] of Object.entries(files)) writeFileSync(out(p), s)

// Raster icons: mark on brand-black tile
const tile = (size, pad) => {
  const inner = size - pad * 2
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${BLACK}"/><g transform="translate(${pad} ${pad}) scale(${inner / 64})">${markInner(RED, 't')}</g></svg>`,
  )
}
const png = (buf, size) => sharp(buf, { density: 300 }).resize(size, size).png().toBuffer()

writeFileSync(out('src/app/apple-icon.png'), await png(tile(180, 22), 180))
writeFileSync(out('public/icons/icon-192.png'), await png(tile(192, 20), 192))
writeFileSync(out('public/icons/icon-512.png'), await png(tile(512, 52), 512))
writeFileSync(out('public/icons/icon-maskable-512.png'), await png(tile(512, 110), 512))

// favicon.ico: PNG-compressed entries 16/32/48 (transparent background)
const markOnly = Buffer.from(files['src/app/icon.svg'])
const sizes = [16, 32, 48]
const pngs = await Promise.all(sizes.map((s) => png(markOnly, s)))
const header = Buffer.alloc(6)
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4)
let offset = 6 + 16 * sizes.length
const dir = pngs.map((p, i) => {
  const e = Buffer.alloc(16)
  e.writeUInt8(sizes[i], 0); e.writeUInt8(sizes[i], 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3)
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(p.length, 8); e.writeUInt32LE(offset, 12)
  offset += p.length
  return e
})
writeFileSync(out('src/app/favicon.ico'), Buffer.concat([header, ...dir, ...pngs]))
console.log('Brand assets written:', Object.keys(files).length + 5)
