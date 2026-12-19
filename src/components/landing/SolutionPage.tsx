import type { SolutionContent } from '@/data/landing-types'
import { solutions } from '@/data/solutions'
import { JsonLd } from '@/components/seo/JsonLd'
import { serviceSchema } from '@/lib/schema'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { CardGrid, Deliverables, IssuerNote, LinkCards, OnThisPage, PageHero, ProseSection, ReadinessTimeline, RelatedRail } from './blocks'
import { SolutionVisual } from './visuals'

/** "By challenge" template: the problem, how to tell you have it, the plan, and the services that solve it. */
export function SolutionPage({ s }: { s: SolutionContent }) {
  const slug = s.path.split('/').pop() ?? ''
  return (
    <>
      <JsonLd data={serviceSchema({ name: s.hero.title, serviceType: s.keyword, description: s.meta.description, path: s.path, category: 'Solution' })} />
      <PageHero
        crumbs={[
          { name: 'Solutions', path: '/solutions' },
          { name: s.name, path: s.path },
        ]}
        eyebrow={s.hero.eyebrow}
        title={s.hero.title}
        highlight={s.hero.highlight}
        intro={s.hero.intro}
        facts={s.hero.facts}
        primary={{ href: `/contact?service=${encodeURIComponent(s.contactService)}`, label: 'Talk to a specialist' }}
        secondary={{ href: '/tools/vapt-cost-estimator', label: 'Estimate the effort' }}
        visual={<SolutionVisual label={slug} keyword={s.keyword} today={s.visual.today} after={s.visual.after} span={s.visual.span} />}
      />
      <OnThisPage
        items={[
          ['situation', 'The challenge'],
          ['signs', 'Signs'],
          ['plan', 'The plan'],
          ['deliverables', 'What you get'],
          ['services', 'Services'],
          ['faq', 'FAQ'],
        ]}
      />
      <ProseSection id="situation" eyebrow="The challenge" title={s.situation.title} body={s.situation.body} glance={s.situation.glance} alt />
      <CardGrid id="signs" eyebrow="Sounds familiar?" title={s.signs.title} intro={s.signs.intro} items={s.signs.items} />
      <ReadinessTimeline id="plan" eyebrow="The plan" title={s.plan.title} intro={s.plan.intro} unit={s.plan.unit} total={s.plan.total} phases={s.plan.phases} />
      <Deliverables id="deliverables" title={s.deliverables.title} intro={s.deliverables.intro} items={s.deliverables.items} />
      <div className="border-t border-line py-12">
        <IssuerNote>{s.honesty}</IssuerNote>
      </div>
      <LinkCards id="services" eyebrow="Services that solve it" title={s.services.title} intro={s.services.intro} items={s.services.items} alt />
      <RelatedRail
        caseStudy={s.caseStudy}
        groups={[
          { label: 'Guides', links: s.posts.map((p) => ({ href: p.href, label: p.title })) },
          { label: 'Other challenges', links: solutions.filter((o) => o.path !== s.path).map((o) => ({ href: o.path, label: o.name })) },
        ]}
        references={s.references}
      />
      <FaqSection faqs={s.faqs} title={`${s.name}: FAQs`} />
      <FinalCta title={s.cta.title} highlight={s.cta.highlight} suffix={s.cta.suffix ?? ''} description={s.cta.description} />
    </>
  )
}
