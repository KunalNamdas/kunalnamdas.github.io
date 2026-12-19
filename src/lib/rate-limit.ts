/**
 * Per-key rate limiter.
 *
 * With UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN set, counts live in
 * Redis (fixed window, shared by every serverless instance). Without them, or
 * if Redis is unreachable, an in-memory sliding window is used per instance.
 */
const hits = new Map<string, number[]>()

function memory(key: string, limit: number, windowMs: number) {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= limit) {
    hits.set(key, recent)
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - recent[0]!)) / 1000) }
  }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k)
  return { ok: true, retryAfter: 0 }
}

async function redis(key: string, limit: number, windowMs: number, url: string, token: string) {
  const bucket = Math.floor(Date.now() / windowMs)
  const k = `zf:rl:${key}:${bucket}`
  const res = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify([
      ['INCR', k],
      ['PEXPIRE', k, String(windowMs)],
    ]),
    signal: AbortSignal.timeout(2000),
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`upstash ${res.status}`)
  const [first] = (await res.json()) as { result?: number }[]
  const count = Number(first?.result ?? 0)
  const retryAfter = Math.ceil(((bucket + 1) * windowMs - Date.now()) / 1000)
  return count > limit ? { ok: false, retryAfter } : { ok: true, retryAfter: 0 }
}

export async function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000): Promise<{ ok: boolean; retryAfter: number }> {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (url && token) {
    try {
      return await redis(key, limit, windowMs, url, token)
    } catch (e) {
      console.error('[rate-limit] redis unavailable, using memory', e instanceof Error ? e.message : e)
    }
  }
  return memory(key, limit, windowMs)
}
