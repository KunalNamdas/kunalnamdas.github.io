'use client'

import { useReducedMotionSafe } from '@/lib/use-reduced-motion'
import * as m from 'motion/react-m'

export type ChainStep = { phase: string; title: string; detail: string; evidence?: string }

const ease = [0.16, 1, 0.3, 1] as const

/**
 * Step-by-step attack chain. The red spine draws downward as the list scrolls
 * into view and each step lights up in sequence. Reduced motion: shown fully.
 */
export function AttackChain({ steps, label }: { steps: ChainStep[]; label: string }) {
  const reduced = useReducedMotionSafe()
  const show = reduced ? 'show' : undefined
  return (
    <m.ol
      aria-label={label}
      className="relative mt-12 grid gap-0"
      initial="hidden"
      animate={show}
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.35 } } }}
    >
      {/* Spine */}
      <span aria-hidden className="bg-line absolute top-3 bottom-3 left-[1.15rem] w-px md:left-[1.4rem]" />
      <m.span
        aria-hidden
        className="absolute top-3 bottom-3 left-[1.15rem] w-px origin-top bg-gradient-to-b from-red-500 via-red-500 to-red-700 shadow-[0_0_12px_var(--color-red-glow)] md:left-[1.4rem]"
        variants={{
          hidden: { scaleY: 0 },
          show: { scaleY: 1, transition: { duration: steps.length * 0.35 + 0.4, ease: 'linear' } },
        }}
      />
      {steps.map((s, i) => {
        const last = i === steps.length - 1
        return (
          <m.li
            key={s.title}
            className="relative grid grid-cols-[2.3rem_1fr] gap-4 pb-8 last:pb-0 md:grid-cols-[2.8rem_1fr] md:gap-6"
            variants={{ hidden: { x: -12 }, show: { x: 0, transition: { duration: 0.5, ease } } }}
          >
            <m.span
              aria-hidden
              className={`relative z-[1] grid h-[2.3rem] w-[2.3rem] place-items-center rounded-full border font-mono text-xs font-semibold md:h-[2.8rem] md:w-[2.8rem] ${last ? 'border-red-500 bg-red-500 text-white' : 'bg-bg-0 border-red-500/60 text-red-400'}`}
              variants={{
                hidden: { scale: 0.6 },
                show: { scale: 1, transition: { type: 'spring', stiffness: 380, damping: 20 } },
              }}
            >
              {String(i + 1).padStart(2, '0')}
            </m.span>
            <div className="border-line bg-bg-1/70 min-w-0 rounded-2xl border p-5 md:p-6">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-red-400 uppercase">
                <span className="sr-only">Step {i + 1}: </span>
                {s.phase}
              </p>
              <h3 className="text-text-0 mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="text-text-1 mt-2 text-sm leading-relaxed">{s.detail}</p>
              {s.evidence && (
                <p className="border-line bg-bg-0 text-text-1 mt-4 rounded-lg border px-3 py-2 font-mono text-[0.72rem] leading-relaxed [overflow-wrap:anywhere]">
                  <span aria-hidden className="mr-2 text-red-400">
                    $
                  </span>
                  {s.evidence}
                </p>
              )}
            </div>
          </m.li>
        )
      })}
    </m.ol>
  )
}
