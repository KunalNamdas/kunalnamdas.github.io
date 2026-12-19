import { NextResponse } from 'next/server'
import { enquirySchema, quoteLeadSchema, shortLeadSchema } from '@/lib/lead-schema'
import { rateLimit } from '@/lib/rate-limit'
import { deliverLead, deliveryConfigured, type LeadPayload } from '@/lib/mail'
import { verifyTurnstile } from '@/lib/turnstile'
import { clientIp, readJson, sameOrigin } from '@/lib/request'

const json = (body: Record<string, unknown>, status = 200, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })

/**
 * Every form posts here. Order of checks: same origin → rate limit → size cap
 * → schema validation → honeypot → Turnstile (if configured) → delivery.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ ok: false, error: 'forbidden' }, 403)

  const ip = clientIp(req)
  const rl = await rateLimit(`lead:${ip}`)
  if (!rl.ok) return json({ ok: false, error: 'rate_limited' }, 429, { 'Retry-After': String(rl.retryAfter) })

  let body: unknown
  try {
    body = await readJson(req)
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400)
  }

  const form = (body as { form?: unknown } | null)?.form
  const parsed = form === 'quote' ? quoteLeadSchema.safeParse(body) : form === 'enquiry' ? enquirySchema.safeParse(body) : shortLeadSchema.safeParse(body)
  if (!parsed.success) {
    return json({ ok: false, error: 'validation', issues: parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })) }, 422)
  }
  const data = parsed.data

  // Honeypot filled → pretend success, drop silently
  if (data.website) return json({ ok: true })

  if (!(await verifyTurnstile(data.turnstileToken, ip))) return json({ ok: false, error: 'captcha' }, 403)

  if (!deliveryConfigured()) {
    console.warn('[lead] delivery not configured (set LEAD_WEBHOOK_URL, RESEND_* or SMTP_*)')
    return json({ ok: false, error: 'not_configured' }, 503)
  }

  const base = { name: data.name, email: data.email, page: data.page, ip, receivedAt: new Date().toISOString() }
  let lead: LeadPayload
  if (data.form === 'quote') {
    lead = {
      ...base,
      form: 'quote',
      company: data.company,
      service: data.services.join(', '),
      message: data.message,
      details: {
        'Approximate size': data.scopeSize,
        Environment: data.environment,
        ...(data.drivers.length && { 'Why now': data.drivers.join(', ') }),
        ...(data.scopeNotes && { 'Scope notes': data.scopeNotes }),
        Timeline: data.timeline,
        ...(data.deadline && { Deadline: data.deadline }),
        ...(data.role && { Role: data.role }),
        ...(data.phone && { Phone: data.phone }),
        Country: data.country,
        Consent: 'Accepted privacy policy',
      },
    }
  } else if (data.form === 'enquiry') {
    lead = { ...base, form: 'enquiry', topic: data.topic, company: data.company || undefined, message: data.message }
  } else {
    lead = { ...base, form: data.form ?? 'short', service: data.service, message: data.message }
  }

  try {
    await deliverLead(lead)
    return json({ ok: true })
  } catch (e) {
    console.error('[lead] delivery failed', e instanceof Error ? e.message : e)
    return json({ ok: false, error: 'delivery_failed' }, 502)
  }
}
