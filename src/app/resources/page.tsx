import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { pageMetadata } from '@/lib/seo'
import { Band, H2, PageHero } from '@/components/landing/blocks'
import { Icon, type IconName } from '@/components/ui/Icon'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { checklists } from '@/data/checklists'
import { glossary } from '@/data/glossary'
import { caseStudySlugs, fieldNoteSlugs } from '@/lib/content'

const path = '/resources'

export const metadata: Metadata = pageMetadata({
  title: 'Cybersecurity Resources: Reports & Tools | Zenforce',
  description: 'Free cybersecurity resources: a sample VAPT report, security checklists, case studies, breach analyses, a glossary and tools for engineering and security teams.',
  path,
  ogImage: '/og/resources',
})

const groups: { title: string; items: { href: string; title: string; body: string; icon: IconName; tag: string }[] }[] = [
  {
    title: 'Cybersecurity resources that show what you get',
    items: [
      { href: '/resources/sample-security-report', title: 'Sample VAPT report', body: 'A complete report for a fictional fintech: executive summary, ten findings with PoC, roadmap and retest letter. Read online or download the PDF.', icon: 'doc', tag: 'Report + PDF' },
      { href: '/case-studies', title: 'Case studies', body: `${caseStudySlugs.length} illustrative engagements with animated attack chains, severity charts, fixes and retest results.`, icon: 'target', tag: 'Case studies' },
    ],
  },
  {
    title: 'Use it today',
    items: [
      { href: '/resources/security-checklists', title: 'Security checklists', body: `${checklists.length} printable checklists: web app, API, cloud, ISO 27001, SOC 2, DPDP and LLM applications.`, icon: 'check', tag: 'PDF' },
      { href: '/tools/vapt-cost-estimator', title: 'VAPT cost estimator', body: 'Six questions, an effort range in testing days, then an exact quote in 24 hours if you want one.', icon: 'tool', tag: 'Tool' },
      { href: '/tools/framework-finder', title: 'Compliance framework finder', body: 'Find which of ISO 27001, SOC 2, DPDP, CERT-In, SEBI, RBI, PCI DSS or HIPAA likely apply to you.', icon: 'scale', tag: 'Tool' },
    ],
  },
  {
    title: 'Learn',
    items: [
      { href: '/resources/field-notes', title: 'Field notes', body: `${fieldNoteSlugs.length} breach analyses of real public incidents, with timelines, cited sources and lessons.`, icon: 'flag', tag: 'Analysis' },
      { href: '/glossary', title: 'Cybersecurity glossary', body: `${glossary.length} terms in plain English, from VAPT and BOLA to prompt injection and SOC 2, each with its own link.`, icon: 'book', tag: 'Reference' },
    ],
  },
]

const faqs = [
  { question: 'Are these resources free?', answer: 'Yes. Everything on the site is free to read. The sample report PDF and the checklist PDFs ask for your name, work email and company before download.' },
  { question: 'Is the sample report from a real client?', answer: 'No. It is written for a fictional company, Northwind Pay, in exactly the format of our real reports. Case studies are also illustrative and anonymised.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Resources', path }]}
        eyebrow="Resources"
        title="Free cybersecurity resources for teams that ship"
        highlight="cybersecurity resources"
        intro="Practical cybersecurity resources from our testing work: a full sample VAPT report, printable security checklists, illustrative case studies with attack chains, breach analyses of real incidents, a plain-English glossary and two free tools to estimate effort and find the frameworks that apply to you."
        facts={[
          { label: 'Sample report', value: 'Web + PDF' },
          { label: 'Checklists', value: String(checklists.length) },
          { label: 'Case studies', value: String(caseStudySlugs.length) },
          { label: 'Glossary', value: `${glossary.length} terms` },
        ]}
        primary={{ href: '/resources/sample-security-report', label: 'Read the sample report' }}
        secondary={{ href: '/tools/vapt-cost-estimator', label: 'Estimate your VAPT' }}
        visual={
          <div className="grid grid-cols-2 gap-3">
            {groups.flatMap((g) => g.items).slice(0, 4).map((r) => (
              <Link key={r.href} href={r.href} className="rounded-2xl border border-line bg-bg-1/80 p-5 backdrop-blur transition-colors hover:border-red-500/50">
                <Icon name={r.icon} className="h-6 w-6 text-red-400" />
                <p className="mt-4 text-sm font-semibold text-text-0">{r.title}</p>
                <p className="mt-1 font-mono text-[0.62rem] tracking-wide text-text-2 uppercase">{r.tag}</p>
              </Link>
            ))}
          </div>
        }
      />
      {groups.map((g, gi) => (
        <Band key={g.title} id={`group-${gi}`} alt={gi % 2 === 1}>
          <H2 id={`group-${gi}`} eyebrow="Resources">
            {g.title}
          </H2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {g.items.map((r) => (
              <SpotlightCard key={r.href} className="group flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg-1 text-red-400">
                    <Icon name={r.icon} />
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">{r.tag}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">
                  <Link href={r.href} className="after:absolute after:inset-0 after:z-[2] after:rounded-2xl">
                    {r.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-1">{r.body}</p>
                <Icon name="arrow" className="mt-6 h-5 w-5 text-text-2 transition-all group-hover:translate-x-1 group-hover:text-red-400" />
              </SpotlightCard>
            ))}
          </div>
        </Band>
      ))}
      <FaqSection faqs={faqs} title="Resources FAQs" />
      <FinalCta />
    </>
  )
}
