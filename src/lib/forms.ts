import { site } from '@/config/site'

/**
 * Form delivery for a static site (GitHub Pages has no server).
 * Submissions go through FormSubmit (formsubmit.co), which emails them to
 * site.email.general. The first submission triggers a one-time "Activate
 * form" email to that inbox; after one click, every submission arrives.
 */
export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${site.email.general}`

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

/**
 * Send a lead. `fields` become rows in the email (keys are shown as labels).
 * `email` becomes the reply-to, so replying to the email answers the visitor.
 */
export async function sendLead(
  subject: string,
  fields: Record<string, string>,
  honeypot = '',
): Promise<LeadResult> {
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        _honey: honeypot,
        Page: typeof window !== 'undefined' ? window.location.href : '',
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
