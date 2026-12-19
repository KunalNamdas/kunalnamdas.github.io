import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { routes, type SitemapGroup } from '@/config/routes'
import { searchIndex } from '@/lib/site-search'
import { pageMetadata } from '@/lib/seo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { GridBackground } from '@/components/backgrounds/Backgrounds'
import { getPosts } from '@/lib/blog'

export const metadata: Metadata = pageMetadata({
  title: 'Sitemap: Every Page | Kunal Namdas',
  description: 'The full HTML sitemap of Kunal Namdas: AI & LLM security, AI red teaming, red teaming and pentesting services, case studies, research, blog and about pages.',
  path: '/sitemap',
  ogImage: '/og/sitemap.png',
})

const groupNames: Record<SitemapGroup, string> = {
  services: 'AI security and offensive security',
  'case-studies': 'Case studies',
  blog: 'Blog',
  pages: 'About, research and legal',
}
const order: SitemapGroup[] = ['services', 'case-studies', 'blog', 'pages']

const humanize = (path: string) => {
  const last = path.split('/').filter(Boolean).at(-1) ?? 'Home'
  const s = last.replace(/-/g, ' ')
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export default async function Page() {
  const labels = new Map(searchIndex.map((i) => [i.href, i.title]))
  for (const p of await getPosts()) labels.set(`/blog/${p.slug}`, p.title)
  labels.set('/', 'Home')
  const label = (p: string) => labels.get(p) ?? humanize(p)

  return (
    <>
      <section aria-labelledby="page-title" className="relative overflow-hidden pt-[var(--header-h)]">
        <GridBackground />
        <div className="container-site relative pt-8 pb-12 md:pt-12">
          <Breadcrumbs items={[{ name: 'Sitemap', path: '/sitemap' }]} />
          <h1 id="page-title" className="mt-8 text-[2.3rem] leading-[1.05] font-bold tracking-[-0.025em] sm:text-5xl">
            Sitemap
          </h1>
          <p className="mt-5 max-w-2xl text-text-1">
            Every page on this site, grouped by section. Search engines can use the <a href="/sitemap.xml" className="text-red-400 underline decoration-red-400/40 underline-offset-2 hover:decoration-red-400">XML sitemap</a>.
          </p>
        </div>
      </section>
      <section aria-label="All pages" className="border-t border-line py-14">
        <div className="container-site columns-1 gap-10 md:columns-2 xl:columns-3">
          {order.map((g) => {
            const list = routes.filter((r) => r.group === g)
            if (!list.length) return null
            return (
              <div key={g} className="mb-10 break-inside-avoid">
                <h2 className="font-mono text-xs tracking-[0.2em] text-red-400 uppercase">
                  {groupNames[g]} <span className="text-text-2">({list.length})</span>
                </h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {list.map((r) => (
                    <li key={r.path}>
                      <Link href={r.path} className="text-text-1 hover:text-red-400">
                        {label(r.path)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
