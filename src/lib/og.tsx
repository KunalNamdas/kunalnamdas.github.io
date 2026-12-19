import { ImageResponse } from 'next/og'
import geometry from '@/components/brand/geometry.json'

export const ogSize = { width: 1200, height: 630 }

const m = geometry.mark
const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><mask id="k" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><rect width="64" height="64" fill="#fff"/><path d="${m.bars}" stroke="#000" stroke-width="${m.cutWidth}"/><path d="${m.slash}" stroke="#000" stroke-width="${m.cutWidth}"/></mask></defs><path d="${m.shield}" fill="#E10600" mask="url(#k)"/></svg>`
const markSrc = `data:image/svg+xml;base64,${Buffer.from(markSvg).toString('base64')}`

/** Branded red/black OG card. Used by every route's opengraph-image. */
export function renderOg({ title, category = 'Offensive security · Practical compliance' }: { title: string; category?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#050505',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(225,6,0,0.45), transparent 45%), radial-gradient(circle at 10% 110%, rgba(139,0,0,0.5), transparent 40%)',
          color: '#F5F5F7',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={72} height={72} alt="" />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 8 }}>KUNAL NAMDAS</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 24, color: '#FF2E2E', letterSpacing: 4, textTransform: 'uppercase' }}>
            {category}
          </div>
          <div style={{ display: 'flex', fontSize: title.length > 60 ? 56 : 68, fontWeight: 700, lineHeight: 1.08, maxWidth: 1000 }}>
            {title}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 22, color: '#A1A1AA' }}>
          <div style={{ display: 'flex' }}>kunalnamdas.github.io</div>
          <div style={{ display: 'flex', height: 4, width: 220, background: 'linear-gradient(90deg, #8B0000, #E10600, #FF2E2E)' }} />
        </div>
      </div>
    ),
    ogSize,
  )
}

/** Category icons for blog covers, drawn on the same 24px grid as the site icon set. */
const coverIcons: Record<string, string> = {
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5"/>',
  brain:
    '<path d="M9 4.5a3 3 0 0 0-3 3v.2A3 3 0 0 0 4 10.5a3 3 0 0 0 1 2.2 3 3 0 0 0 1.5 5.1A3 3 0 0 0 12 18V6a2.5 2.5 0 0 0-3-1.5Z"/><path d="M15 4.5a3 3 0 0 1 3 3v.2a3 3 0 0 1 2 2.8 3 3 0 0 1-1 2.2 3 3 0 0 1-1.5 5.1A3 3 0 0 1 12 18"/><path d="M12 10h2.5M12 14h3.5"/>',
  scale: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="m6.5 7-3 6.5a3 3 0 0 0 6 0L6.5 7ZM17.5 7l-3 6.5a3 3 0 0 0 6 0l-3-6.5Z"/>',
  cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.5-8.97A6 6 0 0 1 18 9a4.75 4.75 0 0 1-.5 9.5H7Z"/><path d="M12 12v4M10.5 13.5h3"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
}

function iconSrc(name: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${coverIcons[name] ?? coverIcons.target}</svg>`
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

/**
 * Blog cover (spec §10): category icon + title + gradient, unique per post.
 * The gradient position is derived from the title so covers in one category still differ.
 */
export function renderCover({ title, category, icon, accent, meta }: { title: string; category: string; icon: string; accent: string; meta: string }) {
  let h = 0
  for (const ch of title) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  const x = 55 + (h % 40)
  const y = 10 + ((h >> 8) % 50)
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 72px',
          background: '#050505',
          backgroundImage: `radial-gradient(circle at ${x}% ${y}%, ${accent}99, transparent 48%), radial-gradient(circle at 0% 100%, rgba(139,0,0,0.45), transparent 42%)`,
          color: '#F5F5F7',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markSrc} width={52} height={52} alt="" />
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 6 }}>KUNAL NAMDAS</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 120, height: 120, borderRadius: 28, border: '2px solid rgba(255,255,255,0.18)', background: 'rgba(5,5,5,0.55)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iconSrc(icon, '#FF2E2E')} width={68} height={68} alt="" />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'flex', fontSize: 22, color: '#FF2E2E', letterSpacing: 4, textTransform: 'uppercase' }}>{`Blog · ${category}`}</div>
          <div style={{ display: 'flex', fontSize: title.length > 70 ? 50 : title.length > 50 ? 58 : 66, fontWeight: 700, lineHeight: 1.08, maxWidth: 1040 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 22, color: '#A1A1AA' }}>
          <div style={{ display: 'flex' }}>{meta}</div>
          <div style={{ display: 'flex', height: 4, width: 220, background: `linear-gradient(90deg, #8B0000, ${accent}, #FF2E2E)` }} />
        </div>
      </div>
    ),
    ogSize,
  )
}
