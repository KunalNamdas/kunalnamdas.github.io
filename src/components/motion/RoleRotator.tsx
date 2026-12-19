'use client'

import { useEffect, useState } from 'react'
import { useReducedMotionSafe } from '@/lib/use-reduced-motion'
import { cn } from '@/lib/utils'

/**
 * Types a role, holds it, deletes it, then types the next one.
 * Screen readers get the full list once (aria-label); the animated text is hidden from them.
 * Reduced motion: the first role, static.
 */
export function RoleRotator({ roles, className }: { roles: string[]; className?: string }) {
  const reduced = useReducedMotionSafe()
  const [i, setI] = useState(0)
  const [len, setLen] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return
    const word = roles[i % roles.length]!
    let delay = deleting ? 32 : 70
    if (!deleting && len === word.length) delay = 1700
    if (deleting && len === 0) delay = 260
    const t = setTimeout(() => {
      if (!deleting && len === word.length) setDeleting(true)
      else if (deleting && len === 0) {
        setDeleting(false)
        setI((n) => n + 1)
      } else setLen((n) => n + (deleting ? -1 : 1))
    }, delay)
    return () => clearTimeout(t)
  }, [reduced, roles, i, len, deleting])

  const text = reduced ? roles[0]! : roles[i % roles.length]!.slice(0, len)
  return (
    <span className={cn('inline-flex items-center', className)} aria-label={roles.join(', ')} role="text">
      <span aria-hidden>{text}</span>
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[1.05em] w-[0.55ch] animate-[caret_1s_steps(1)_infinite] bg-red-400"
      />
    </span>
  )
}
