'use client'

import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { formatMonth, projectCategories, projects, type ProjectCategory } from '@/data/projects'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

type Filter = 'all' | ProjectCategory

const langDot: Record<string, string> = {
  Python: 'bg-sky-400',
  JavaScript: 'bg-yellow-300',
  HTML: 'bg-orange-400',
  Markdown: 'bg-red-400',
}

/**
 * Filterable grid of GitHub projects. Every card is in the server-rendered HTML
 * ("All" is the initial filter), so crawlers see the full list.
 */
export function ProjectExplorer() {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter)
  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: projects.length },
    ...projectCategories.map((c) => ({
      id: c.id,
      label: c.label,
      count: projects.filter((p) => p.category === c.id).length,
    })),
  ]
  const blurb = projectCategories.find((c) => c.id === filter)?.blurb

  return (
    <div className="mt-10">
      <div role="toolbar" aria-label="Filter projects by area" className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = t.id === filter
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(t.id)}
              className={cn(
                'relative rounded-full border px-4 py-2 font-mono text-xs transition-colors',
                active
                  ? 'text-text-0 border-red-500'
                  : 'border-line text-text-2 hover:border-line-strong hover:text-text-1',
              )}
            >
              {active && (
                <m.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-0 rounded-full bg-red-500/15"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">
                {t.label} <span className="text-red-400">{t.count}</span>
              </span>
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="text-text-2 mt-4 min-h-5 text-sm">
        {blurb ?? 'Research, methodology and tools, all public on GitHub.'}
      </p>

      <m.ul layout className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <m.li
              key={p.name}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <SpotlightCard beam={p.featured} className="flex h-full flex-col">
                <div className="text-text-2 flex items-center gap-2 font-mono text-[0.65rem]">
                  <Icon name="github" className="text-text-1 h-3.5 w-3.5" />
                  <span className="truncate">KunalNamdas /</span>
                  {p.featured && (
                    <span className="ml-auto rounded border border-red-500/40 px-1.5 py-0.5 text-red-400">
                      featured
                    </span>
                  )}
                </div>
                <h3 className="text-text-0 mt-3 text-lg leading-snug font-semibold break-words">
                  {p.name.replace(/-+$/, '')}
                </h3>
                <p className="text-text-1 mt-2 text-sm leading-relaxed">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Covers">
                  {p.covers.map((c) => (
                    <li
                      key={c}
                      className="border-line bg-bg-0 text-text-2 rounded-md border px-2 py-0.5 text-[0.7rem]"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="text-text-2 mt-auto flex items-center gap-3 pt-5 font-mono text-[0.7rem]">
                  <span className="flex items-center gap-1.5">
                    <span
                      aria-hidden
                      className={cn('h-2 w-2 rounded-full', langDot[p.language] ?? 'bg-text-2')}
                    />
                    {p.language}
                  </span>
                  <span>since {formatMonth(p.created)}</span>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1 text-red-400 hover:underline"
                    aria-label={`${p.name} on GitHub`}
                  >
                    Code <Icon name="external" className="h-3 w-3" />
                  </a>
                </div>
              </SpotlightCard>
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </div>
  )
}
