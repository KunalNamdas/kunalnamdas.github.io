'use client'

import { useScroll, useSpring } from 'motion/react'
import * as m from 'motion/react-m'

/** Thin red reading-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  return (
    <m.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-red-700 via-red-500 to-red-400 shadow-[0_0_12px_var(--red-glow)]"
    />
  )
}
