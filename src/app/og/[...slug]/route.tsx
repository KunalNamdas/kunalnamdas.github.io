import { renderCover, renderOg } from '@/lib/og'
import { blogCategories, getCategory } from '@/data/blog'
import { getPosts } from '@/lib/blog'
import { services } from '@/data/services'
import { compliance } from '@/data/compliance'
import { industryPages } from '@/data/industries'
import { locations } from '@/data/locations'
import { solutions } from '@/data/solutions'
import { getCaseStudies, getFieldNotes } from '@/lib/content'

/**
 * Static OG images for content pages. Next.js does not allow opengraph-image
 * files inside catch-all segments, so pages reference /og/<path>.
 */
export const dynamic = 'force-static'
export const dynamicParams = false

type Entry = { title: string; category: string; cover?: { icon: string; accent: string; meta: string } }

const hubs: Record<string, Entry> = {
  '/compliance': { title: 'Cybersecurity compliance services that end in audit-ready evidence', category: 'Compliance' },
  '/industries': { title: 'Cybersecurity by industry', category: 'Industries' },
  '/solutions': { title: 'Cybersecurity solutions for the problem in front of you', category: 'Solutions' },
  '/locations': { title: 'Based in Pune. Testing for clients across India and abroad.', category: 'Locations' },
  '/tools/framework-finder': { title: 'Compliance framework finder', category: 'Free tool' },
  '/case-studies': { title: 'Cybersecurity case studies from the attacker’s side', category: 'Case studies' },
  '/resources': { title: 'Free cybersecurity resources for teams that ship', category: 'Resources' },
  '/resources/sample-security-report': { title: 'Sample VAPT report: see exactly what you get', category: 'Resources · Sample report' },
  '/resources/security-checklists': { title: 'Security checklists your team can use today', category: 'Resources · Checklists' },
  '/resources/field-notes': { title: 'Breach analysis field notes from real attacks', category: 'Resources · Field notes' },
  '/blog': { title: 'Security writing from people who test for a living', category: 'Blog' },
  '/glossary': { title: 'Cybersecurity glossary in plain English', category: 'Glossary' },
  '/tools/vapt-cost-estimator': { title: 'VAPT cost estimator: see the effort before you talk to anyone', category: 'Free tool' },
  '/company/about': { title: 'An offensive security company that tests like attackers and explains like engineers', category: 'About Zenforce' },
  '/company/methodology': { title: 'Our penetration testing methodology, in seven steps', category: 'Methodology' },
  '/company/trust': { title: 'How we protect your data before, during and after testing', category: 'Trust & data handling' },
  '/pricing': { title: 'Penetration testing pricing that matches how you ship', category: 'Pricing' },
  '/careers': { title: 'Cybersecurity jobs in Pune for people who like to break things properly', category: 'Careers' },
  '/partners': { title: 'A cybersecurity partner program for firms your clients already trust', category: 'Partners' },
  '/contact': { title: 'Request a pentest quote in four short steps', category: 'Contact' },
  '/privacy': { title: 'How we handle personal data under the DPDP Act and GDPR', category: 'Privacy policy' },
  '/terms': { title: 'Terms of use for gozenforce.com', category: 'Terms of use' },
  '/cookies': { title: 'Which cookies and storage this site uses, and why', category: 'Cookie policy' },
  '/disclaimer': { title: 'What this website’s content is, and is not', category: 'Disclaimer' },
  '/responsible-disclosure': { title: 'Found a vulnerability in our systems? Tell us safely.', category: 'Responsible disclosure' },
  '/sitemap': { title: 'Every page on gozenforce.com, in one place', category: 'Sitemap' },
}

let cache: Promise<Map<string, Entry>> | undefined
function entries() {
  cache ??= (async () => {
    const [cases, notes, posts] = await Promise.all([getCaseStudies(), getFieldNotes(), getPosts()])
    return new Map<string, Entry>([
      ...services.map((s) => [s.path, { title: s.meta.ogTitle ?? s.hero.title, category: s.category }] as const),
      ...compliance.map((c) => [c.path, { title: c.hero.title, category: `Compliance · ${c.shortName}` }] as const),
      ...industryPages.map((i) => [i.path, { title: i.hero.title, category: `Industries · ${i.name}` }] as const),
      ...solutions.map((x) => [x.path, { title: x.hero.title, category: `Solutions · ${x.name}` }] as const),
      ...locations.map((l) => [l.path, { title: l.hero.title, category: `Locations · ${l.place}` }] as const),
      ...cases.map((c) => [`/case-studies/${c.slug}`, { title: c.title, category: `Illustrative case study · ${c.industry}` }] as const),
      ...notes.map((n) => [`/resources/field-notes/${n.slug}`, { title: n.title, category: `Field note · ${n.incidentDate}` }] as const),
      ...posts.map((p) => {
        const c = getCategory(p.category)!
        return [`/blog/${p.slug}`, { title: p.title, category: c.name, cover: { icon: c.icon, accent: c.accent, meta: `${p.readingMinutes} min read · gozenforce.com/blog` } }] as const
      }),
      ...blogCategories.map((c) => [`/blog/category/${c.slug}`, { title: c.h1, category: `Blog · ${c.name}` }] as const),
      ...Object.entries(hubs),
    ])
  })()
  return cache
}

export async function generateStaticParams() {
  return [...(await entries()).keys()].map((p) => ({ slug: p.slice(1).split('/') }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const entry = (await entries()).get('/' + slug.join('/'))
  if (!entry) return new Response('Not found', { status: 404 })
  return entry.cover ? renderCover({ title: entry.title, category: entry.category, ...entry.cover }) : renderOg(entry)
}
