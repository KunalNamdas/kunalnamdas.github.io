'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/**
 * Hydration-safe reduced-motion flag. It is false during SSR and hydration, so the
 * first client render matches the server HTML. React then re-renders with the real value.
 * Use it wherever the flag changes rendered markup or text. Motion's own
 * useReducedMotion reads the media query on the first client render, which breaks
 * hydration (React error #418).
 */
export function useReducedMotionSafe(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
}
