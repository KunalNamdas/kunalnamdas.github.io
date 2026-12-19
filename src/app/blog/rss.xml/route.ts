import { getPosts } from '@/lib/blog'
import { getCategory } from '@/data/blog'
import { absoluteUrl } from '@/lib/utils'

export const dynamic = 'force-static'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** RSS 2.0 feed of published posts. */
export async function GET() {
  const posts = await getPosts()
  const items = posts
    .map((p) => {
      const url = absoluteUrl(`/blog/${p.slug}`)
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(p.description)}</description>
      <category>${esc(getCategory(p.category)?.name ?? p.category)}</category>
      <pubDate>${new Date(`${p.published}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`
    })
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Zenforce cybersecurity blog</title>
    <link>${absoluteUrl('/blog')}</link>
    <atom:link href="${absoluteUrl('/blog/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>Penetration testing, AI security, cloud and compliance guides from the Zenforce team in Pune.</description>
    <language>en-in</language>
${items}
  </channel>
</rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
