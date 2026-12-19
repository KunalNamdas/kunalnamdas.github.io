'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'

/** Filters the server-rendered glossary entries ([data-term]) as you type. Without JS all terms show. */
export function GlossarySearch({ total }: { total: number }) {
  const [q, setQ] = useState('')
  const [shown, setShown] = useState(total)
  const onChange = (v: string) => {
    setQ(v)
    const needle = v.trim().toLowerCase()
    let n = 0
    document.querySelectorAll<HTMLElement>('[data-term]').forEach((el) => {
      const hit = !needle || (el.dataset.term ?? '').includes(needle)
      el.hidden = !hit
      if (hit) n++
    })
    document.querySelectorAll<HTMLElement>('[data-letter-group]').forEach((g) => {
      g.hidden = !g.querySelector('[data-term]:not([hidden])')
    })
    setShown(n)
  }
  return (
    <div>
      <label htmlFor="glossary-q" className="sr-only">
        Search the glossary
      </label>
      <div className="relative">
        <Icon
          name="search"
          className="text-text-2 pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2"
        />
        <input
          id="glossary-q"
          type="search"
          value={q}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search terms, e.g. BOLA, SSRF, prompt injection"
          className="border-line bg-bg-1 text-text-0 placeholder:text-text-2 h-12 w-full rounded-xl border pr-4 pl-11 text-[0.95rem] focus:border-red-400 focus:ring-2 focus:ring-red-500/25 focus:outline-none"
        />
      </div>
      <p role="status" className="text-text-2 mt-2 font-mono text-xs">
        {shown} of {total} terms
      </p>
    </div>
  )
}
