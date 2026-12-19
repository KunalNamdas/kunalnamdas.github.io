/**
 * Cloudflare Turnstile (optional). Enforced only when BOTH keys are set, so a
 * half-finished setup can never lock every visitor out of the forms.
 */
export const turnstileEnabled = () => Boolean(process.env.TURNSTILE_SECRET_KEY && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)

export async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret || !turnstileEnabled()) return true
  if (!token) return false
  try {
    const body = new FormData()
    body.append('secret', secret)
    body.append('response', token)
    if (ip !== 'unknown') body.append('remoteip', ip)
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(5000) })
    const json = (await res.json()) as { success?: boolean }
    return json.success === true
  } catch (e) {
    console.error('[turnstile] verification failed', e instanceof Error ? e.message : e)
    return false
  }
}
