import { routes, sitemapGroups, type SitemapGroup } from '@/config/routes'
import { absoluteUrl } from '@/lib/utils'

export const dynamic = 'force-static'

export const dynamicParams = false

export function generateStaticParams() {
  return sitemapGroups.map((g) => ({ group: `${g}.xml` }))
}

export async function GET(_req: Request, ctx: { params: Promise<{ group: string }> }) {
  const { group } = await ctx.params
  const name = group.replace(/\.xml$/, '') as SitemapGroup
  const entries = routes.filter((r) => r.group === name)
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (r) =>
      `  <url><loc>${absoluteUrl(r.path)}</loc><lastmod>${r.lastModified}</lastmod>${
        r.changeFrequency ? `<changefreq>${r.changeFrequency}</changefreq>` : ''
      }${r.priority != null ? `<priority>${r.priority.toFixed(1)}</priority>` : ''}</url>`,
  )
  .join('\n')}
</urlset>`
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
