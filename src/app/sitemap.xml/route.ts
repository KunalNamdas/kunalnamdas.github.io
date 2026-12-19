import { routes, sitemapGroups } from '@/config/routes'
import { absoluteUrl } from '@/lib/utils'

export const dynamic = 'force-static'

/** Sitemap index → one child sitemap per content group (only non-empty groups). */
export function GET() {
  const groups = sitemapGroups.filter((g) => routes.some((r) => r.group === g))
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${groups
  .map((g) => {
    const last = routes
      .filter((r) => r.group === g)
      .map((r) => r.lastModified)
      .sort()
      .at(-1)
    return `  <sitemap><loc>${absoluteUrl(`/sitemaps/${g}.xml`)}</loc>${last ? `<lastmod>${last}</lastmod>` : ''}</sitemap>`
  })
  .join('\n')}
</sitemapindex>`
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
