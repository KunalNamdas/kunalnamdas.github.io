'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const options = [
  { v: 'all', label: 'All' },
  { v: 'critical', label: 'Critical' },
  { v: 'high', label: 'High' },
  { v: 'medium', label: 'Medium' },
  { v: 'low', label: 'Low' },
]

/**
 * Filters the server-rendered finding sections ([data-finding-sev]) in place.
 * Without JS every finding stays visible.
 */
export function SeverityFilter({ counts }: { counts: Record<string, number> }) {
  const [active, setActive] = useState('all')
  const choose = (v: string) => {
    setActive(v)
    document.querySelectorAll<HTMLElement>('[data-finding-sev]').forEach((el) => {
      el.hidden = v !== 'all' && el.dataset.findingSev !== v
    })
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0)
  return (
    <div role="group" aria-label="Filter findings by risk" className="flex flex-wrap gap-2">
      {options.map((o) => {
        const n = o.v === 'all' ? total : (counts[o.v] ?? 0)
        if (o.v !== 'all' && !n) return null
        return (
          <button
            key={o.v}
            type="button"
            aria-pressed={active === o.v}
            onClick={() => choose(o.v)}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
              active === o.v
                ? 'text-text-0 border-red-500 bg-red-500/15'
                : 'border-line text-text-1 hover:text-text-0',
            )}
          >
            {o.label} <span className="text-text-2 font-mono text-xs">{n}</span>
          </button>
        )
      })}
    </div>
  )
}
