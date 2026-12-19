'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from '@/components/ui/SiteLink'
import { searchSite } from '@/lib/site-search'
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
    router.push(href)
  }

  return (
    <div className="border-line bg-bg-0/90 overflow-hidden rounded-2xl border text-left font-mono text-sm shadow-[0_30px_100px_-30px_rgb(225_6_0/0.5)] backdrop-blur">
      <div className="border-line flex items-center gap-2 border-b px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
          <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
          <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
        </span>
        <span className="text-text-2 truncate text-[0.7rem]">kunal@kunalnamdas:~</span>
      </div>
      <div className="space-y-1.5 p-4 text-[0.8rem] leading-relaxed">
        <p className="text-text-2">
          <span className="text-success">$</span> curl -I kunalnamdas.github.io{path || '/…'}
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
        }}
        className="border-line border-t"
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
            placeholder="search: llm, prompt injection, red team, api…"
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={`${id}-list`}
            aria-activedescendant={results[active] ? `${id}-r${active}` : undefined}
            className="text-text-0 placeholder:text-text-2 min-w-0 flex-1 bg-transparent caret-red-400 outline-none"
          />
          <kbd className="border-line text-text-2 hidden rounded border px-1.5 py-0.5 text-[0.6rem] sm:block">
            enter
          </kbd>
        </div>
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label="Matching pages"
          className="border-line max-h-72 overflow-y-auto border-t empty:hidden"
        >
          {results.map((r, i) => (
            <li key={r.href} id={`${id}-r${i}`} role="option" aria-selected={i === active}>
              <Link
                href={r.href}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  'flex items-center justify-between gap-4 px-4 py-2.5 text-[0.8rem]',
                  i === active ? 'text-text-0 bg-red-500/10' : 'text-text-1',
                )}
              >
                <span className="min-w-0 truncate">
                  <span className={i === active ? 'text-red-400' : 'text-text-2'}>
                    {i === active ? '▸ ' : '  '}
                  </span>
                  {r.title}
                </span>
                <span className="text-text-2 shrink-0 truncate text-[0.68rem]">{r.href}</span>
              </Link>
            </li>
          ))}
        </ul>
        {q.trim().length > 1 && results.length === 0 && (
          <p className="border-line text-text-2 border-t px-4 py-3 text-[0.8rem]">
            No matches. Try “pentest”, “compliance” or “blog”.
          </p>
        )}
      </form>
    </div>
  )
}
