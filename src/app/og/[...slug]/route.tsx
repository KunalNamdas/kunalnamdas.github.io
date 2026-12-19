import { renderCover, renderOg } from '@/lib/og'
import { blogCategories, getCategory } from '@/data/blog'
import { getPosts } from '@/lib/blog'
import { services } from '@/data/services'
import { getCaseStudies, getFieldNotes } from '@/lib/content'
import { sampleReports, reportPath } from '@/data/sample-reports'

/**
 * Static OG images for content pages. Next.js does not allow opengraph-image
 * files inside catch-all segments, so pages reference /og/<path>.png. The .png
 * suffix keeps every image a file (never a folder) in the static export.
 */
export const dynamic = 'force-static'
export const dynamicParams = false

type Entry = { title: string; category: string; cover?: { icon: string; accent: string; meta: string } }

const hubs: Record<string, Entry> = {
  '/home': { title: 'Securing AI. Simulating adversaries. Strengthening digital defenses.', category: 'AI & LLM security · Red teaming · Pentesting' },
  '/ai-security': { title: 'AI and LLM security testing for chatbots, agents, RAG and MCP', category: 'AI security' },
  '/cybersecurity': { title: 'Offensive security: red teaming and penetration testing', category: 'Offensive security' },
  '/case-studies': { title: 'Security case studies from the attacker’s side', category: 'Case studies' },
  '/resources': { title: 'Free security research and resources', category: 'Research' },
  '/resources/sample-security-report': { title: 'Sample VAPT reports for AI, web, API, network, cloud, red team and mobile', category: 'Research · Sample reports' },
  '/resources/security-checklists': { title: 'Free LLM, web, API and cloud security checklists', category: 'Research · Checklists' },
  '/resources/field-notes': { title: 'Breach analysis field notes from real attacks', category: 'Research · Field notes' },
  '/blog': { title: 'AI security and offensive security writing', category: 'Blog' },
  '/glossary': { title: 'AI security and cybersecurity glossary in plain English', category: 'Glossary' },
  '/about': { title: 'Kunal Namdas: breaking AI systems before attackers do', category: 'About' },
  '/methodology': { title: 'How I test: from scoping to verified fixes', category: 'Methodology' },
  '/experience': { title: 'From computer engineering to breaking AI systems', category: 'Experience & skills' },
  '/projects': { title: 'Open-source AI security research and offensive tools', category: 'Projects · GitHub' },
  '/research': { title: 'AI security research, attack chains and breach analysis', category: 'Research' },
  '/contact': { title: 'Let’s talk about securing your AI and infrastructure', category: 'Contact' },
  '/privacy': { title: 'No cookies, no tracking, no data sold', category: 'Privacy policy' },
  '/disclaimer': { title: 'What this website’s content is, and is not', category: 'Disclaimer' },
  '/responsible-disclosure': { title: 'Found a vulnerability on this site? Tell me safely.', category: 'Responsible disclosure' },
  '/sitemap': { title: 'Every page on kunalnamdas.github.io, in one place', category: 'Sitemap' },
}

let cache: Promise<Map<string, Entry>> | undefined
function entries() {
  cache ??= (async () => {
    const [cases, notes, posts] = await Promise.all([getCaseStudies(), getFieldNotes(), getPosts()])
    return new Map<string, Entry>([
      ...services.map((s) => [s.path, { title: s.meta.ogTitle ?? s.hero.title, category: s.category }] as const),
      ...cases.map((c) => [`/case-studies/${c.slug}`, { title: c.title, category: `Illustrative case study · ${c.industry}` }] as const),
      ...notes.map((n) => [`/resources/field-notes/${n.slug}`, { title: n.title, category: `Field note · ${n.incidentDate}` }] as const),
      ...posts.map((p) => {
        const c = getCategory(p.category)!
        return [`/blog/${p.slug}`, { title: p.title, category: c.name, cover: { icon: c.icon, accent: c.accent, meta: `${p.readingMinutes} min read · kunalnamdas.github.io/blog` } }] as const
      }),
      ...blogCategories.map((c) => [`/blog/category/${c.slug}`, { title: c.h1, category: `Blog · ${c.name}` }] as const),
      ...sampleReports.map((r) => [reportPath(r.slug), { title: r.seoTitle, category: `Sample report · ${r.service}` }] as const),
      ...Object.entries(hubs),
    ])
  })()
  return cache
}

export async function generateStaticParams() {
  return [...(await entries()).keys()].map((p) => ({ slug: `${p.slice(1)}.png`.split('/') }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const entry = (await entries()).get('/' + slug.join('/').replace(/\.png$/, ''))
  if (!entry) return new Response('Not found', { status: 404 })
  return entry.cover ? renderCover({ title: entry.title, category: entry.category, ...entry.cover }) : renderOg(entry)
}
