import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/seo'
import { caseStudySlugs, getCaseStudy, getCaseStudies } from '@/lib/content'
import { Band, H2, PageHero, RelatedRail } from '@/components/landing/blocks'
import { AttackChain } from '@/components/case-study/AttackChain'
import { SeverityChart } from '@/components/case-study/SeverityChart'
import { SeverityBadge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { ORG_ID } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCaseStudy((await params).slug)
  if (!c) return {}
  const path = `/case-studies/${c.meta.slug}`
  return pageMetadata({ title: c.meta.seoTitle, description: c.meta.description, path, ogType: 'article', ogImage: `/og${path}.png` })
}

const sevOrder = { critical: 0, high: 1, medium: 2, low: 3, info: 4 }

export default async function Page({ params }: Props) {
  const c = await getCaseStudy((await params).slug)
  if (!c) notFound()
  const { meta, Body } = c
  const path = `/case-studies/${meta.slug}`
  const findings = [...meta.findings].sort((a, b) => sevOrder[a.severity] - sevOrder[b.severity])
  const others = (await getCaseStudies()).filter((o) => o.slug !== meta.slug)
  const next = others.find((o) => o.services.some((s) => meta.services.includes(s))) ?? others[0]

  const faqs = [
    { question: 'Is this a real client engagement?', answer: 'No client is named. This is an illustrative engagement: anonymised and representative of typical findings for this kind of test, with details changed or combined.' },
    { question: 'How long does an engagement like this take?', answer: `This one ran for ${meta.duration}. Effort depends on the number of assets, user roles and environments in scope; we confirm it in a fixed quote after a scoping call.` },
    { question: 'Which services does this use?', answer: `${meta.services.join(', ')}. Every engagement includes a report with step-by-step proof of concept, remediation guidance and a free retest of fixed findings.` },
  ]

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Case studies', path: '/case-studies' },
          { name: meta.industry, path },
        ]}
        eyebrow={`Illustrative engagement — anonymised · ${meta.industry}`}
        title={meta.title}
        highlight={meta.highlight}
        intro={meta.summary}
        facts={[
          { label: 'Industry', value: meta.industry },
          { label: 'Duration', value: meta.duration },
          { label: 'Findings', value: String(meta.findings.length) },
          { label: 'Services', value: meta.services[0] + (meta.services.length > 1 ? ` +${meta.services.length - 1}` : '') },
        ]}
        primary={{ href: '#chain', label: 'Walk the attack chain' }}
        secondary={{ href: '/resources/sample-security-report', label: 'See a sample report' }}
        visual={
          <div className="rounded-2xl border border-line bg-bg-1/80 p-6 backdrop-blur md:p-8">
            <SeverityChart findings={meta.findings} />
            <p className="mt-6 flex gap-2 border-t border-line pt-4 text-sm text-success">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
              {meta.result}
            </p>
          </div>
        }
      />

      <div className="border-y border-warning/30 bg-warning/[0.06]">
        <p className="container-site py-3 text-center text-xs text-text-1 md:text-sm">
          <strong className="text-text-0">Illustrative engagement — anonymised / representative of typical findings.</strong> Not a named client; details are changed or combined.
        </p>
      </div>

      <Band id="context">
        <H2 id="context" eyebrow="Context">
          Client profile, challenge and scope
        </H2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl border border-line bg-bg-1 p-6">
            <h3 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Anonymised profile</h3>
            <p className="mt-3 text-sm leading-relaxed text-text-1">{meta.client.profile}</p>
            <dl className="mt-5 grid gap-3 border-t border-line pt-4 text-sm">
              <div>
                <dt className="text-text-2">Size</dt>
                <dd className="text-text-0">{meta.client.size}</dd>
              </div>
              <div>
                <dt className="text-text-2">Region</dt>
                <dd className="text-text-0">{meta.client.region}</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-2xl border border-line bg-bg-1 p-6">
            <h3 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Challenge</h3>
            <p className="mt-3 text-sm leading-relaxed text-text-1">{meta.challenge}</p>
          </div>
          <div className="rounded-2xl border border-line bg-bg-1 p-6">
            <h3 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Scope</h3>
            <ul className="mt-3 space-y-2 text-sm text-text-1">
              {meta.scope.map((s) => (
                <li key={s} className="flex gap-2">
                  <Icon name="target" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band id="chain" alt>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <H2 id="chain" eyebrow="Attack narrative" description="Each step is what the tester did, in order, and what it proved.">
                {meta.chainTitle}
              </H2>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <AttackChain steps={meta.chain} label={meta.chainTitle} />
          </div>
        </div>
      </Band>

      <Band id="findings">
        <H2 id="findings" eyebrow="Findings" description="Severity uses CVSS v4.0 adjusted for business impact, the same rating model as my reports.">
          Findings by severity
        </H2>
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-line bg-bg-1 p-6 lg:col-span-4">
            <SeverityChart findings={meta.findings} />
          </div>
          <div className="min-w-0 overflow-x-auto rounded-2xl border border-line lg:col-span-8" tabIndex={0}>
            <table className="w-full min-w-[28rem] text-left text-sm">
              <caption className="sr-only">Findings and severity</caption>
              <thead>
                <tr className="bg-bg-1">
                  <th scope="col" className="px-4 py-3 font-mono text-[0.65rem] tracking-wide text-text-2 uppercase">#</th>
                  <th scope="col" className="px-4 py-3 font-mono text-[0.65rem] tracking-wide text-text-2 uppercase">Finding</th>
                  <th scope="col" className="px-4 py-3 font-mono text-[0.65rem] tracking-wide text-text-2 uppercase">Severity</th>
                </tr>
              </thead>
              <tbody>
                {findings.map((f, i) => (
                  <tr key={f.title} className="border-t border-line">
                    <td className="px-4 py-3 font-mono text-xs text-text-2">F-{String(i + 1).padStart(2, '0')}</td>
                    <td className="px-4 py-3 text-text-0">{f.title}</td>
                    <td className="px-4 py-3">
                      <SeverityBadge severity={f.severity} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Band>

      <section aria-label="Remediation, retest and outcome" className="border-t border-line bg-bg-1 py-20 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <article className="min-w-0 lg:col-span-8">
            <Body />
          </article>
          <aside className="min-w-0 lg:col-span-4">
            <div className="grid gap-5 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <div className="rounded-2xl border border-success/30 bg-success/[0.05] p-6">
                <h2 className="font-mono text-[0.65rem] tracking-[0.2em] text-success uppercase">Retest result</h2>
                <p className="mt-3 text-sm leading-relaxed text-text-1">{meta.retest}</p>
              </div>
              <div className="rounded-2xl border border-line bg-bg-0 p-6">
                <h2 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Business outcome</h2>
                <ul className="mt-3 space-y-2.5 text-sm text-text-1">
                  {meta.outcomes.map((o) => (
                    <li key={o} className="flex gap-2">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-bg-0 p-6">
                <h2 className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Services used</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {meta.services.map((s) => (
                    <span key={s} className="rounded-md border border-line px-2.5 py-1 text-xs text-text-1">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <RelatedRail
        caseStudy={next ? { slug: next.slug, title: next.title, industry: next.industry, summary: next.description, result: next.result } : undefined}
        groups={[
          { label: 'Related services', links: meta.related },
          { label: 'Resources', links: [{ href: '/case-studies', label: 'All case studies' }, { href: '/resources/security-checklists', label: 'Security checklists' }, { href: '/resources/sample-security-report', label: 'Sample report' }, { href: '/glossary', label: 'Security glossary' }] },
        ]}
      />
      <FaqSection faqs={faqs} title="About this case study" />
      <FinalCta title="Find your own chain before" highlight="attackers" suffix=" do." />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: meta.title,
          description: meta.description,
          url: absoluteUrl(path),
          dateModified: meta.updated,
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          about: meta.services,
          isAccessibleForFree: true,
        }}
      />
    </>
  )
}
