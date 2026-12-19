import { cn } from '@/lib/utils'
import { fibonacciLatLon, ORIGINS, project, PUNE, seeded } from './globe-math'

const R = 200
const C = 250
const LAT0 = 18
const LON0 = 62

/**
 * Static/CSS-animated SVG globe: the mobile and reduced-motion fallback and
 * the poster under the 3D scene. Server-rendered, ~10 KB, no JS.
 * Attack arcs travel toward the Pune node and stop at its shield ring.
 */
export function GlobeSvg({ className }: { className?: string }) {
  const rand = seeded(7)
  const dots = fibonacciLatLon(900)
    .map((p) => project(p.lat, p.lon, LAT0, LON0, R))
    .filter((p) => p.visible)
  const BANDS = 5
  const dotBands = Array.from({ length: BANDS }, (_, k) => {
    const depth = (k + 0.5) / BANDS
    const r = +(0.6 + depth * 0.9).toFixed(2)
    const d = dots
      .filter((p) => Math.min(BANDS - 1, Math.floor(p.depth * BANDS)) === k)
      .map(
        (p) =>
          `M${(C + p.x - r).toFixed(1)} ${(C + p.y).toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`,
      )
      .join('')
    return { key: k, d, fill: `rgba(245,245,247,${(0.1 + depth * 0.35).toFixed(2)})` }
  }).filter((b) => b.d)
  const pune = project(PUNE.lat, PUNE.lon, LAT0, LON0, R)
  const px = C + pune.x
  const py = C + pune.y
  const SHIELD_R = 26

  const arcs = ORIGINS.map((o, i) => {
    const p = project(o.lat, o.lon, LAT0, LON0, R)
    // Far-side origins start just over the limb
    const k = p.visible ? 1 : R / Math.max(1, Math.hypot(p.x, p.y))
    const sx = C + p.x * k
    const sy = C + p.y * k
    // End on the shield ring, not the node: the attack is blocked
    const dx = px - sx,
      dy = py - sy
    const len = Math.hypot(dx, dy)
    const ex = px - (dx / len) * SHIELD_R
    const ey = py - (dy / len) * SHIELD_R
    // Control point lifted away from the globe centre
    const mx = (sx + ex) / 2,
      my = (sy + ey) / 2
    const ox = mx - C,
      oy = my - C
    const ol = Math.hypot(ox, oy) || 1
    const lift = 60 + len * 0.25
    const cx = mx + (ox / ol) * lift
    const cy = my + (oy / ol) * lift
    return {
      d: `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
      sx,
      sy,
      ex,
      ey,
      delay: (i * 0.73 + rand() * 0.6).toFixed(2),
    }
  })

  return (
    <div
      className={cn('relative', className)}
      role="img"
      aria-label="Globe with attack paths from around the world blocked by a shield around India"
    >
      {/* Static base: painted once */}
      <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="g-sphere" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#1a0505" />
            <stop offset="70%" stopColor="#0b0b0d" />
            <stop offset="100%" stopColor="#050505" />
          </radialGradient>
          <radialGradient id="g-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(225,6,0,0.35)" />
            <stop offset="100%" stopColor="rgba(225,6,0,0)" />
          </radialGradient>
        </defs>

        <circle cx={C} cy={C} r={R + 40} fill="url(#g-glow)" />
        <circle cx={C} cy={C} r={R} fill="url(#g-sphere)" stroke="rgba(255,255,255,0.08)" />

        {/* graticule */}
        <g fill="none" stroke="rgba(255,255,255,0.05)">
          {[-60, -30, 0, 30, 60].map((lat) => {
            const pts = Array.from({ length: 73 }, (_, i) => project(lat, -180 + i * 5, LAT0, LON0, R))
            const d = pts
              .map(
                (p, i) =>
                  `${i && pts[i - 1]!.visible && p.visible ? 'L' : 'M'}${(C + p.x).toFixed(1)} ${(C + p.y).toFixed(1)}`,
              )
              .join('')
            return <path key={`lat${lat}`} d={d} />
          })}
          {Array.from({ length: 12 }, (_, i) => -180 + i * 30).map((lon) => {
            const pts = Array.from({ length: 37 }, (_, i) => project(-90 + i * 5, lon, LAT0, LON0, R))
            const d = pts
              .map(
                (p, i) =>
                  `${i && pts[i - 1]!.visible && p.visible ? 'L' : 'M'}${(C + p.x).toFixed(1)} ${(C + p.y).toFixed(1)}`,
              )
              .join('')
            return <path key={`lon${lon}`} d={d} />
          })}
        </g>

        {/* particle dots: one path per depth band (~5 nodes instead of ~450) keeps the DOM and HTML small */}
        <g>
          {dotBands.map((b) => (
            <path key={b.key} d={b.d} fill={b.fill} />
          ))}
        </g>
      </svg>

      {/* Animated overlay on its own compositor layer, so each frame repaints only these few paths, not the whole globe */}
      <svg
        viewBox="0 0 500 500"
        className="absolute inset-0 h-full w-full"
        style={{ willChange: 'transform' }}
        aria-hidden="true"
      >
        {/* attack arcs */}
        <g fill="none" strokeLinecap="round">
          {arcs.map((a, i) => (
            <g key={i}>
              <path d={a.d} stroke="rgba(255,46,46,0.12)" strokeWidth="1" />
              <path
                d={a.d}
                stroke="#ff2e2e"
                strokeWidth="1.6"
                pathLength={1}
                strokeDasharray="0.25 2"
                className="globe-arc"
                style={{ animationDelay: `${a.delay}s` }}
              />
              <circle
                cx={a.ex}
                cy={a.ey}
                r="3"
                fill="#ff2e2e"
                className="globe-hit"
                style={{ animationDelay: `${a.delay}s` }}
              />
              <circle cx={a.sx} cy={a.sy} r="1.8" fill="rgba(255,46,46,0.7)" />
            </g>
          ))}
        </g>

        {/* Pune node + shield */}
        <g transform={`translate(${px} ${py})`}>
          <circle r={SHIELD_R} fill="rgba(225,6,0,0.08)" stroke="rgba(255,46,46,0.55)" strokeWidth="1.2" />
          <circle r={SHIELD_R} fill="none" stroke="#ff2e2e" strokeWidth="1" className="globe-shield" />
          <circle r="5" fill="#ff2e2e" />
          <circle r="5" fill="none" stroke="#fff" strokeWidth="1.2" />
          <text
            x="12"
            y="-10"
            fill="#f5f5f7"
            fontSize="11"
            fontFamily="var(--font-jetbrains), monospace"
            letterSpacing="1"
          >
            INDIA
          </text>
        </g>

        <style>{`
        .globe-arc { stroke-dashoffset: 0.25; animation: globe-arc 4.4s cubic-bezier(.45,0,.2,1) infinite; }
        .globe-hit { opacity: 0; transform-box: fill-box; transform-origin: center; animation: globe-hit 4.4s ease-out infinite; }
        .globe-shield { transform-box: fill-box; transform-origin: center; animation: globe-shield 2.6s ease-out infinite; }
        @keyframes globe-arc { 0% { stroke-dashoffset: 0.25 } 60%, 100% { stroke-dashoffset: -1 } }
        @keyframes globe-hit { 0%, 44% { opacity: 0; transform: scale(.4) } 49% { opacity: 1; transform: scale(1.6) } 70%, 100% { opacity: 0; transform: scale(2.4) } }
        @keyframes globe-shield { 0% { opacity: .9; transform: scale(1) } 100% { opacity: 0; transform: scale(1.9) } }
        @media (prefers-reduced-motion: reduce) { .globe-arc { stroke-dashoffset: 0; stroke-dasharray: none; opacity: .5 } .globe-hit, .globe-shield { display: none } }
      `}</style>
      </svg>
    </div>
  )
}
