'use client'

import { useRef, type ElementType, type ReactNode } from 'react'
import { loadSplitText, prefersReducedMotion, useLazyGsap } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type Props = {
  children: ReactNode
  as?: ElementType
  className?: string
  /** 'lines' for paragraphs/headings, 'chars' for short display words */
  type?: 'lines' | 'words' | 'chars'
  /** Animate immediately instead of on scroll (only for below-the-fold use; never the LCP H1) */
  immediate?: boolean
}

/**
 * GSAP SplitText reveal. Text is server-rendered and readable without JS;
 * the split + animation only enhances it. Never wrap the hero H1 with
 * `immediate` (LCP rule).
 */
export function SplitReveal({
  children,
  as: Tag = 'div',
  className,
  type = 'lines',
  immediate = false,
}: Props) {
  const ref = useRef<HTMLElement>(null)

  useLazyGsap(
    ref,
    ({ gsap }, SplitText) => {
      if (!ref.current || !SplitText || prefersReducedMotion()) return
      const split = SplitText.create(ref.current, {
        type: type === 'chars' ? 'words,chars' : type,
        mask: type === 'lines' ? 'lines' : undefined,
        autoSplit: true,
        onSplit(self) {
          const targets = type === 'chars' ? self.chars : type === 'words' ? self.words : self.lines
          return gsap.from(targets, {
            yPercent: type === 'lines' ? 110 : 60,
            opacity: type === 'lines' ? 1 : 0,
            duration: type === 'chars' ? 0.6 : 0.9,
            ease: 'expo.out',
            stagger: type === 'chars' ? 0.02 : 0.08,
            scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 85%', once: true },
          })
        },
      })
      return () => split.revert()
    },
    { extra: loadSplitText },
  )

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  )
}
