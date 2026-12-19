'use client'

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import * as m from 'motion/react-m'
import { cn } from '@/lib/utils'

export type TabItem = { label: string; content: ReactNode }

/** WAI-ARIA tabs with roving focus (←/→/Home/End) and an animated indicator. */
export function Tabs({ items, className }: { items: TabItem[]; className?: string }) {
  const base = useId()
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent) => {
    const last = items.length - 1
    let next = active
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1
    else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-orientation="horizontal"
        onKeyDown={onKey}
        className="border-line bg-bg-1 relative inline-flex max-w-full gap-1 overflow-x-auto rounded-full border p-1"
      >
        {items.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              refs.current[i] = el
            }}
            id={`${base}-t${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${base}-p${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              'relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors',
              active === i ? 'text-white' : 'text-text-1 hover:text-text-0',
            )}
          >
            {active === i && (
              <m.span
                layoutId={`${base}-pill`}
                className="absolute inset-0 rounded-full bg-red-500"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      {items.map((t, i) => (
        <div
          key={t.label}
          id={`${base}-p${i}`}
          role="tabpanel"
          aria-labelledby={`${base}-t${i}`}
          hidden={active !== i}
          tabIndex={0}
          className="mt-6 focus-visible:outline-offset-8"
        >
          {t.content}
        </div>
      ))}
    </div>
  )
}
