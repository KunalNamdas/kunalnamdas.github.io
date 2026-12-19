'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Red curtain wipe (≤ 400ms) revealing each new route. Skipped on first load
 * (never delays LCP) and with prefers-reduced-motion.
 */
export function PageTransition() {
  const pathname = usePathname()
  const first = useRef(true)
  const [key, setKey] = useState(0)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // eslint-disable-next-line react-hooks/set-state-in-effect -- replays the CSS animation on navigation
    setKey((k) => k + 1)
  }, [pathname])

  if (key === 0) return null
  return (
    <div
      key={key}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] bg-gradient-to-b from-red-500 via-red-700 to-bg-0"
      style={{ animation: 'curtain-out 0.4s cubic-bezier(0.76,0,0.24,1) forwards' }}
    />
  )
}
