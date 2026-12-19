import type { IndustryContent } from '@/data/landing-types'
import { JsonLd } from '@/components/seo/JsonLd'
import { serviceSchema } from '@/lib/schema'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { AttackPaths, CardGrid, LinkCards, OnThisPage, PageHero, ProseSection, RegulationList, RelatedRail } from './blocks'
import { IndustryVisual } from './visuals'

/** Industry page template, spec 7.5: regulations that apply, typical attack paths, recommended services. */
export function IndustryPage({ i }: { i: IndustryContent }) {
  const first = i.attackPaths.paths[0]
  return (
    <>
      <JsonLd data={serviceSchema({ name: `Cybersecurity for ${i.name}`, serviceType: 'Penetration testing and compliance readiness', description: i.meta.description, path: i.path, category: 'Industry' })} />
      <PageHero
        crumbs={[
          { name: 'Industries', path: '/industries' },
          { name: i.name, path: i.path },
        ]}
        eyebrow={i.hero.eyebrow}
        title={i.hero.title}
        highlight={i.hero.highlight}
        intro={i.hero.intro}
        facts={i.hero.facts}
        primary={{ href: `/contact?service=${encodeURIComponent(i.contactService)}&industry=${encodeURIComponent(i.name)}`, label: 'Talk to a specialist' }}
        secondary={{ href: '/tools/framework-finder', label: 'Which frameworks apply?' }}
        visual={first ? <IndustryVisual name={i.name} steps={first.steps} impact={first.impact} regs={i.regulations.items.map((r) => r.name)} /> : null}
      />
      <OnThisPage
        items={[
          ['overview', 'Overview'],
          ['regulations', 'Regulations'],
          ['attacks', 'Attack paths'],
          ['priorities', 'What to test first'],
          ['services', 'Services'],
          ['faq', 'FAQ'],
        ]}
      />
      <ProseSection id="overview" eyebrow={`${i.name} security`} title={i.overview.title} body={i.overview.body} glance={i.overview.glance} />
      <RegulationList id="regulations" title={i.regulations.title} intro={i.regulations.intro} items={i.regulations.items} alt />
      <AttackPaths id="attacks" title={i.attackPaths.title} intro={i.attackPaths.intro} paths={i.attackPaths.paths} />
      <CardGrid id="priorities" eyebrow="Where to start" title={i.priorities.title} intro={i.priorities.intro} items={i.priorities.items} />
      <LinkCards id="services" eyebrow="Recommended services" title={i.services.title} intro={i.services.intro} items={i.services.items} alt />
      <RelatedRail
        caseStudy={i.caseStudy}
        groups={[
          { label: 'Guides', links: i.posts.map((p) => ({ href: p.href, label: p.title })) },
          { label: 'Nearby', links: [{ href: '/locations/pune', label: 'Cybersecurity company in Pune' }, { href: '/in', label: 'Serving India' }, { href: '/compliance', label: 'All compliance frameworks' }] },
        ]}
        references={i.references}
      />
      <FaqSection faqs={i.faqs} title={`${i.name} security FAQs`} />
      <FinalCta title={i.cta.title} highlight={i.cta.highlight} suffix={i.cta.suffix ?? ''} description={i.cta.description} />
    </>
  )
}
