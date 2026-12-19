'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from '@/components/ui/SiteLink'
import { searchSite } from '@/lib/site-search'
import { track } from '@/lib/analytics'
import { cn } from '@/lib/utils'

/**
 * Terminal-style site search for the 404 page. Starts with the words from
 * the broken URL, so the likely destination is usually the first result.
 */
export function TerminalSearch() {
  const router = useRouter()
  const id = useId()
  const [path, setPath] = useState('')
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const p = decodeURIComponent(location.pathname)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the broken URL after hydration
    setPath(p)
    setQ(p.split('/').filter(Boolean).join(' ').replace(/[-_]+/g, ' ').slice(0, 60))
  }, [])

  const results = useMemo(() => searchSite(q), [q])

  const go = (href: string) => {
    track('search_404', { query: q.slice(0, 80), result: href })
    router.push(href)
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-bg-0/90 text-left font-mono text-sm shadow-[0_30px_100px_-30px_rgb(225_6_0/0.5)] backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="truncate text-[0.7rem] text-text-2">zenforce@gozenforce:~</span>
      </div>
      <div className="space-y-1.5 p-4 text-[0.8rem] leading-relaxed">
        <p className="text-text-2">
          <span className="text-success">$</span> curl -I gozenforce.com{path || '/…'}
        </p>
        <p className="text-red-400">HTTP/2 404 · resource not found</p>
        <p className="text-text-2">
          <span className="text-success">$</span> find / -name &quot;{q || '…'}&quot;
        </p>
      </div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          const r = results[active]
          if (r) go(r.href)
          else track('search_404', { query: q.slice(0, 80), result: 'none' })
        }}
        className="border-t border-line"
      >
        <label htmlFor={`${id}-q`} className="sr-only">
          Search the site
        </label>
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="text-red-400" aria-hidden>
            &gt;
          </span>
          <input
            ref={input}
            id={`${id}-q`}
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, results.length - 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              }
            }}
            placeholder="search: vapt, api, iso 27001, pricing…"
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={`${id}-list`}
            aria-activedescendant={results[active] ? `${id}-r${active}` : undefined}
            className="min-w-0 flex-1 bg-transparent text-text-0 caret-red-400 outline-none placeholder:text-text-2"
          />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[0.6rem] text-text-2 sm:block">enter</kbd>
        </div>
        <ul id={`${id}-list`} role="listbox" aria-label="Matching pages" className="max-h-72 overflow-y-auto border-t border-line empty:hidden">
          {results.map((r, i) => (
            <li key={r.href} id={`${id}-r${i}`} role="option" aria-selected={i === active}>
              <Link
                href={r.href}
                onClick={() => track('search_404', { query: q.slice(0, 80), result: r.href })}
                onMouseEnter={() => setActive(i)}
                className={cn('flex items-center justify-between gap-4 px-4 py-2.5 text-[0.8rem]', i === active ? 'bg-red-500/10 text-text-0' : 'text-text-1')}
              >
                <span className="min-w-0 truncate">
                  <span className={i === active ? 'text-red-400' : 'text-text-2'}>{i === active ? '▸ ' : '  '}</span>
                  {r.title}
                </span>
                <span className="shrink-0 truncate text-[0.68rem] text-text-2">{r.href}</span>
              </Link>
            </li>
          ))}
        </ul>
        {q.trim().length > 1 && results.length === 0 && <p className="border-t border-line px-4 py-3 text-[0.8rem] text-text-2">No matches. Try “pentest”, “compliance” or “blog”.</p>}
      </form>
    </div>
  )
}
