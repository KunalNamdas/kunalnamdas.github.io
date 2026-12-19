'use client'

import { analyticsConfigured, openConsentSettings } from '@/lib/consent'

/** "Change cookie settings" button for the cookie policy page. */
export function CookieSettingsInline() {
  if (!analyticsConfigured) {
    return <p className="mt-4 rounded-xl border border-line bg-bg-1 p-4 text-sm">Analytics is not enabled on this site at the moment, so no optional cookies are set and there is nothing to change.</p>
  }
  return (
    <button type="button" onClick={openConsentSettings} className="mt-5 inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-sm font-semibold text-text-0 hover:bg-bg-3">
      Change cookie settings
    </button>
  )
}
