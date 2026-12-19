import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { pageMetadata } from '@/lib/seo'
import { getCaseStudies, getFieldNotes } from '@/lib/content'
import { formatDate, getPosts } from '@/lib/blog'
import { getCategory } from '@/data/blog'
import { projects } from '@/data/projects'
import { Band, H2, LinkCards, PageHero } from '@/components/landing/blocks'
import { FactsVisual } from '@/components/company/visuals'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { Icon } from '@/components/ui/Icon'
import { absoluteUrl } from '@/lib/utils'

const path = '/research'

export const metadata: Metadata = pageMetadata({
  title: 'AI Security Research & Attack Chains | Kunal Namdas',
  description:
    'Security research by Kunal Namdas: AI attack maps, LLM and agent pentest methodology, illustrative case studies, breach analyses and offensive security writing.',
  path,
  ogImage: '/og/research.png',
})

const faqs = [
  {
    question: 'What kind of security research does Kunal Namdas publish?',
    answer:
      'Mostly AI and LLM security: attack maps for AI systems and methodology for testing LLM apps, agents and RAG pipelines. Alongside that, illustrative case studies with full attack chains, analyses of public breaches, and practical writing on penetration testing and red teaming.',
  },
  {
    question: 'Are the case studies real engagements?',
    answer:
      'They are illustrative: anonymised and representative of the findings each kind of test typically produces. No client is named, and details are changed or combined.',
  },
  {
    question: 'Can I reuse this research?',
    answer:
      'Yes, with credit, and only for authorised testing. The repositories are public on GitHub; link back to the original page or repository when you quote it.',
  },
]

export default async function Page() {
  const [cases, notes, posts] = await Promise.all([getCaseStudies(), getFieldNotes(), getPosts()])
  const aiPosts = posts.filter((p) => p.category === 'ai-security')
  const otherPosts = posts.filter((p) => p.category !== 'ai-security')
  const aiRepos = projects.filter((p) => p.category === 'ai')
  const aiCase = cases.find((c) => c.services.includes('AI / LLM security'))

  const featured = [
    ...aiRepos.map((p) => ({
      href: p.repo,
      external: true,
      kicker: 'GitHub · AI research',
      title: p.name,
      body: p.summary,
    })),
    ...(aiCase
      ? [
          {
            href: `/case-studies/${aiCase.slug}`,
            external: false,
            kicker: 'Case study · AI',
            title: aiCase.title,
            body: aiCase.description,
          },
        ]
      : []),
    ...aiPosts
      .slice(0, 2)
      .map((p) => ({
        href: `/blog/${p.slug}`,
        external: false,
        kicker: `Article · ${p.readingMinutes} min`,
        title: p.title,
        body: p.description,
      })),
  ]

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Research', path }]}
        eyebrow="Research"
        title="AI security research, attack chains and breach analysis"
        highlight="AI security research"
        intro="Everything I publish, in one place. It starts with AI and LLM security, from attack maps to agent and RAG pentest methodology, then moves on to illustrative attack chains, breach analyses and practical writing on red teaming and penetration testing."
        facts={[
          { label: 'Case studies', value: String(cases.length) },
          { label: 'Articles', value: String(posts.length) },
          { label: 'Field notes', value: String(notes.length) },
          { label: 'Repositories', value: String(projects.length) },
        ]}
        primary={{ href: '#ai', label: 'Start with AI security' }}
        secondary={{ href: '/projects', label: 'Open-source projects' }}
        visual={
          <FactsVisual
            label="research · index"
            aria="Research index: AI security first, then attack chains, breach analyses and writing"
            rows={[
              { k: 'AI attack maps', v: '7 AI system types', icon: 'brain' },
              { k: 'Methodology', v: 'LLM · Agents · RAG · AWS', icon: 'agent' },
              { k: 'Attack chains', v: `${cases.length} illustrative cases`, icon: 'target' },
              { k: 'Breach analysis', v: `${notes.length} field notes`, icon: 'flag' },
              { k: 'Writing', v: `${posts.length} articles`, icon: 'book' },
            ]}
            foot="Securing AI. Simulating adversaries."
          />
        }
      />

      <Band id="ai">
        <H2
          id="ai"
          eyebrow="Start here · AI & LLM security"
          description="Attack maps, methodology, an illustrative prompt injection engagement and my AI security writing."
        >
          AI security research
        </H2>
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((f, i) => (
            <StaggerItem key={f.href} className="h-full">
              <SpotlightCard beam={i === 0} className="h-full">
                {f.external ? (
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col"
                  >
                    <FeaturedInner {...f} />
                  </a>
                ) : (
                  <Link href={f.href} className="group flex h-full flex-col">
                    <FeaturedInner {...f} />
                  </Link>
                )}
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Band>

      <Band id="case-studies" alt>
        <H2
          id="case-studies"
          eyebrow="Attack chains"
          description="Illustrative, anonymised engagements: each one shows the chain, the findings and what the retest proved."
        >
          Case studies
        </H2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="group border-line bg-bg-0 flex h-full flex-col rounded-2xl border p-6 transition-colors hover:border-red-500/50"
              >
                <p className="font-mono text-[0.68rem] text-red-400">
                  {c.industry} · {c.services.join(' · ')}
                </p>
                <h3 className="text-text-0 mt-2 font-semibold group-hover:text-red-400">{c.title}</h3>
                <p className="text-text-1 mt-2 line-clamp-3 text-sm leading-relaxed">{c.description}</p>
                <span className="text-text-2 mt-auto inline-flex items-center gap-1 pt-4 text-xs group-hover:text-red-400">
                  Read the chain <Icon name="arrow" className="h-3 w-3" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm">
          <Link href="/case-studies" className="text-red-400 hover:underline">
            Filter case studies by service and industry
          </Link>
        </p>
      </Band>

      <Band id="writing">
        <H2
          id="writing"
          eyebrow="Writing"
          description="AI security first, then penetration testing and cloud."
        >
          Articles
        </H2>
        <ol className="divide-line border-line bg-bg-1 mt-10 divide-y rounded-2xl border">
          {[...aiPosts, ...otherPosts].map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="group flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="w-40 shrink-0 font-mono text-[0.68rem] text-red-400">
                  {getCategory(p.category)?.name ?? p.category}
                </span>
                <span className="text-text-0 min-w-0 flex-1 font-medium group-hover:text-red-400">
                  {p.title}
                </span>
                <span className="text-text-2 shrink-0 font-mono text-[0.68rem]">
                  {formatDate(p.updated)} · {p.readingMinutes} min
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Band>

      <Band id="field-notes" alt>
        <H2
          id="field-notes"
          eyebrow="Breach analysis"
          description="Public incidents taken apart: how attackers got in, which controls were missing, and the lessons."
        >
          Field notes
        </H2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {notes.map((n) => (
            <li key={n.slug}>
              <Link
                href={`/resources/field-notes/${n.slug}`}
                className="group border-line bg-bg-0 flex h-full flex-col rounded-2xl border p-6 transition-colors hover:border-red-500/50"
              >
                <p className="font-mono text-[0.68rem] text-red-400">Incident · {n.incidentDate}</p>
                <h3 className="text-text-0 mt-2 font-semibold group-hover:text-red-400">{n.title}</h3>
                <p className="text-text-1 mt-2 line-clamp-3 text-sm leading-relaxed">{n.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <LinkCards
        id="reference"
        eyebrow="Reference"
        title="Use it in your own work"
        items={[
          {
            href: '/resources/sample-security-report',
            name: 'Sample security report',
            body: 'A full report for a fictional fintech, from executive summary to retest letter.',
          },
          {
            href: '/resources/security-checklists',
            name: 'Security checklists',
            body: 'Printable checklists for LLM apps, web apps, APIs and cloud.',
          },
          {
            href: '/glossary',
            name: 'Glossary',
            body: 'AI security and offensive security terms in plain English.',
          },
          {
            href: '/projects',
            name: 'Open-source projects',
            body: 'Attack maps, methodology and tools on GitHub.',
          },
        ]}
      />

      <FaqSection faqs={faqs} title="Research: FAQs" />
      <FinalCta />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'AI security research by Kunal Namdas',
          url: absoluteUrl(path),
          hasPart: [
            ...cases.map((c) => ({
              '@type': 'Article',
              headline: c.title,
              url: absoluteUrl(`/case-studies/${c.slug}`),
            })),
            ...posts.map((p) => ({
              '@type': 'BlogPosting',
              headline: p.title,
              url: absoluteUrl(`/blog/${p.slug}`),
            })),
            ...notes.map((n) => ({
              '@type': 'Article',
              headline: n.title,
              url: absoluteUrl(`/resources/field-notes/${n.slug}`),
            })),
          ],
        }}
      />
    </>
  )
}

function FeaturedInner({
  kicker,
  title,
  body,
  external,
}: {
  kicker: string
  title: string
  body: string
  external: boolean
}) {
  return (
    <>
      <p className="font-mono text-[0.68rem] text-red-400">{kicker}</p>
      <h3 className="text-text-0 mt-3 text-lg leading-snug font-semibold break-words group-hover:text-red-400">
        {title}
      </h3>
      <p className="text-text-1 mt-2 line-clamp-4 text-sm leading-relaxed">{body}</p>
      <span className="text-text-2 mt-auto inline-flex items-center gap-1 pt-5 text-xs group-hover:text-red-400">
        {external ? 'View on GitHub' : 'Read'}{' '}
        <Icon name={external ? 'external' : 'arrow'} className="h-3 w-3" />
      </span>
    </>
  )
}
