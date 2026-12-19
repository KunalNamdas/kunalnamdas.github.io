import { inbox, site } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'

/**
 * RFC 9116 security.txt. Generated at build time; Expires is set 180 days
 * after the build, so a deploy at least every six months keeps it valid.
 * Set site.email.security to a dedicated inbox before launch.
 */
export const dynamic = 'force-static'

export function GET() {
  const expires = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)
  expires.setUTCHours(0, 0, 0, 0)
  const d = site.disclosure
  const lines = [
    `Contact: mailto:${inbox.security}`,
    `Expires: ${expires.toISOString().replace('.000Z', 'Z')}`,
    ...(d.pgpKeyUrl ? [`Encryption: ${d.pgpKeyUrl}`] : []),
    ...(d.acknowledgements.length ? [`Acknowledgments: ${absoluteUrl('/responsible-disclosure#thanks')}`] : []),
    'Preferred-Languages: en',
    `Canonical: ${absoluteUrl('/.well-known/security.txt')}`,
    `Policy: ${absoluteUrl('/responsible-disclosure')}`,
    `Hiring: ${absoluteUrl('/careers')}`,
  ]
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  })
}
