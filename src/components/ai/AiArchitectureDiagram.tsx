'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { archAttacks, archZones, type ArchZone } from '@/data/ai-architecture'
import { Icon } from '@/components/ui/Icon'
import { useReducedMotionSafe } from '@/lib/use-reduced-motion'
import { cn } from '@/lib/utils'

const zoneTone: Record<ArchZone['tone'], string> = {
  untrusted: 'border-red-500/50 border-dashed bg-red-500/[0.04]',
  app: 'border-line bg-bg-1/70',
  model: 'border-line bg-bg-1/70',
  data: 'border-line bg-bg-1/70',
}

/**
 * AI reference architecture with numbered attack points. Each marker selects
 * an attack: its node lights up and the panel shows how I test it and the fix.
 * Auto-advances while visible until the visitor picks one; reduced motion: static.
 * All text is in the DOM, so the diagram reads fine without JS and to crawlers.
 */
export function AiArchitectureDiagram() {
  const root = useRef<HTMLDivElement>(null)
  const inView = useInView(root, { margin: '-25% 0px -25% 0px' })
  const reduced = useReducedMotionSafe()
  const [active, setActive] = useState(1)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    if (reduced || touched || !inView) return
    const t = setInterval(() => setActive((a) => (a % archAttacks.length) + 1), 3200)
    return () => clearInterval(t)
  }, [reduced, touched, inView])

  const pick = (n: number) => {
    setTouched(true)
    setActive(n)
  }
  const attack = archAttacks.find((a) => a.n === active)!

  return (
    <div ref={root} className="grid gap-6">
      {/* Diagram */}
      <figure
        className="relative min-w-0"
        aria-label="Reference architecture of an LLM application with nine numbered attack points"
      >
        <div className="grid gap-3 lg:grid-cols-[1fr_auto_1.1fr_auto_1fr_auto_1.1fr] lg:items-stretch">
          {archZones.map((z, zi) => (
            <ZoneBlock
              key={z.id}
              zone={z}
              last={zi === archZones.length - 1}
              activeNode={attack.node}
              active={active}
              onPick={pick}
              reduced={reduced}
            />
          ))}
        </div>
        <figcaption className="text-text-2 mt-3 font-mono text-[0.65rem]">
          Trust decreases left to right only in theory. In practice, attacker text travels all the way to your
          data.
        </figcaption>
      </figure>

      {/* Detail */}
      <div className="grid min-w-0 gap-4 lg:grid-cols-2 lg:items-start">
        <div
          aria-live="polite"
          className="to-bg-1 rounded-2xl border border-red-500/40 bg-gradient-to-b from-red-950/40 p-6"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-red-500 font-mono text-sm font-semibold text-white">
              {attack.n}
            </span>
            <span className="rounded border border-red-500/40 px-1.5 py-0.5 font-mono text-[0.65rem] text-red-400">
              {attack.id}
            </span>
          </div>
          <p
            key={attack.n}
            className="font-display text-text-0 mt-4 animate-[fade-in_.35s_ease-out] text-xl font-semibold"
          >
            {attack.title}
          </p>
          <p className="text-text-2 mt-4 font-mono text-[0.62rem] tracking-[0.18em] uppercase">
            How I test it
          </p>
          <p className="text-text-1 mt-1.5 text-sm leading-relaxed">{attack.test}</p>
          <p className="text-success mt-4 font-mono text-[0.62rem] tracking-[0.18em] uppercase">The fix</p>
          <p className="text-text-1 mt-1.5 text-sm leading-relaxed">{attack.fix}</p>
        </div>
        <ol className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
          {archAttacks.map((a) => (
            <li key={a.n}>
              <button
                type="button"
                onClick={() => pick(a.n)}
                aria-pressed={a.n === active}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors',
                  a.n === active
                    ? 'text-text-0 bg-red-500/10'
                    : 'text-text-2 hover:text-text-1 hover:bg-white/[0.03]',
                )}
              >
                <span
                  className={cn(
                    'grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[0.62rem]',
                    a.n === active ? 'bg-red-500 text-white' : 'border-line-strong border',
                  )}
                >
                  {a.n}
                </span>
                <span className="truncate">{a.title}</span>
                <span className="ml-auto shrink-0 font-mono text-[0.6rem]">{a.id}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function ZoneBlock({
  zone,
  last,
  activeNode,
  active,
  onPick,
  reduced,
}: {
  zone: ArchZone
  last: boolean
  activeNode: string
  active: number
  onPick: (n: number) => void
  reduced: boolean
}) {
  return (
    <>
      <div className={cn('relative flex flex-col rounded-2xl border p-3', zoneTone[zone.tone])}>
        <p
          className={cn(
            'mb-2.5 font-mono text-[0.6rem] tracking-[0.18em] uppercase',
            zone.tone === 'untrusted' ? 'text-red-400' : 'text-text-2',
          )}
        >
          {zone.label}
        </p>
        <ul className="flex flex-1 flex-col justify-center gap-2.5">
          {zone.nodes.map((node) => {
            const hits = archAttacks.filter((a) => a.node === node.id)
            const on = node.id === activeNode
            return (
              <li
                key={node.id}
                className={cn(
                  'bg-bg-0 relative rounded-xl border p-3 transition-[border-color,box-shadow] duration-300',
                  on
                    ? 'border-red-500/70 shadow-[0_0_0_1px_rgb(225_6_0/0.3),0_10px_30px_-12px_rgb(225_6_0/0.7)]'
                    : 'border-line',
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      'grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors',
                      on ? 'border-red-500 bg-red-500/15 text-red-400' : 'border-line-strong text-text-1',
                    )}
                  >
                    <Icon name={node.icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="text-text-0 block text-sm leading-tight font-semibold">
                      {node.label}
                    </span>
                    <span className="text-text-2 block text-[0.7rem] leading-snug">{node.sub}</span>
                  </span>
                </div>
                {hits.length > 0 && (
                  <span className="absolute -top-2 -right-2 flex gap-1">
                    {hits.map((h) => (
                      <button
                        key={h.n}
                        type="button"
                        onClick={() => onPick(h.n)}
                        aria-label={`Attack ${h.n}: ${h.title}`}
                        className={cn(
                          'relative grid h-6 w-6 place-items-center rounded-full font-mono text-[0.65rem] font-semibold transition-colors',
                          h.n === active
                            ? 'bg-red-500 text-white'
                            : 'bg-bg-0 border border-red-500/60 text-red-400 hover:bg-red-500/20',
                        )}
                      >
                        {h.n === active && !reduced && (
                          <span
                            aria-hidden
                            className="absolute inset-0 animate-[ping-soft_1.4s_ease-out_infinite] rounded-full bg-red-500/60"
                          />
                        )}
                        <span className="relative">{h.n}</span>
                      </button>
                    ))}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
      {!last && (
        <div aria-hidden className="flex items-center justify-center py-0.5 lg:py-0">
          <svg viewBox="0 0 24 24" className="h-5 w-5 rotate-90 text-red-400/70 lg:rotate-0">
            <path
              d="M3 12h15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              className={reduced ? '' : 'animate-[dash-flow_0.9s_linear_infinite]'}
              fill="none"
            />
            <path d="m15 7 5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
      )}
    </>
  )
}
