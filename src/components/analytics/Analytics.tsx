'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { track, type AnalyticsEvent } from '@/lib/analytics'
import { analyticsConfigured, clearAnalyticsCookies, CONSENT_EVENT, GA4_ID, GTM_ID, readConsent, type Consent } from '@/lib/consent'

type W = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; __zfAnalytics?: boolean; __zfTagLoaded?: boolean }

/** Loads GTM (preferred) or GA4, with Consent Mode v2 defaults. Called only after opt-in. */
function load() {
  const w = window as W
  w.dataLayer = w.dataLayer || []
  if (!w.gtag) {
    w.gtag = function gtag() {
      // gtag expects the Arguments object itself
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments)
    }
  }
  if (!w.__zfTagLoaded) {
    w.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' })
    const s = document.createElement('script')
    s.async = true
    if (GTM_ID) {
      w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
      s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`
    } else {
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`
      w.gtag('js', new Date())
      w.gtag('config', GA4_ID)
    }
    document.head.appendChild(s)
    w.__zfTagLoaded = true
  } else {
    w.gtag('consent', 'update', { analytics_storage: 'granted' })
  }
  w.__zfAnalytics = true
}

function revoke() {
  const w = window as W
  if (w.__zfTagLoaded) w.gtag?.('consent', 'update', { analytics_storage: 'denied' })
  w.__zfAnalytics = false
  clearAnalyticsCookies()
}

/** What a click means, from data-event or the link itself (tel:, mailto:, wa.me). */
function eventFor(el: HTMLElement): AnalyticsEvent | null {
  const explicit = el.dataset.event as AnalyticsEvent | undefined
  if (explicit) return explicit
  const href = el.getAttribute('href') ?? ''
  if (href.startsWith('tel:')) return 'phone_click'
  if (href.startsWith('mailto:')) return 'email_click'
  if (href.includes('wa.me/')) return 'whatsapp_click'
  return null
}

/**
 * Consent-gated analytics plus one delegated click listener, so any element
 * with data-event="…" (and every tel:, mailto: and WhatsApp link) is tracked
 * without wiring each component.
 */
export function Analytics() {
  const pathname = usePathname()
  const first = useRef(true)

  useEffect(() => {
    if (!analyticsConfigured) return
    const apply = (c: Consent | null) => (c?.analytics ? load() : revoke())
    const c = readConsent()
    if (c?.analytics) load()
    const onConsent = (e: Event) => apply((e as CustomEvent<Consent>).detail)
    window.addEventListener(CONSENT_EVENT, onConsent)

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('[data-event], a[href^="tel:"], a[href^="mailto:"], a[href*="wa.me/"]')
      if (!el) return
      const ev = eventFor(el)
      if (!ev) return
      track(ev, {
        link_text: el.textContent?.replace(/\s+/g, ' ').trim().slice(0, 80) || el.getAttribute('aria-label') || undefined,
        link_url: el.getAttribute('href') ?? undefined,
        page_path: location.pathname,
      })
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent)
      document.removeEventListener('click', onClick, { capture: true })
    }
  }, [])

  // GTM: client-side navigations become virtual page views (GA4 direct uses enhanced measurement's history tracking).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const w = window as W
    if (!GTM_ID || !w.__zfAnalytics) return
    const t = setTimeout(() => w.dataLayer?.push({ event: 'virtual_page_view', page_path: pathname, page_title: document.title }), 60)
    return () => clearTimeout(t)
  }, [pathname])

  return null
}
