'use client'

import { useEffect, useRef, type RefObject } from 'react'
import { setScrollUpdate } from './scroll'

/**
 * GSAP is never in the initial bundle. It loads the first time a section that
 * uses it comes near the viewport, then stays cached for the session.
 */
export type GsapModules = {
  gsap: typeof import('gsap').gsap
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger
}

let core: Promise<GsapModules> | null = null
let split: Promise<typeof import('gsap/SplitText').SplitText> | null = null

export function loadGsap(): Promise<GsapModules> {
  core ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger)
    setScrollUpdate(st.ScrollTrigger.update)
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger }
  })
  return core
}

export function loadSplitText() {
  split ??= Promise.all([loadGsap(), import('gsap/SplitText')]).then(([{ gsap }, s]) => {
    gsap.registerPlugin(s.SplitText)
    return s.SplitText
  })
  return split
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Run a GSAP setup scoped to `scope` once it is within `rootMargin` of the viewport.
 * Everything created inside is reverted on unmount (gsap.context). The setup may
 * return a cleanup function.
 */
export function useLazyGsap<T = undefined>(
  scope: RefObject<HTMLElement | null>,
  setup: (m: GsapModules, extra: T) => void | (() => void),
  { rootMargin = '100% 0px', extra }: { rootMargin?: string; extra?: () => Promise<T> } = {},
) {
  const setupRef = useRef(setup)
  const extraRef = useRef(extra)
  useEffect(() => {
    setupRef.current = setup
    extraRef.current = extra
  })

  useEffect(() => {
    const el = scope.current
    if (!el) return
    let cancelled = false
    let ctx: { revert: () => void } | undefined
    const start = () => {
      const loadExtra = extraRef.current
      Promise.all([loadGsap(), loadExtra ? loadExtra() : Promise.resolve(undefined as T)]).then(([m, x]) => {
        if (cancelled || !scope.current) return
        ctx = m.gsap.context(() => setupRef.current(m, x), scope.current)
      })
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          start()
        }
      },
      { rootMargin },
    )
    io.observe(el)
    return () => {
      cancelled = true
      io.disconnect()
      ctx?.revert()
    }
  }, [scope, rootMargin])
}
