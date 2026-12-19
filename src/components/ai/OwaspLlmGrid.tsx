'use client'

import { useState } from 'react'
import { owaspLlm, owaspLlmSource } from '@/data/owasp-llm'
import { cn } from '@/lib/utils'

/**
 * OWASP LLM Top 10 flip grid (spec 7.3). Hover (fine pointer) or tap / Enter
 * flips a card to show attack → impact → how I test. Both faces stay in the
 * DOM so the content is readable by screen readers and crawlers. Under
 * reduced motion the flip is instant (no rotation animation).
 */
export function OwaspLlmGrid() {
  const [flipped, setFlipped] = useState<string | null>(null)
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {owaspLlm.map((r) => {
          const on = flipped === r.id
          return (
            <li key={r.id} className="group/flip relative h-[21rem] [perspective:1200px]">
              <div
                className={cn(
                  'relative h-full w-full rounded-2xl transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none',
                  'pointer-fine:group-hover/flip:[transform:rotateY(180deg)]',
                  on && '[transform:rotateY(180deg)]',
                )}
              >
                {/* front */}
                <div className="border-line bg-bg-1 absolute inset-0 flex flex-col justify-between rounded-2xl border p-5 [backface-visibility:hidden]">
                  <span className="font-mono text-xs text-red-400">{r.id}</span>
                  <div>
                    <h3 className="font-display text-text-0 text-xl leading-tight font-semibold">
                      {r.title}
                    </h3>
                    <p className="text-text-2 mt-3 text-sm leading-relaxed">{r.attack}</p>
                  </div>
                  <span
                    aria-hidden
                    className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase"
                  >
                    Hover or tap ↻
                  </span>
                </div>
                {/* back */}
                <div className="to-bg-1 absolute inset-0 flex [transform:rotateY(180deg)] flex-col gap-3 overflow-hidden rounded-2xl border border-red-500/40 bg-gradient-to-b from-red-950/60 p-5 [backface-visibility:hidden]">
                  <span aria-hidden className="font-mono text-xs text-red-400">
                    {r.id} · {r.title}
                  </span>
                  <p className="text-xs leading-relaxed">
                    <span className="text-text-2 block font-mono text-[0.62rem] tracking-[0.2em] uppercase">
                      Impact
                    </span>
                    <span className="text-text-0">{r.impact}</span>
                  </p>
                  <p className="text-xs leading-relaxed">
                    <span className="text-success block font-mono text-[0.62rem] tracking-[0.2em] uppercase">
                      How I test
                    </span>
                    <span className="text-text-1">{r.test}</span>
                  </p>
                </div>
              </div>
              {/* Transparent control over the whole card: short accessible name, no visible-text mismatch. */}
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setFlipped(on ? null : r.id)}
                className="absolute inset-0 cursor-pointer rounded-2xl"
              >
                <span className="sr-only">
                  {r.id} {r.title}: {on ? 'show front of card' : 'show impact and how I test'}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="text-text-2 mt-5 text-xs">
        Titles from the{' '}
        <a
          href={owaspLlmSource}
          className="text-text-1 underline underline-offset-2 hover:text-red-400"
          target="_blank"
          rel="noopener noreferrer"
        >
          OWASP Top 10 for LLM Applications (2025)
        </a>
        . Attack, impact and test descriptions are my own.
      </p>
    </div>
  )
}
