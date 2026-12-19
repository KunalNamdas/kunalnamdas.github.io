'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getLenis, setLenis } from '@/lib/scroll'
import { prefersReducedMotion } from '@/lib/gsap'

export { getLenis }

/**
 * Lenis smooth scroll, loaded after the page is idle so it never competes with
 * first paint. ScrollTrigger (when loaded) syncs via lib/scroll. Off for reduced motion & touch.
 */
export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return
    let cancelled = false
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500))
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout
    const handle = idle(() => {
      import('lenis').then(({ default: Lenis }) => {
        if (cancelled) return
        setLenis(new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: true, autoRaf: true }))
      })
    })
    return () => {
      cancelled = true
      cancelIdle(handle)
      getLenis()?.destroy()
      setLenis(null)
    }
  }, [])

  // New page → jump to top instantly (no smooth scroll across routes)
  useEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true })
  }, [pathname])

  return null
}
