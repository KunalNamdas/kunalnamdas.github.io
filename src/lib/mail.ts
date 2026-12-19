import { createHmac } from 'node:crypto'

/**
 * Lead delivery. Every configured channel receives each lead:
 *  • LEAD_WEBHOOK_URL: JSON POST to a CRM / Google Sheet / Zapier hook,
 *    signed with HMAC-SHA256 when LEAD_WEBHOOK_SECRET is set.
 *  • Email via Resend (RESEND_API_KEY) or SMTP (SMTP_HOST…), to LEAD_TO_EMAIL.
 * Throws only if every configured channel fails.
 */

/** Any form submission: short lead, quote, enquiry, gated download or estimator request. */
export type LeadPayload = {
  /** Which form sent it: short, quote, enquiry, download, estimator */
  form: string
  name: string
  email: string
  service?: string
  company?: string
  /** What triggered the lead, e.g. the downloaded asset */
  topic?: string
  message?: string
  /** Structured answers (quote form steps), forwarded as-is to the webhook */
  details?: Record<string, string>
  page?: string
  ip?: string
  receivedAt: string
}

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
/** Header values must never carry line breaks (header injection). */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 180)

const emailConfigured = () => Boolean(process.env.LEAD_TO_EMAIL && process.env.LEAD_FROM_EMAIL && (process.env.RESEND_API_KEY || process.env.SMTP_HOST))

export function deliveryConfigured(): boolean {
  return Boolean(process.env.LEAD_WEBHOOK_URL) || emailConfigured()
}

function rows(lead: LeadPayload): [string, string][] {
  const base: [string, string | undefined][] = [
    ['Form', lead.form],
    ['Name', lead.name],
    ['Email', lead.email],
    ['Company', lead.company],
    ['Service', lead.service],
    ['Topic', lead.topic],
    ...Object.entries(lead.details ?? {}),
    ['Message', lead.message],
    ['Page', lead.page],
    ['Received', lead.receivedAt],
  ]
  return base.filter((r): r is [string, string] => Boolean(r[1]))
}

function renderEmail(lead: LeadPayload) {
  const r = rows(lead)
  const subject = oneLine(`New ${lead.form} lead: ${lead.topic ?? lead.service ?? 'enquiry'} · ${lead.name}${lead.company ? ` (${lead.company})` : ''}`)
  const html = `<!doctype html><html><body style="font-family:system-ui,sans-serif;color:#111">
<h2 style="margin:0 0 12px">New lead from gozenforce.com</h2>
<table cellpadding="6" style="border-collapse:collapse;font-size:14px">${r
    .map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;vertical-align:top"><b>${escape(k)}</b></td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escape(v)}</td></tr>`)
    .join('')}</table>
<p style="font-size:12px;color:#666">Reply to this email to answer ${escape(lead.name)} directly.</p></body></html>`
  const text = r.map(([k, v]) => `${k}: ${v}`).join('\n')
  return { subject, html, text }
}

async function sendWebhook(lead: LeadPayload) {
  const body = JSON.stringify({ ...lead, source: 'gozenforce.com' })
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (process.env.LEAD_WEBHOOK_SECRET) {
    headers['X-Zenforce-Signature'] = `sha256=${createHmac('sha256', process.env.LEAD_WEBHOOK_SECRET).update(body).digest('hex')}`
  }
  const r = await fetch(process.env.LEAD_WEBHOOK_URL!, { method: 'POST', headers, body, signal: AbortSignal.timeout(8000) })
  if (!r.ok) throw new Error(`webhook ${r.status}`)
}

async function sendResend(lead: LeadPayload) {
  const { subject, html, text } = renderEmail(lead)
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL,
      to: process.env.LEAD_TO_EMAIL!.split(',').map((s) => s.trim()),
      reply_to: lead.email,
      subject,
      html,
      text,
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!r.ok) throw new Error(`resend ${r.status}`)
}

type Transport = { sendMail: (m: Record<string, unknown>) => Promise<unknown> }
let smtp: Promise<Transport> | undefined

async function sendSmtp(lead: LeadPayload) {
  smtp ??= import('nodemailer').then(({ default: nodemailer }) => {
    const port = Number(process.env.SMTP_PORT ?? 587)
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
      disableFileAccess: true,
      disableUrlAccess: true,
    }) as Transport
  })
  const { subject, html, text } = renderEmail(lead)
  await (await smtp).sendMail({
    from: process.env.LEAD_FROM_EMAIL,
    to: process.env.LEAD_TO_EMAIL,
    replyTo: lead.email,
    subject,
    html,
    text,
  })
}

export async function deliverLead(lead: LeadPayload) {
  const tasks: Promise<unknown>[] = []
  if (process.env.LEAD_WEBHOOK_URL) tasks.push(sendWebhook(lead))
  if (emailConfigured()) tasks.push(process.env.RESEND_API_KEY ? sendResend(lead) : sendSmtp(lead))

  const results = await Promise.allSettled(tasks)
  results.forEach((r) => r.status === 'rejected' && console.error('[lead] channel failed', r.reason instanceof Error ? r.reason.message : r.reason))
  if (results.length && results.every((r) => r.status === 'rejected')) throw new Error('All lead delivery channels failed')
}
