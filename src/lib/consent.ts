/**
 * Cookie consent (DPDP / GDPR friendly): analytics stays off until the visitor
 * opts in. The choice lives in localStorage, never in a cookie.
 */
export type Consent = { v: 1; analytics: boolean; ts: string }

const KEY = 'zf-consent'
export const CONSENT_EVENT = 'zf:consent'
export const CONSENT_OPEN_EVENT = 'zf:consent-open'

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || ''
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || ''
/** The banner only exists when there is something to consent to. */
export const analyticsConfigured = Boolean(GTM_ID || GA4_ID)

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const c = JSON.parse(raw) as Consent
    return c.v === 1 && typeof c.analytics === 'boolean' ? c : null
  } catch {
    return null
  }
}

export function writeConsent(analytics: boolean) {
  const c: Consent = { v: 1, analytics, ts: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(c))
  } catch {}
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: c }))
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))
}

/** Removes Google Analytics cookies after consent is withdrawn. */
export function clearAnalyticsCookies() {
  const host = location.hostname
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0]!.trim())) {
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) continue
    for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`
  }
}
