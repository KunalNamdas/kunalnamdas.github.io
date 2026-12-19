'use client'

import Link from '@/components/ui/SiteLink'
import { useId, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { frameworks } from '@/data/home'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

/** Section 8.7: framework chips; selecting one expands who needs it → timeline → how we help. */
export function ComplianceChips() {
  const base = useId()
  const [active, setActive] = useState(frameworks[0]!.id)
  const f = frameworks.find((x) => x.id === active)!

  return (
    <div>
      <div
        role="tablist"
        aria-label="Compliance frameworks"
        className="flex flex-wrap gap-2"
        onKeyDown={(e) => {
          const i = frameworks.findIndex((x) => x.id === active)
          const n = frameworks.length
          const map: Record<string, number> = { ArrowRight: (i + 1) % n, ArrowDown: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }
          const next = map[e.key]
          if (next === undefined) return
          e.preventDefault()
          const id = frameworks[next]!.id
          setActive(id)
          document.getElementById(`${base}-${id}`)?.focus()
        }}
      >
        {frameworks.map((x) => (
          <button
            key={x.id}
            id={`${base}-${x.id}`}
            type="button"
            role="tab"
            aria-selected={active === x.id}
            aria-controls={`${base}-panel`}
            tabIndex={active === x.id ? 0 : -1}
            onClick={() => setActive(x.id)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200',
              active === x.id
                ? 'border-red-500 bg-red-500 text-white shadow-[0_0_24px_-4px_var(--red-glow)]'
                : 'border-line bg-bg-1 text-text-1 hover:border-red-400/50 hover:text-text-0',
            )}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-${active}`} className="mt-8">
        <AnimatePresence mode="wait">
          <m.div
            key={f.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-4 lg:grid-cols-3"
          >
            <div className="rounded-2xl border border-line bg-bg-2/80 p-6">
              <p className="font-mono text-[0.7rem] tracking-[0.2em] text-red-400 uppercase">01 · Who needs it</p>
              <p className="mt-3 leading-relaxed text-text-1">{f.who}</p>
            </div>
            <div className="rounded-2xl border border-line bg-bg-2/80 p-6">
              <p className="font-mono text-[0.7rem] tracking-[0.2em] text-red-400 uppercase">02 · Typical readiness plan</p>
              <ol className="relative mt-4 space-y-4 border-l border-line pl-5">
                {f.timeline.map((t, i) => (
                  <li key={t.phase} className="relative">
                    <span aria-hidden className={cn('absolute top-1.5 -left-[1.6rem] h-2.5 w-2.5 rounded-full border-2', i === f.timeline.length - 1 ? 'border-success bg-bg-2' : 'border-red-500 bg-red-500')} />
                    <span className="font-mono text-xs text-text-2">{t.weeks}</span>
                    <span className="block text-sm text-text-0">{t.phase}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs text-text-2">Indicative only; your timeline depends on scope and current maturity.</p>
            </div>
            <div className="flex flex-col rounded-2xl border border-line bg-gradient-to-br from-red-500/10 to-bg-2 p-6">
              <p className="font-mono text-[0.7rem] tracking-[0.2em] text-red-400 uppercase">03 · How we help</p>
              <p className="mt-3 leading-relaxed text-text-0">{f.help}</p>
              {f.note && <p className="mt-4 border-l-2 border-line-strong pl-3 text-xs leading-relaxed text-text-2">{f.note}</p>}
              <Link href={f.href} className="group mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-text-0 hover:text-red-400">
                {f.name} readiness <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
