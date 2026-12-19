'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Item = { id: string; text: string; level: 2 | 3 }

/** Table of contents with the current section highlighted. */
export function Toc({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-120px 0px -65% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [items])

  return (
    <ol className="border-line space-y-1 border-l">
      {items.map((i) => (
        <li key={i.id}>
          <a
            href={`#${i.id}`}
            aria-current={active === i.id ? 'location' : undefined}
            className={cn(
              '-ml-px block border-l py-1.5 text-sm leading-snug transition-colors',
              i.level === 3 ? 'pl-7 text-[0.8rem]' : 'pl-4',
              active === i.id
                ? 'text-text-0 border-red-500'
                : 'text-text-2 hover:text-text-0 border-transparent',
            )}
          >
            {i.text}
          </a>
        </li>
      ))}
    </ol>
  )
}
