'use client'

import { useEffect, useId, useState } from 'react'
import Link from '@/components/ui/SiteLink'
import { analyticsConfigured, CONSENT_OPEN_EVENT, openConsentSettings, readConsent, writeConsent } from '@/lib/consent'
import { cn } from '@/lib/utils'

/**
 * Cookie banner (spec 12): rendered only when GTM/GA4 is configured. Reject is
 * as easy as accept, nothing loads before a choice, and the footer link
 * reopens it at any time.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const id = useId()

  useEffect(() => {
    if (!analyticsConfigured) return
    // Appear after first paint so the banner never becomes the LCP element.
    const t = setTimeout(() => {
      if (!readConsent()) setOpen(true)
    }, 1200)
    const reopen = () => {
      setAnalytics(readConsent()?.analytics ?? false)
      setDetails(true)
      setOpen(true)
    }
    window.addEventListener(CONSENT_OPEN_EVENT, reopen)
    return () => {
      clearTimeout(t)
      window.removeEventListener(CONSENT_OPEN_EVENT, reopen)
    }
  }, [])

  if (!analyticsConfigured || !open) return null

  const choose = (value: boolean) => {
    writeConsent(value)
    setOpen(false)
  }

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby={`${id}-t`}
      aria-describedby={`${id}-d`}
      className="fixed inset-x-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-[60] rounded-2xl border border-line-strong bg-bg-1/95 p-5 shadow-[0_30px_100px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl animate-[fade-in_.3s_ease-out] sm:left-4 sm:right-auto sm:w-[26rem] lg:bottom-4"
    >
      <h2 id={`${id}-t`} className="font-display text-base font-semibold text-text-0">Your privacy, your call</h2>
      <p id={`${id}-d`} className="mt-2 text-sm leading-relaxed text-text-1">
        We’d like to use Google Analytics to see which pages help visitors. It stays off unless you allow it. No advertising cookies, ever. Read the{' '}
        <Link href="/cookies" className="text-red-400 underline-offset-2 hover:underline">cookie policy</Link>.
      </p>

      {details && (
        <ul className="mt-4 divide-y divide-line rounded-xl border border-line text-sm">
          <li className="flex items-start justify-between gap-4 p-3">
            <span>
              <span className="block font-medium text-text-0">Essential</span>
              <span className="text-xs text-text-2">Remembers this choice and keeps forms secure.</span>
            </span>
            <span className="shrink-0 font-mono text-[0.65rem] tracking-wider text-text-2 uppercase">Always on</span>
          </li>
          <li className="flex items-start justify-between gap-4 p-3">
            <label htmlFor={`${id}-a`} className="cursor-pointer">
              <span className="block font-medium text-text-0">Analytics</span>
              <span className="text-xs text-text-2">Google Analytics 4: pages viewed, device type, approximate country.</span>
            </label>
            <button
              id={`${id}-a`}
              type="button"
              role="switch"
              aria-checked={analytics}
              onClick={() => setAnalytics((v) => !v)}
              className={cn('relative h-6 w-11 shrink-0 rounded-full border transition-colors', analytics ? 'border-red-500 bg-red-500' : 'border-line-strong bg-bg-3')}
            >
              <span className={cn('absolute top-0.5 left-0.5 h-4.5 w-4.5 rounded-full bg-white transition-transform', analytics && 'translate-x-5')} />
              <span className="sr-only">Allow analytics cookies</span>
            </button>
          </li>
        </ul>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2">
        {details ? (
          <button type="button" onClick={() => choose(analytics)} className="col-span-2 h-10 rounded-full bg-red-500 text-sm font-semibold text-white hover:bg-red-600">
            Save my choice
          </button>
        ) : (
          <>
            <button type="button" onClick={() => choose(false)} className="h-10 rounded-full border border-line-strong text-sm font-semibold text-text-0 hover:bg-bg-3">
              Reject
            </button>
            <button type="button" onClick={() => choose(true)} className="h-10 rounded-full bg-red-500 text-sm font-semibold text-white hover:bg-red-600">
              Accept analytics
            </button>
          </>
        )}
      </div>
      {!details && (
        <button type="button" onClick={() => setDetails(true)} className="mt-3 w-full text-center text-xs text-text-2 underline-offset-2 hover:text-text-0 hover:underline">
          Choose what to allow
        </button>
      )}
    </section>
  )
}

/** Footer list item that reopens the banner. Absent when no analytics is configured. */
export function CookieSettingsItem({ className }: { className?: string }) {
  if (!analyticsConfigured) return null
  return (
    <li>
      <button type="button" onClick={openConsentSettings} className={className}>
        Cookie settings
      </button>
    </li>
  )
}
