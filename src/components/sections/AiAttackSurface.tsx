'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useInView } from 'motion/react'
import { attackLayers } from '@/data/home'
import { Eyebrow } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import { RedGlow } from '@/components/backgrounds/Backgrounds'
import { useReducedMotionSafe } from '@/lib/use-reduced-motion'
import { cn } from '@/lib/utils'

const CYCLE_MS = 3800

/**
 * Interactive AI attack-surface stack: six layers of a typical LLM product, each
 * with the attacks I run against it and the OWASP LLM Top 10 (2025) IDs it maps to.
 * Auto-advances while visible until the visitor interacts; reduced motion: static.
 */
export function AiAttackSurface() {
  const root = useRef<HTMLElement>(null)
  const inView = useInView(root, { margin: '-20% 0px -20% 0px' })
  const reduced = useReducedMotionSafe()
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (reduced || touched || !inView) return
    const t = setInterval(() => setActive((a) => (a + 1) % attackLayers.length), CYCLE_MS)
    return () => clearInterval(t)
  }, [reduced, touched, inView])

  const pick = (i: number) => {
    setTouched(true)
    setActive(i)
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = attackLayers.length
    const next =
      e.key === 'ArrowDown' || e.key === 'ArrowRight'
        ? (active + 1) % n
        : e.key === 'ArrowUp' || e.key === 'ArrowLeft'
          ? (active - 1 + n) % n
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : null
    if (next === null) return
    e.preventDefault()
    pick(next)
    tabs.current[next]?.focus()
  }

  const layer = attackLayers[active]!

  return (
    <section
      ref={root}
      id="ai-attack-surface"
      aria-labelledby="surface-title"
      className="relative overflow-hidden py-20 md:py-28"
    >
      <RedGlow className="top-1/4 left-[-10%] h-[36rem] w-[36rem]" intensity={0.16} />
      <div className="container-site relative">
        <div className="max-w-3xl">
          <Eyebrow>AI attack surface</Eyebrow>
          <h2 id="surface-title" className="mt-4 text-3xl font-bold md:text-5xl">
            Every layer of your AI stack is <span className="text-gradient-red">an attack surface</span>
          </h2>
          <p className="text-text-1 mt-5 text-lg leading-relaxed">
            A prompt is only the front door. Real AI incidents chain through retrieval, tools and the
            infrastructure underneath. This is how I walk the stack on every engagement.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Stack */}
          <div className="relative lg:col-span-6">
            <div className="mb-3 flex items-center gap-3 pl-1 font-mono text-[0.68rem] tracking-[0.18em] text-red-400 uppercase">
              <span
                aria-hidden
                className="grid h-7 w-7 place-items-center rounded-md border border-red-500/50 bg-red-500/10"
              >
                <Icon name="target" className="h-3.5 w-3.5" />
              </span>
              Attacker · untrusted input
            </div>
            <div
              aria-hidden
              className="via-line-strong to-line absolute top-12 bottom-6 left-[1.6rem] w-px bg-gradient-to-b from-red-500/70"
            >
              {!reduced && (
                <span className="absolute -left-[3px] h-[7px] w-[7px] animate-[packet-fall_3.2s_cubic-bezier(.6,0,.4,1)_infinite] rounded-full bg-red-400 shadow-[0_0_10px_2px_var(--red-400)]" />
              )}
            </div>
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="AI system layers"
              onKeyDown={onKey}
              className="relative space-y-2.5"
            >
              {attackLayers.map((l, i) => {
                const on = i === active
                return (
                  <button
                    key={l.id}
                    ref={(el) => {
                      tabs.current[i] = el
                    }}
                    type="button"
                    role="tab"
                    id={`surface-tab-${l.id}`}
                    aria-selected={on}
                    aria-controls="surface-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => pick(i)}
                    onMouseEnter={() => pick(i)}
                    className={cn(
                      'group relative flex w-full items-center gap-4 rounded-xl border py-3.5 pr-4 pl-3 text-left transition-[border-color,background-color,box-shadow] duration-300',
                      on
                        ? 'border-red-500/60 bg-red-500/[0.08] shadow-[0_0_0_1px_rgb(225_6_0/0.25),0_20px_50px_-25px_rgb(225_6_0/0.6)]'
                        : 'border-line bg-bg-1/70 hover:border-line-strong',
                    )}
                  >
                    <span
                      className={cn(
                        'relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors',
                        on
                          ? 'border-red-500 bg-red-500 text-white'
                          : 'border-line-strong bg-bg-2 text-text-1 group-hover:text-text-0',
                      )}
                    >
                      <Icon name={l.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-text-2 font-mono text-[0.62rem]">L{i + 1}</span>
                        <span className="text-text-0 font-semibold">{l.name}</span>
                      </span>
                      <span className="text-text-2 mt-0.5 block truncate text-xs">{l.parts}</span>
                    </span>
                    <span className="hidden shrink-0 gap-1 sm:flex">
                      {l.owasp.map((o) => (
                        <span
                          key={o}
                          className={cn(
                            'rounded border px-1.5 py-0.5 font-mono text-[0.6rem]',
                            on ? 'border-red-500/50 text-red-400' : 'border-line text-text-2',
                          )}
                        >
                          {o}
                        </span>
                      ))}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Detail */}
          <div className="lg:col-span-6">
            <div
              id="surface-panel"
              role="tabpanel"
              aria-labelledby={`surface-tab-${layer.id}`}
              aria-live="polite"
              className="border-line bg-bg-1/80 relative h-full overflow-hidden rounded-2xl border backdrop-blur lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:h-auto"
            >
              <div className="border-line text-text-2 flex items-center gap-2 border-b px-5 py-3 font-mono text-[0.68rem]">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                layer {active + 1}/{attackLayers.length} · {layer.id}
                <span className="ml-auto">{layer.owasp.join(' · ')}</span>
              </div>
              <div key={layer.id} className="animate-[fade-in_.4s_ease-out] p-6 md:p-8">
                <p className="font-display text-text-0 text-2xl font-semibold">{layer.name}</p>
                <p className="text-text-2 mt-1 text-sm">{layer.parts}</p>

                <p className="mt-7 font-mono text-[0.68rem] tracking-[0.18em] text-red-400 uppercase">
                  Attacks I run
                </p>
                <ul className="mt-3 space-y-2.5">
                  {layer.attacks.map((a) => (
                    <li key={a} className="text-text-0 flex gap-3 text-[0.95rem]">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-red-500" />
                      {a}
                    </li>
                  ))}
                </ul>

                <p className="text-text-2 mt-7 font-mono text-[0.68rem] tracking-[0.18em] uppercase">
                  How I test it
                </p>
                <p className="text-text-1 mt-2 leading-relaxed">{layer.tests}</p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/ai-security" size="sm" arrow>
                    AI security services
                  </Button>
                  <Button href="/blog/owasp-top-10-for-llm-applications" size="sm" variant="ghost">
                    OWASP LLM Top 10, explained
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
