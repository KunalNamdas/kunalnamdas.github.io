'use client'

import type { ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  /** Distance in px to travel upward */
  y?: number
  as?: 'div' | 'li' | 'section' | 'span'
}

/** Fade + rise when scrolled into view (once). Transform/opacity only. */
export function Reveal({ children, className, delay = 0, y = 24, as = 'div' }: Props) {
  const Comp = m[as]
  // Reduced motion: show immediately (never leave content hidden waiting for a scroll)
  const reduced = useReducedMotion()
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      animate={reduced ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  )
}

/** Staggers direct children that are <Reveal> or <StaggerItem>. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
}: {
  children: ReactNode
  className?: string
  stagger?: number
}) {
  const reduced = useReducedMotion()
  return (
    <m.div
      className={className}
      initial="hidden"
      animate={reduced ? 'show' : undefined}
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </m.div>
  )
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
      }}
    >
      {children}
    </m.div>
  )
}
