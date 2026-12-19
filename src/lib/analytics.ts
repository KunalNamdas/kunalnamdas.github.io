import { GA4_ID, GTM_ID } from './consent'

/**
 * Analytics events (spec section 12). Events reach GTM (dataLayer) or GA4
 * (gtag) only after the visitor accepts analytics cookies; before that, and
 * when no ID is configured, track() does nothing.
 *
 * GA4: mark `generate_lead` as a key event (conversion). It fires on /thank-you.
 */
export type AnalyticsEvent =
  | 'cta_click'
  | 'form_start'
  | 'form_step'
  | 'form_submit'
  | 'form_error'
  | 'generate_lead'
  | 'report_download'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'calendar_open'
  | 'calendar_booked'
  | 'exit_intent_shown'
  | 'exit_intent_dismissed'
  | 'share'
  | 'search_404'

type W = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; __zfAnalytics?: boolean }

export function track(event: AnalyticsEvent, params: Record<string, string | number | boolean | undefined> = {}) {
  if (typeof window === 'undefined') return
  const w = window as W
  if (!w.__zfAnalytics) return
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined))
  if (GTM_ID) w.dataLayer?.push({ event, ...clean })
  else if (GA4_ID) w.gtag?.('event', event, clean)
}

export const analyticsIds = { GTM_ID, GA4_ID }
