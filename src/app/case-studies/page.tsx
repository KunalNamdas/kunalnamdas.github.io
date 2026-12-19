import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { getCaseStudies } from '@/lib/content'
import { caseIndustries, caseServices } from '@/content/schema'
import { Band, H2, IssuerNote, PageHero } from '@/components/landing/blocks'
import { CaseStudyHub, type HubCase } from '@/components/case-study/CaseStudyHub'
import { SeverityChart } from '@/components/case-study/SeverityChart'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  title: 'Cybersecurity Case Studies: Pentest & Compliance | Zenforce',
  description: 'Cybersecurity case studies with attack chains, severity charts and fixes: API BOLA, cloud privilege escalation, prompt injection, SOC 2 and DPDP readiness.',
  path: '/case-studies',
  ogImage: '/og/case-studies',
})

const faqs = [
  { question: 'Are these real client engagements?', answer: 'They are illustrative engagements: anonymised and representative of the findings this kind of test typically produces. Details are changed or combined, and no client is named. We will add real, approved case studies as clients give written permission.' },
  { question: 'Why publish illustrative case studies at all?', answer: 'They show how we work: how an attack chain is built, how findings are rated, what a good fix looks like and what the retest proves. That is the same structure you get in a real report.' },
  { question: 'Can I see a full report?', answer: 'Yes. Our sample VAPT report for a fictional fintech shows the complete format, from the executive summary to the retest letter. You can read it online or download the PDF.' },
  { question: 'Do you sign an NDA before testing?', answer: 'Yes. We sign an NDA before scoping, and every report stays confidential to you. We never publish client details without written approval.' },
]

export default async function Page() {
  const all = await getCaseStudies()
  const cases: HubCase[] = all.map((c) => ({
    slug: c.slug,
    title: c.title,
    industry: c.industry,
    services: c.services,
    summary: c.description,
    result: c.result,
    counts: { critical: c.findings.filter((f) => f.severity === 'critical').length, high: c.findings.filter((f) => f.severity === 'high').length },
  }))
  const allFindings = all.flatMap((c) => c.findings)
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Case studies', path: '/case-studies' }]}
        eyebrow="Illustrative engagements · anonymised"
        title="Cybersecurity case studies from the attacker’s side"
        highlight="Cybersecurity case studies"
        intro="These cybersecurity case studies walk through eight typical engagements, from API and cloud pentests to LLM security and compliance readiness. Each one shows the attack chain step by step, the findings by severity, the fix and what the retest proved. They are anonymised and representative of typical findings, not named clients."
        facts={[
          { label: 'Case studies', value: String(all.length) },
          { label: 'Findings shown', value: String(allFindings.length) },
          { label: 'Services', value: String(caseServices.length) },
          { label: 'Industries', value: String(caseIndustries.length) },
        ]}
        primary={{ href: '#all', label: 'Browse case studies' }}
        secondary={{ href: '/resources/sample-security-report', label: 'See a sample report' }}
        visual={
          <div className="rounded-2xl border border-line bg-bg-1/80 p-6 backdrop-blur md:p-8">
            <SeverityChart findings={allFindings} title="All findings across these case studies" />
            <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-text-2">Illustrative engagement data, anonymised and representative of typical findings.</p>
          </div>
        }
      />
      <Band id="all">
        <H2 id="all" eyebrow="Filter" description="Filter by the service you are considering or the industry you work in.">
          Browse cybersecurity case studies by service and industry
        </H2>
        <div className="mt-10">
          <CaseStudyHub cases={cases} services={caseServices} industries={caseIndustries} />
        </div>
      </Band>
      <div className="border-t border-line py-12">
        <IssuerNote>Every case study here is an illustrative engagement: anonymised and representative of typical findings. We do not name clients, show logos or quote testimonials without written permission.</IssuerNote>
      </div>
      <FaqSection faqs={faqs} title="Case study FAQs" />
      <FinalCta title="Want to know your own" highlight="attack chain" suffix="?" description="Tell us what you’re building. You’ll get a scoped plan and a fixed quote, usually within 24 hours." />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Cybersecurity case studies',
          url: absoluteUrl('/case-studies'),
          hasPart: all.map((c) => ({ '@type': 'Article', headline: c.title, url: absoluteUrl(`/case-studies/${c.slug}`) })),
        }}
      />
    </>
  )
}
