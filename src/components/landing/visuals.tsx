import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

/**
 * Data-driven hero visuals for compliance, industry and location pages.
 * Each renders from the page's own data, so every page gets a distinct
 * illustration without stock imagery. Marked "Illustrative" where relevant.
 */

export function Frame({
  label,
  children,
  className,
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'border-line bg-bg-1/70 relative mx-auto max-w-md overflow-hidden rounded-3xl border backdrop-blur-sm',
        className,
      )}
    >
      <div className="border-line flex items-center gap-2 border-b px-5 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
          <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
          <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
        </span>
        <span className="text-text-2 truncate font-mono text-[0.7rem]">{label}</span>
      </div>
      <div className="p-5 md:p-6">{children}</div>
    </div>
  )
}

/** Compliance: readiness card for the framework with its key controls. */
export function ComplianceVisual({
  name,
  controls,
  issuer,
}: {
  name: string
  controls: string[]
  issuer: string
}) {
  const done = Math.max(1, Math.floor(controls.length * 0.6))
  const pct = Math.round((done / controls.length) * 100)
  const C = 2 * Math.PI * 34
  return (
    <figure aria-label={`${name} readiness illustration: control checklist with evidence status`}>
      <Frame label={`${name.toLowerCase().replace(/\s+/g, '-')} · readiness`}>
        <div className="flex items-center gap-5">
          <svg viewBox="0 0 80 80" className="h-20 w-20 shrink-0 -rotate-90" aria-hidden>
            <circle cx="40" cy="40" r="34" fill="none" stroke="var(--line)" strokeWidth="7" />
            <circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="var(--red-500)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={`${(pct / 100) * C} ${C}`}
            />
          </svg>
          <div className="min-w-0">
            <p className="font-display text-text-0 text-2xl font-semibold">{name}</p>
            <p className="text-text-2 mt-1 font-mono text-[0.68rem] tracking-wide uppercase">
              Evidence collected · {pct}%
            </p>
          </div>
        </div>
        <ul className="mt-6 space-y-2">
          {controls.map((c, i) => (
            <li
              key={c}
              className="border-line bg-bg-0 flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm"
            >
              <span
                className={cn(
                  'grid h-5 w-5 shrink-0 place-items-center rounded-full border',
                  i < done
                    ? 'border-success/60 bg-success/15 text-success'
                    : 'border-red-500/50 text-red-400',
                )}
              >
                {i < done ? (
                  <Icon name="check" className="h-3 w-3" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                )}
              </span>
              <span className="text-text-1 min-w-0 flex-1 truncate">{c}</span>
              <span
                className={cn(
                  'font-mono text-[0.62rem] uppercase',
                  i < done ? 'text-success' : 'text-red-400',
                )}
              >
                {i < done ? 'Evidenced' : 'Gap'}
              </span>
            </li>
          ))}
        </ul>
        <p className="border-line text-text-2 mt-5 border-t pt-4 font-mono text-[0.65rem] leading-relaxed">
          Issued / enforced by: {issuer}
        </p>
      </Frame>
      <figcaption className="sr-only">Illustrative readiness tracker. Not real client data.</figcaption>
    </figure>
  )
}

/** Industry: the sector's headline attack chain plus applicable regulations. */
export function IndustryVisual({
  name,
  steps,
  impact,
  regs,
}: {
  name: string
  steps: string[]
  impact: string
  regs: string[]
}) {
  return (
    <figure aria-label={`${name} attack path illustration`}>
      <Frame label={`${name.toLowerCase().replace(/\s+/g, '-')} · attack-path`}>
        <ol className="relative space-y-2.5">
          {steps.slice(0, 4).map((s, i) => (
            <li
              key={s}
              className="border-line bg-bg-0 text-text-1 relative flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm"
            >
              <span className="font-mono text-[0.68rem] text-red-400">{String(i + 1).padStart(2, '0')}</span>
              <span className="min-w-0 truncate">{s}</span>
            </li>
          ))}
          <li className="text-text-0 flex items-center gap-3 rounded-lg border border-red-500/50 bg-red-500/10 px-3.5 py-2.5 text-sm font-medium">
            <Icon name="target" className="h-4 w-4 shrink-0 text-red-400" />
            <span className="min-w-0 truncate">{impact}</span>
          </li>
        </ol>
        <div className="border-line mt-5 flex flex-wrap gap-1.5 border-t pt-4">
          {regs.slice(0, 5).map((r) => (
            <span
              key={r}
              className="border-line text-text-2 rounded-full border px-2.5 py-1 font-mono text-[0.62rem]"
            >
              {r}
            </span>
          ))}
        </div>
      </Frame>
    </figure>
  )
}

const IST = 330 // minutes from UTC

function fmt(min: number) {
  const m = ((min % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}

/** Location: working-hours overlap between IST and the client's time zone. */
export function TimezoneVisual({
  place,
  zone,
  offset,
  regs,
}: {
  place: string
  zone: string
  offset: number
  regs: string[]
}) {
  // Both days 09:00–18:00 local; express everything in IST minutes of the day.
  const istStart = 9 * 60
  const istEnd = 18 * 60
  const clientStart = 9 * 60 + (IST - offset)
  const clientEnd = 18 * 60 + (IST - offset)
  const lo = Math.max(istStart, clientStart)
  const hi = Math.min(istEnd, clientEnd)
  const overlap = Math.max(0, hi - lo)
  const span = { from: Math.min(istStart, clientStart) - 60, to: Math.max(istEnd, clientEnd) + 60 }
  const pos = (m: number) => `${((m - span.from) / (span.to - span.from)) * 100}%`
  const width = (a: number, b: number) => `${((b - a) / (span.to - span.from)) * 100}%`
  const rows = [
    { label: 'Pune (IST)', a: istStart, b: istEnd, cls: 'border-red-500/50 bg-red-500/15' },
    { label: `${place} (${zone})`, a: clientStart, b: clientEnd, cls: 'border-line-strong bg-white/[0.06]' },
  ]
  return (
    <figure aria-label={`Working-hours overlap between Pune and ${place}`}>
      <Frame label={`delivery · ${place.toLowerCase()}`}>
        <p className="font-display text-text-0 text-2xl font-semibold">
          {overlap > 0 ? `${Math.round((overlap / 60) * 10) / 10} h` : 'Follow-the-sun'}
        </p>
        <p className="text-text-2 mt-1 font-mono text-[0.68rem] tracking-wide uppercase">
          {overlap > 0 ? 'Shared business hours per day' : 'Async handover with scheduled calls'}
        </p>
        <div className="mt-6 space-y-3">
          {rows.map((r) => (
            <div key={r.label}>
              <p className="text-text-2 mb-1.5 text-xs">{r.label}</p>
              <div className="bg-bg-0 relative h-7 rounded-md">
                <div
                  className={cn('absolute inset-y-0 rounded-md border', r.cls)}
                  style={{ left: pos(r.a), width: width(r.a, r.b) }}
                />
              </div>
            </div>
          ))}
          {overlap > 0 && (
            <div className="relative h-1.5">
              <div
                className="bg-success absolute inset-y-0 rounded-full"
                style={{ left: pos(lo), width: width(lo, hi) }}
              />
            </div>
          )}
          <p className="text-text-2 font-mono text-[0.65rem]">
            {overlap > 0
              ? `Overlap ${fmt(lo)}–${fmt(hi)} IST · 09:00–18:00 local both sides`
              : `Pune day 09:00–18:00 IST = ${fmt(istStart - IST + offset)}–${fmt(istEnd - IST + offset)} ${zone}`}
          </p>
        </div>
        <div className="border-line mt-5 flex flex-wrap gap-1.5 border-t pt-4">
          {regs.slice(0, 5).map((r) => (
            <span
              key={r}
              className="border-line text-text-2 rounded-full border px-2.5 py-1 font-mono text-[0.62rem]"
            >
              {r}
            </span>
          ))}
        </div>
      </Frame>
    </figure>
  )
}

/** Pune: stylised, not-to-scale map of the city's business districts. */
const puneAreas: { name: string; x: number; y: number; tag: 'IT' | 'Industry' | 'BFSI' | 'Mixed' }[] = [
  { name: 'Chakan', x: 250, y: 30, tag: 'Industry' },
  { name: 'Pimpri-Chinchwad', x: 140, y: 78, tag: 'Industry' },
  { name: 'Hinjewadi', x: 52, y: 138, tag: 'IT' },
  { name: 'Wakad', x: 118, y: 128, tag: 'IT' },
  { name: 'Baner', x: 152, y: 168, tag: 'IT' },
  { name: 'Shivajinagar', x: 214, y: 192, tag: 'BFSI' },
  { name: 'Viman Nagar', x: 300, y: 160, tag: 'Mixed' },
  { name: 'Kharadi', x: 352, y: 186, tag: 'IT' },
  { name: 'Magarpatta', x: 316, y: 246, tag: 'IT' },
]

export function PuneMapVisual() {
  const color = {
    IT: 'var(--red-400)',
    Industry: 'var(--text-1)',
    BFSI: 'var(--success)',
    Mixed: 'var(--text-2)',
  }
  return (
    <figure aria-label="Stylised map of Pune business districts we serve, from Hinjewadi and Pimpri-Chinchwad to Kharadi and Magarpatta">
      <Frame label="pune · areas served">
        <svg
          viewBox="0 0 400 290"
          className="h-auto w-full"
          role="img"
          aria-label="Pune areas served: Hinjewadi, Wakad, Baner, Pimpri-Chinchwad, Chakan, Shivajinagar, Viman Nagar, Kharadi and Magarpatta"
        >
          <path
            d="M20 250 C 90 210 150 230 214 200 S 330 190 390 120"
            fill="none"
            stroke="var(--line-strong)"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M60 140 L 214 192 L 352 186 M140 78 L 214 192 L 316 246 M250 30 L 140 78"
            fill="none"
            stroke="var(--line)"
            strokeWidth="1.5"
            strokeDasharray="3 5"
          />
          <circle cx="214" cy="192" r="40" fill="none" stroke="var(--line)" strokeDasharray="2 6" />
          {puneAreas.map((a) => (
            <g key={a.name}>
              <circle cx={a.x} cy={a.y} r="5" fill={color[a.tag]} />
              <circle cx={a.x} cy={a.y} r="10" fill="none" stroke={color[a.tag]} strokeOpacity="0.4" />
              <text
                x={a.x}
                y={a.y - 15}
                textAnchor="middle"
                fill="var(--text-1)"
                style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10 }}
              >
                {a.name}
              </text>
            </g>
          ))}
          <text
            x="380"
            y="284"
            textAnchor="end"
            fill="var(--text-2)"
            style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9 }}
          >
            NOT TO SCALE
          </text>
        </svg>
        <ul className="border-line text-text-2 mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t pt-4 font-mono text-[0.65rem]">
          <li className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400" /> IT parks
          </li>
          <li className="flex items-center gap-1.5">
            <span className="bg-text-1 h-2 w-2 rounded-full" /> Manufacturing belt
          </li>
          <li className="flex items-center gap-1.5">
            <span className="bg-success h-2 w-2 rounded-full" /> Central business
          </li>
        </ul>
      </Frame>
    </figure>
  )
}

/** Solution: where teams start versus where the engagement leaves them. */
export function SolutionVisual({
  label,
  keyword,
  today,
  after,
  span,
}: {
  label: string
  keyword: string
  today: string[]
  after: string[]
  span: string
}) {
  return (
    <figure aria-label={`${keyword} illustration: starting point and outcome`}>
      <Frame label={`solution · ${label}`}>
        <p className="text-text-2 font-mono text-[0.65rem] tracking-[0.18em] uppercase">Today</p>
        <ul className="mt-2.5 space-y-2">
          {today.map((t) => (
            <li
              key={t}
              className="border-line bg-bg-0 text-text-1 flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm"
            >
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-red-500/50">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              </span>
              <span className="min-w-0">{t}</span>
            </li>
          ))}
        </ul>
        <div className="my-4 flex items-center gap-3" aria-hidden>
          <span className="bg-line h-px flex-1" />
          <span className="border-line text-text-2 rounded-full border px-3 py-1 font-mono text-[0.62rem]">
            {span}
          </span>
          <span className="bg-line h-px flex-1" />
        </div>
        <p className="text-text-2 font-mono text-[0.65rem] tracking-[0.18em] uppercase">After</p>
        <ul className="mt-2.5 space-y-2">
          {after.map((t) => (
            <li
              key={t}
              className="border-success/40 bg-success/10 text-text-0 flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm"
            >
              <span className="border-success/60 bg-success/15 text-success grid h-5 w-5 shrink-0 place-items-center rounded-full border">
                <Icon name="check" className="h-3 w-3" />
              </span>
              <span className="min-w-0">{t}</span>
            </li>
          ))}
        </ul>
      </Frame>
      <figcaption className="sr-only">
        Typical starting point and outcome for this challenge. Illustrative, not client data.
      </figcaption>
    </figure>
  )
}
