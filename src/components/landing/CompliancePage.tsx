import type { ComplianceContent } from '@/data/landing-types'
import { getCompliance } from '@/data/compliance'
import { JsonLd } from '@/components/seo/JsonLd'
import { serviceSchema } from '@/lib/schema'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { CardGrid, ControlMap, Deliverables, IssuerNote, OnThisPage, PageHero, ProseSection, ReadinessTimeline, RelatedRail } from './blocks'
import { ComplianceVisual } from './visuals'

/** Compliance page template, spec 7.4: who needs it → auditor → timeline → VAPT mapping → deliverables → failure points → FAQ → CTA. */
export function CompliancePage({ c }: { c: ComplianceContent }) {
  const contact = `/contact?service=${encodeURIComponent(c.contactService)}&framework=${encodeURIComponent(c.shortName)}`
  const relatedCompliance = c.related.compliance.map((p) => getCompliance(p)).filter((x): x is ComplianceContent => Boolean(x))
  return (
    <>
      <JsonLd data={serviceSchema({ name: `${c.shortName} readiness and VAPT`, serviceType: c.serviceType, description: c.meta.description, path: c.path, category: c.category })} />
      <PageHero
        crumbs={c.crumbs}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        highlight={c.hero.highlight}
        intro={c.hero.intro}
        facts={c.hero.facts}
        primary={{ href: contact, label: `Plan your ${c.shortName} readiness` }}
        secondary={{ href: '/tools/framework-finder', label: 'Try the Framework Finder' }}
        visual={<ComplianceVisual name={c.shortName} controls={c.heroControls} issuer={c.issuer} />}
      />
      <OnThisPage
        items={[
          ['overview', 'Overview'],
          ['who', 'Who needs it'],
          ['auditor', 'What auditors check'],
          ['readiness', 'Timeline'],
          ['mapping', 'VAPT mapping'],
          ['deliverables', 'Deliverables'],
          ['failures', 'Failure points'],
          ['faq', 'FAQ'],
        ]}
      />
      <ProseSection id="overview" eyebrow="Overview" title={c.overview.title} body={c.overview.body} glance={c.overview.glance} />
      <CardGrid id="who" eyebrow="Who needs it" title={c.whoNeeds.title} intro={c.whoNeeds.intro} items={c.whoNeeds.items} alt />
      <CardGrid id="auditor" eyebrow={c.category === 'Indian regulation' ? 'What the regulator expects' : 'What the auditor looks for'} title={c.auditor.title} intro={c.auditor.intro} items={c.auditor.items} numbered={false} />
      <ReadinessTimeline id="readiness" title={c.readiness.title} intro={c.readiness.intro} unit={c.readiness.unit} total={c.readiness.total} phases={c.readiness.phases} />
      <ControlMap id="mapping" title={c.vaptMap.title} intro={c.vaptMap.intro} rows={c.vaptMap.rows} note={c.vaptMap.note} refLabel={c.vaptMap.refLabel} />
      <Deliverables id="deliverables" title={c.deliverables.title} intro={c.deliverables.intro} items={c.deliverables.items} />
      <CardGrid id="failures" eyebrow="Common failure points" title={c.failures.title} intro={c.failures.intro} items={c.failures.items} alt />
      <div className="border-t border-line py-12">
        <IssuerNote>{c.honesty}</IssuerNote>
      </div>
      <RelatedRail
        caseStudy={c.caseStudy}
        groups={[
          { label: 'Services', links: [...c.related.services, { href: '/locations/pune', label: 'Compliance and VAPT partner in Pune' }] },
          { label: 'Related frameworks', links: relatedCompliance.map((r) => ({ href: r.path, label: r.shortName })) },
          { label: 'Industries', links: c.related.industries.map((i) => ({ href: i.href, label: i.name })) },
          { label: 'Guides', links: c.related.posts.map((p) => ({ href: p.href, label: p.title })) },
        ]}
        references={c.references}
      />
      <FaqSection faqs={c.faqs} title={`${c.shortName} FAQs`} />
      <FinalCta title={c.cta.title} highlight={c.cta.highlight} suffix={c.cta.suffix ?? ''} description={c.cta.description} />
    </>
  )
}
