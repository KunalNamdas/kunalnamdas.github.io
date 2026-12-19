import { site } from '@/config/site'

/**
 * Form delivery for a static site (GitHub Pages has no server).
 *
 * Primary: a Google Apps Script web app in Kunal's own Google account
 * (scripts/gmail-form-mailer.gs). It emails the lead to Kunal and sends the
 * visitor a thank-you FROM kunaalnamdas@gmail.com as "Kunal Namdas".
 * Paste its Web app URL (…/exec) below.
 *
 * Fallback while the URL is empty: FormSubmit (formsubmit.co).
 */
export const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw8lufXbq9pMxjbUpjK8Kkt9iI7YE55Fsh9xm0CY-9HcMlq-m9Xx_spOO4qTF-A_H8WcA/exec'

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${site.email.general}`

/** Services a visitor can tick. Ids are stable; labels are what the email shows. */
export const serviceOptions = [
  { id: 'ai-llm', label: 'AI / LLM penetration testing' },
  { id: 'ai-red-team', label: 'AI red teaming' },
  { id: 'agentic-mcp', label: 'Agentic AI & MCP security' },
  { id: 'rag', label: 'RAG security' },
  { id: 'web', label: 'Web application pentest' },
  { id: 'api', label: 'API pentest (REST / GraphQL)' },
  { id: 'mobile', label: 'Mobile app pentest (Android / iOS)' },
  { id: 'network', label: 'Network pentest (external / internal)' },
  { id: 'cloud', label: 'Cloud pentest (AWS / Azure / GCP)' },
  { id: 'red-team', label: 'Red teaming / adversary simulation' },
  { id: 'code-review', label: 'Secure code review' },
  { id: 'vapt', label: 'VAPT / compliance (ISO 27001, SOC 2, PCI)' },
  { id: 'not-sure', label: 'Not sure yet: help me scope it' },
] as const

export type ServiceId = (typeof serviceOptions)[number]['id']

/** Which form service a sample report maps to (pre-ticked in the download form). */
export const reportService: Record<string, ServiceId> = {
  'ai-llm': 'ai-llm',
  'web-application': 'web',
  api: 'api',
  network: 'network',
  cloud: 'cloud',
  'red-team': 'red-team',
  mobile: 'mobile',
}

export type LeadResult = { ok: true } | { ok: false; reason: 'network' | 'rejected'; message?: string }

export type LeadMeta = { kind: 'enquiry' | 'download'; name: string; report?: string }

/**
 * Send a lead. `fields` become rows in the email (keys are shown as labels).
 * `fields.email` becomes the reply-to, so replying to the email answers the visitor.
 */
export async function sendLead(
  subject: string,
  fields: Record<string, string>,
  honeypot: string,
  meta: LeadMeta,
): Promise<LeadResult> {
  const page = typeof window !== 'undefined' ? window.location.href : ''
  try {
    const res = APPS_SCRIPT_URL
      ? // text/plain keeps this a "simple" request (no CORS preflight, which Apps Script cannot answer)
        await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          keepalive: true, // finishes even if the visitor leaves the page
          body: JSON.stringify({
            subject,
            email: fields.email,
            botcheck: honeypot,
            ...meta,
            fields: { ...fields, Page: page },
          }),
        })
      : await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...fields,
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
            _honey: honeypot,
            Page: page,
          }),
        })
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string }
    if (res.ok && String(data.success) === 'true') return { ok: true }
    return { ok: false, reason: 'rejected', message: data.message }
  } catch {
    return { ok: false, reason: 'network' }
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
