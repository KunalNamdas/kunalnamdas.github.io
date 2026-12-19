/** Helpers shared by the form API routes. Server only. */

/** Rejects cross-site form posts (CSRF): the Origin header, when sent, must match the host. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get('origin')
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host')
  if (!origin || !host) return true
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

/** Client IP as reported by the hosting proxy. */
export function clientIp(req: Request): string {
  const candidates = [req.headers.get('cf-connecting-ip'), req.headers.get('x-forwarded-for')?.split(',')[0], req.headers.get('x-real-ip')]
  return candidates.map((v) => v?.trim()).find(Boolean) ?? 'unknown'
}

/** Reads a JSON body with a size cap, so a huge payload can't tie up the function. */
export async function readJson(req: Request, maxBytes = 16_384): Promise<unknown> {
  const len = Number(req.headers.get('content-length') ?? 0)
  if (len > maxBytes) throw new Error('too_large')
  const text = await req.text()
  if (text.length > maxBytes) throw new Error('too_large')
  return JSON.parse(text)
}
