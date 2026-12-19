'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { useReducedMotionSafe } from '@/lib/use-reduced-motion'
import { cn } from '@/lib/utils'

export type TypeLine = {
  text: string
  className?: string
  /** pause after line, ms */ pause?: number
  /** type char-by-char (default) or print instantly */ instant?: boolean
}

type Props = { lines: TypeLine[]; speed?: number; className?: string; loop?: boolean; startDelay?: number }

/**
 * Terminal-style typewriter. Starts when visible, pauses when the tab is hidden.
 * Reduced motion → all lines render immediately.
 */
export function Typewriter({ lines, speed = 28, className, loop = false, startDelay = 300 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const reduced = useReducedMotionSafe()
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!inView || started || reduced) return
    const t = setTimeout(() => setStarted(true), startDelay)
    return () => clearTimeout(t)
  }, [inView, started, reduced, startDelay])

  useEffect(() => {
    if (!started || reduced || !inView) return
    if (document.hidden) return
    const line = lines[lineIdx]
    if (!line) {
      if (!loop) return
      const t = setTimeout(() => {
        setLineIdx(0)
        setCharIdx(0)
      }, 2400)
      return () => clearTimeout(t)
    }
    if (line.instant || charIdx >= line.text.length) {
      const t = setTimeout(() => {
        setLineIdx((i) => i + 1)
        setCharIdx(0)
      }, line.pause ?? 220)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setCharIdx((c) => c + 1), speed + Math.random() * speed * 0.6)
    return () => clearTimeout(t)
  }, [started, reduced, inView, lineIdx, charIdx, lines, speed, loop])

  const done = reduced || lineIdx >= lines.length

  return (
    <div
      ref={ref}
      className={cn('font-mono text-[0.8rem] leading-6', className)}
      aria-label={lines.map((l) => l.text).join('\n')}
      role="log"
    >
      {lines.map((line, i) => {
        if (!reduced && i > lineIdx) return null
        const visible = reduced || i < lineIdx ? line.text : line.instant ? '' : line.text.slice(0, charIdx)
        const isCurrent = !done && i === lineIdx
        return (
          <div
            key={i}
            aria-hidden
            className={cn('min-h-6 break-words whitespace-pre-wrap', line.className, isCurrent && 'caret')}
          >
            {visible}
          </div>
        )
      })}
      {done && <div aria-hidden className="caret min-h-6" />}
    </div>
  )
}
