'use client'

import { site } from '@/config/site'
import { Icon } from '@/components/ui/Icon'

export const LEAD_PENDING = 'zf-lead-pending'

export type SubmitStatus = 'idle' | 'sending' | 'error' | 'not_configured' | 'rate_limited' | 'captcha'

/** POSTs a form to /api/lead and maps the API's error codes to UI states. */
export async function postLead(body: Record<string, unknown>): Promise<'ok' | Exclude<SubmitStatus, 'idle' | 'sending'>> {
  try {
    const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (res.ok) {
      // Lets /thank-you fire the conversion once, and only after a real submission.
      try {
        sessionStorage.setItem(LEAD_PENDING, String(body.form ?? 'short'))
      } catch {}
      return 'ok'
    }
    const j = (await res.json().catch(() => ({}))) as { error?: string }
    if (j.error === 'not_configured' || j.error === 'rate_limited' || j.error === 'captcha') return j.error
    return 'error'
  } catch {
    return 'error'
  }
}

/** Where a successful form goes: the thank-you page fires the GA4 conversion. */
export function thankYouUrl(form: string, extra: Record<string, string> = {}) {
  return `/thank-you?${new URLSearchParams({ form, ...extra }).toString()}`
}

export function SubmitAlert({ status }: { status: SubmitStatus }) {
  const mail = (
    <a href={`mailto:${site.email.sales}`} className="underline">
      {site.email.sales}
    </a>
  )
  if (status === 'not_configured')
    return (
      <p role="alert" className="text-sm text-warning">
        Our form isn’t connected yet. Please email us at {mail} and we’ll reply the same day.
      </p>
    )
  if (status === 'rate_limited')
    return (
      <p role="alert" className="text-sm text-warning">
        Too many attempts from your network. Please try again in a few minutes, or email {mail}.
      </p>
    )
  if (status === 'captcha')
    return (
      <p role="alert" className="text-sm text-warning">
        Please complete the security check above and try again.
      </p>
    )
  if (status === 'error')
    return (
      <p role="alert" className="text-sm text-red-400">
        Something went wrong. Please try again, or email {mail}.
      </p>
    )
  return null
}

/** Trust line near every form (spec 12). */
export function TrustLine() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-2">
      {site.promises.ndaBeforeScoping && (
        <li className="flex items-center gap-1.5">
          <Icon name="lock" className="h-3.5 w-3.5" />
          NDA before scoping
        </li>
      )}
      <li className="flex items-center gap-1.5">
        <Icon name="bolt" className="h-3.5 w-3.5" />
        Reply within {site.promises.replyWithinBusinessHours} business hours
      </li>
      <li className="flex items-center gap-1.5">
        <Icon name="check" className="h-3.5 w-3.5" />
        No spam
      </li>
    </ul>
  )
}

/** Hidden honeypot field: bots fill it, people never see it. */
export function Honeypot({ id, inputRef }: { id: string; inputRef?: React.Ref<HTMLInputElement> }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={id}>Website</label>
      <input id={id} name="website" ref={inputRef} tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  )
}
