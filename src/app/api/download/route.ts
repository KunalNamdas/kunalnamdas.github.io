import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { downloadLeadSchema } from '@/lib/lead-schema'
import { downloads } from '@/lib/downloads'
import { rateLimit } from '@/lib/rate-limit'
import { deliverLead, deliveryConfigured } from '@/lib/mail'
import { verifyTurnstile } from '@/lib/turnstile'
import { clientIp, readJson, sameOrigin } from '@/lib/request'

/**
 * Gated download: validates name / work email / company, records the lead,
 * then returns the build-time PDF in the response body. The files live in
 * .generated/downloads (never under /public), so there is no direct URL.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 })

  const ip = clientIp(req)
  const rl = await rateLimit(`download:${ip}`, 10)
  if (!rl.ok) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429, headers: { 'Retry-After': String(rl.retryAfter) } })
  }

  let body: unknown
  try {
    body = await readJson(req)
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }

  const parsed = downloadLeadSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'validation', issues: parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })) }, { status: 422 })
  }
  const lead = parsed.data
  if (!lead.website && !(await verifyTurnstile(lead.turnstileToken, ip))) {
    return NextResponse.json({ ok: false, error: 'captcha' }, { status: 403 })
  }
  const asset = downloads[lead.asset]

  let file: Buffer
  try {
    file = await readFile(path.join(process.cwd(), '.generated', 'downloads', asset.file))
  } catch {
    console.error(`[download] missing ${asset.file}: run "node scripts/build-pdfs.mjs"`)
    return NextResponse.json({ ok: false, error: 'unavailable' }, { status: 503 })
  }

  // Honeypot filled: serve nothing useful to the CRM, but don't tip off the bot.
  if (!lead.website) {
    if (deliveryConfigured()) {
      try {
        await deliverLead({ form: 'download', name: lead.name, email: lead.email, company: lead.company, topic: `Download: ${asset.title}`, page: lead.page, ip, receivedAt: new Date().toISOString() })
      } catch (e) {
        // The visitor still gets the file; the failure is logged for follow-up.
        console.error('[download] lead delivery failed', e instanceof Error ? e.message : e)
      }
    } else {
      console.warn('[download] lead delivery not configured (set LEAD_WEBHOOK_URL or RESEND_*); lead not stored')
    }
  }

  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${asset.file}"`,
      'Content-Length': String(file.byteLength),
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  })
}
