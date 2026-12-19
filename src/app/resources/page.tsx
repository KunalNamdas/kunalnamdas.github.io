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
  title: 'Security Resources: Sample Report & More | Kunal Namdas',
  description:
    'Free security resources: a sample pentest report, LLM, web, API and cloud checklists, illustrative case studies, breach analyses and an AI security glossary.',
  path,
  ogImage: '/og/resources.png',
})

const groups: {
  title: string
  items: { href: string; title: string; body: string; icon: IconName; tag: string }[]
}[] = [
  {
    title: 'Cybersecurity resources that show what you get',
    items: [
      {
        href: '/resources/sample-security-report',
        title: 'Sample security report',
        body: 'A complete report for a fictional fintech: executive summary, ten findings with PoC, roadmap and retest letter, all readable online.',
        icon: 'doc',
        tag: 'Report',
      },
      {
        href: '/case-studies',
        title: 'Case studies',
        body: `${caseStudySlugs.length} illustrative engagements with animated attack chains, severity charts, fixes and retest results.`,
        icon: 'target',
        tag: 'Case studies',
      },
    ],
  },
  {
    title: 'Use it today',
    items: [
      {
        href: '/resources/security-checklists',
        title: 'Security checklists',
        body: `${checklists.length} checklists, led by LLM applications, then web app, API and cloud. Free to print and share.`,
        icon: 'check',
        tag: 'Checklist',
      },
    ],
  },
  {
    title: 'Learn',
    items: [
      {
        href: '/resources/field-notes',
        title: 'Field notes',
        body: `${fieldNoteSlugs.length} breach analyses of real public incidents, with timelines, cited sources and lessons.`,
        icon: 'flag',
        tag: 'Analysis',
      },
      {
        href: '/glossary',
        title: 'Glossary',
        body: `${glossary.length} terms in plain English, from prompt injection, MCP and RAG to Kerberoasting and BOLA, each with its own link.`,
        icon: 'book',
        tag: 'Reference',
      },
    ],
  },
]

const faqs = [
  {
    question: 'Are these resources free?',
    answer: 'Yes. Everything is free to read online, with no sign-up and no form.',
  },
  {
    question: 'Is the sample report from a real client?',
    answer:
      'No. It is written for a fictional company, Northwind Pay, in exactly the format of my real reports. Case studies are also illustrative and anonymised.',
  },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Resources', path }]}
        eyebrow="Resources"
        title="Free security resources for teams that ship"
        highlight="security resources"
        intro="Practical security resources from my testing work: a full sample security report, printable checklists led by AI and LLM security, illustrative case studies with attack chains, breach analyses of real incidents and a plain-English glossary."
        facts={[
          { label: 'Sample report', value: 'Free, online' },
          { label: 'Checklists', value: String(checklists.length) },
          { label: 'Case studies', value: String(caseStudySlugs.length) },
          { label: 'Glossary', value: `${glossary.length} terms` },
        ]}
        primary={{ href: '/resources/sample-security-report', label: 'Read the sample report' }}
        secondary={{ href: '/blog', label: 'Read the blog' }}
        visual={
          <div className="grid grid-cols-2 gap-3">
            {groups
              .flatMap((g) => g.items)
              .slice(0, 4)
              .map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="border-line bg-bg-1/80 rounded-2xl border p-5 backdrop-blur transition-colors hover:border-red-500/50"
                >
                  <Icon name={r.icon} className="h-6 w-6 text-red-400" />
                  <p className="text-text-0 mt-4 text-sm font-semibold">{r.title}</p>
                  <p className="text-text-2 mt-1 font-mono text-[0.62rem] tracking-wide uppercase">{r.tag}</p>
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
                  <span className="border-line bg-bg-1 grid h-11 w-11 place-items-center rounded-xl border text-red-400">
                    <Icon name={r.icon} />
                  </span>
                  <span className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">
                    {r.tag}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">
                  <Link href={r.href} className="after:absolute after:inset-0 after:z-[2] after:rounded-2xl">
                    {r.title}
                  </Link>
                </h3>
                <p className="text-text-1 mt-2 flex-1 text-sm leading-relaxed">{r.body}</p>
                <Icon
                  name="arrow"
                  className="text-text-2 mt-6 h-5 w-5 transition-all group-hover:translate-x-1 group-hover:text-red-400"
                />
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
