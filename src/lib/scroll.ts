import type Lenis from 'lenis'

/** Tiny shared registry so Lenis and (lazily loaded) ScrollTrigger can find each other in either load order. */
let lenis: Lenis | null = null
let scrollUpdate: (() => void) | null = null

export const getLenis = () => lenis

export function setLenis(instance: Lenis | null) {
  lenis = instance
  if (instance && scrollUpdate) instance.on('scroll', scrollUpdate)
}

export function setScrollUpdate(fn: () => void) {
  scrollUpdate = fn
  lenis?.on('scroll', fn)
}
