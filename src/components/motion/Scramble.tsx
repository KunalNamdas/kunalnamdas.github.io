'use client'

import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const GLYPHS = '!<>-_\\/[]{}=+*^?#01ZX'

/**
 * Glitch/scramble on hover for key words ("attackers", "breach").
 * The real word is always in the DOM for SEO/AT; the scramble is visual only.
 */
export function Scramble({ text, className }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text)
  const running = useRef(false)

  const run = () => {
    if (running.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    running.current = true
    let frame = 0
    const total = 18
    const tick = () => {
      frame++
      setDisplay(
        text
          .split('')
          .map((ch, i) =>
            ch === ' ' || i < (frame / total) * text.length
              ? ch
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(''),
      )
      if (frame < total) requestAnimationFrame(tick)
      else {
        setDisplay(text)
        running.current = false
      }
    }
    requestAnimationFrame(tick)
  }

  return (
    <span onPointerEnter={run} onFocus={run} className={cn('relative inline-block', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="relative">
        {display}
        <span
          className="pointer-events-none absolute inset-0 text-red-400 opacity-0 mix-blend-screen transition-opacity duration-100 [clip-path:inset(40%_0_35%_0)] data-[on=true]:opacity-70"
          data-on={display !== text}
        >
          {display}
        </span>
      </span>
    </span>
  )
}
