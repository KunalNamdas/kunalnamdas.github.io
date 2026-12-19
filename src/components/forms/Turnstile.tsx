'use client'

import { useEffect, useRef } from 'react'

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''
/** True when the optional Cloudflare Turnstile check is configured. */
export const turnstileOn = Boolean(SITE_KEY)

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  reset: (id: string) => void
  remove: (id: string) => void
}
declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

let loader: Promise<void> | undefined
function loadScript() {
  loader ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => {
      loader = undefined
      reject(new Error('turnstile failed to load'))
    }
    document.head.appendChild(s)
  })
  return loader
}

/**
 * Cloudflare Turnstile widget. Renders nothing unless
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. Bump `resetKey` after a failed
 * submit: tokens are single-use.
 */
export function Turnstile({ onToken, action, resetKey = 0 }: { onToken: (token: string) => void; action?: string; resetKey?: number }) {
  const el = useRef<HTMLDivElement>(null)
  const widget = useRef<string | undefined>(undefined)
  const cb = useRef(onToken)
  useEffect(() => {
    cb.current = onToken
  })

  useEffect(() => {
    if (!SITE_KEY) return
    let cancelled = false
    loadScript()
      .then(() => {
        if (cancelled || !el.current || !window.turnstile) return
        widget.current = window.turnstile.render(el.current, {
          sitekey: SITE_KEY,
          theme: 'dark',
          action,
          callback: (t: string) => cb.current(t),
          'expired-callback': () => cb.current(''),
          'error-callback': () => cb.current(''),
        })
      })
      .catch(() => cb.current(''))
    return () => {
      cancelled = true
      if (widget.current) window.turnstile?.remove(widget.current)
      widget.current = undefined
    }
  }, [action])

  useEffect(() => {
    if (resetKey && widget.current) {
      window.turnstile?.reset(widget.current)
      cb.current('')
    }
  }, [resetKey])

  if (!SITE_KEY) return null
  return <div ref={el} className="min-h-[65px]" />
}
