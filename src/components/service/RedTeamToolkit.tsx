'use client'

import { useState } from 'react'
import * as m from 'motion/react-m'
import { licensedPlatforms, redTeamTools, toolCount } from '@/data/red-team-tools'
import { SectionHeading } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

/**
 * Red team toolkit by phase. Every tool is in the server HTML (hidden phases use
 * `hidden`, not removal), so crawlers and "find in page" see the full list.
 */
export function RedTeamToolkit() {
  const [active, setActive] = useState(redTeamTools[0]!.id)

  return (
    <section aria-labelledby="toolkit-title" className="cv-auto border-line relative border-t py-20 md:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Red team toolkit"
          title={<span id="toolkit-title">{toolCount}+ industry tools, organised by attack phase</span>}
          description="The tools change with the scenario; the phases don't. Red dots mark the ones I reach for first. Every tool runs only inside the agreed rules of engagement."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[17rem_1fr]">
          <div
            role="tablist"
            aria-label="Attack phases"
            aria-orientation="vertical"
            className="flex [scrollbar-width:none] gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {redTeamTools.map((c, i) => {
              const on = c.id === active
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${c.id}`}
                  onClick={() => setActive(c.id)}
                  className={cn(
                    'relative flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left font-mono text-xs transition-colors',
                    on
                      ? 'text-text-0 border-red-500'
                      : 'border-line text-text-2 hover:border-line-strong hover:text-text-1',
                  )}
                >
                  {on && (
                    <m.span
                      layoutId="toolkit-tab"
                      className="absolute inset-0 rounded-xl bg-red-500/10"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative text-red-400">{String(i + 1).padStart(2, '0')}</span>
                  <span className="relative whitespace-nowrap">{c.label}</span>
                  <span className="text-text-2 relative ml-auto hidden lg:inline">{c.tools.length}</span>
                </button>
              )
            })}
          </div>

          <div className="border-line bg-bg-1 min-w-0 rounded-2xl border p-5 md:p-7">
            {redTeamTools.map((c) => {
              const on = c.id === active
              return (
                <div
                  key={c.id}
                  role="tabpanel"
                  id={`panel-${c.id}`}
                  aria-labelledby={`tab-${c.id}`}
                  hidden={!on}
                >
                  <p className="font-mono text-[0.7rem] tracking-[0.18em] text-red-400 uppercase">
                    $ ls ./toolkit/{c.id}
                  </p>
                  <h3 className="text-text-0 mt-3 text-xl font-semibold">{c.label}</h3>
                  <p className="text-text-1 mt-1 text-sm">{c.blurb}</p>
                  {/* Remounts when a phase becomes active, so its cards animate in; inactive lists stay in the HTML */}
                  <m.ul
                    key={on ? `${c.id}-on` : c.id}
                    className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
                    initial={on ? 'hidden' : false}
                    animate="show"
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
                  >
                    {c.tools.map((t) => (
                      <m.li
                        key={t.name}
                        variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                        className="border-line bg-bg-0 rounded-xl border p-4 transition-colors hover:border-red-500/40"
                      >
                        <p className="text-text-0 flex items-center gap-2 font-mono text-sm">
                          {t.core && (
                            <span
                              aria-label="Core tool"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500"
                            />
                          )}
                          {t.name}
                        </p>
                        <p className="text-text-2 mt-1.5 text-xs leading-relaxed">{t.use}</p>
                      </m.li>
                    ))}
                  </m.ul>
                </div>
              )
            })}
          </div>
        </div>

        <p className="text-text-2 mt-6 max-w-3xl text-sm">
          <span className="text-text-1">Licensed platforms, when the client provides the licence:</span>{' '}
          {licensedPlatforms.join(', ')}.
        </p>
      </div>
    </section>
  )
}
