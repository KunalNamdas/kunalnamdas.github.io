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
    // Sections with content-visibility: auto start at an estimated height, so an anchor
    // target can move while Lenis scrolls past them. Remember the clicked hash and,
    // once the scroll ends (real heights now known), settle on the target once more.
    let lastHash = ''
    let settling = false
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]')
      if (a) lastHash = a.getAttribute('href') ?? ''
    }
    document.addEventListener('click', onClick, true)
    const handle = idle(() => {
      import('lenis').then(({ default: Lenis }) => {
        if (cancelled) return
        const settle = (lenis: InstanceType<typeof Lenis>) => {
          if (settling || lastHash.length < 2) return
          const el = document.getElementById(decodeURIComponent(lastHash.slice(1)))
          if (!el) return
          settling = true
          lenis.scrollTo(el, { duration: 0.35, onComplete: () => (settling = false) })
        }
        setLenis(
          new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            anchors: { onComplete: settle },
            autoRaf: true,
          }),
        )
      })
    })
    return () => {
      cancelled = true
      document.removeEventListener('click', onClick, true)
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
