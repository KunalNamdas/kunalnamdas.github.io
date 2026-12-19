import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/seo'
import { getReport, reportPath, reportPdf, sampleReports } from '@/data/sample-reports'
import { PageHero } from '@/components/landing/blocks'
import { Cover, ReportBody } from '@/components/report/ReportView'
import { ReportDownload } from '@/components/forms/ReportDownload'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { PERSON_ID } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

export const dynamicParams = false

export function generateStaticParams() {
  return sampleReports.map((r) => ({ slug: r.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = getReport((await params).slug)
  if (!e) return {}
  return pageMetadata({
    title: e.seoTitle,
    description: e.seoDescription,
    path: reportPath(e.slug),
    ogImage: `/og${reportPath(e.slug)}.png`,
  })
}

export default async function Page({ params }: Props) {
  const e = getReport((await params).slug)
  if (!e) notFound()
  const { report, findings } = e
  const path = reportPath(e.slug)
  const fixed = findings.filter((f) => f.retest.status === 'Fixed').length
  const others = sampleReports.filter((r) => r.slug !== e.slug)

  const faqs = [
    {
      question: `Is ${report.clientShort} a real company?`,
      answer: `No. ${report.clientShort} is fictional and every host uses the reserved .example domain. The findings are representative of what a ${e.service.toLowerCase()} test typically uncovers, written in the same format as my real reports.`,
    },
    {
      question: 'What does a real report from Kunal include?',
      answer:
        'The same sections you see here: document control, an executive summary for leadership, scope and rules of engagement, methodology, a risk rating model, every finding with CVSS v4.0 vector, proof of concept, impact and fix, a remediation roadmap and a retest letter after fixes are verified.',
    },
    {
      question: 'Why do some findings have a different risk than their CVSS score?',
      answer:
        'CVSS measures technical severity in a standard way. My risk rating also weighs business impact: the data involved, financial exposure and regulatory duties. Each finding explains any adjustment so your team and auditors can follow the reasoning.',
    },
    {
      question: 'Can I get the PDF?',
      answer:
        'Yes. Use the “Download PDF” button: enter your name and email and the branded PDF downloads straight away. The online version stays free to read with no form.',
    },
  ]

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Resources', path: '/resources' },
          { name: 'Sample reports', path: '/resources/sample-security-report' },
          { name: e.service, path },
        ]}
        eyebrow={`Free sample report · ${e.service}`}
        title={`${report.title}: sample report`}
        highlight={report.title}
        intro={`${e.tagline} A complete sample for a fictional ${e.industry.split('·')[0]!.trim().toLowerCase()} company: executive summary, scope, methodology, ${findings.length} findings with CVSS v4.0 vectors and proof of concept, a remediation roadmap and the retest letter.`}
        facts={[
          { label: 'Findings', value: String(findings.length) },
          { label: 'Scoring', value: 'CVSS v4.0 + business' },
          { label: 'Fixed at retest', value: `${fixed} of ${findings.length}` },
          { label: 'Company', value: 'Fictional' },
        ]}
        primary={{ href: '#findings', label: 'Jump to findings' }}
        secondary={{ href: '/contact', label: 'Get a report like this' }}
        visual={<Cover report={report} compact />}
      />

      <div className="border-warning/30 bg-warning/[0.06] border-y">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-4 md:flex-row">
          <p className="text-text-1 text-center text-xs md:text-left md:text-sm">
            <strong className="text-text-0">Sample report: {report.clientShort} is fictional.</strong>{' '}
            Findings are illustrative and representative; hosts use the reserved .example domain.
          </p>
          <ReportDownload
            slug={e.slug}
            title={`${report.title} (sample)`}
            pdf={reportPdf(e)}
            fileName={e.file}
            label="Download PDF report"
          />
        </div>
      </div>

      <ReportBody report={report} findings={findings} />

      <section aria-labelledby="more-reports" className="border-line bg-bg-1 border-t py-16">
        <div className="container-site">
          <h2 id="more-reports" className="text-2xl font-bold md:text-3xl">
            Sample reports for other services
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((r) => (
              <li key={r.slug}>
                <a
                  href={reportPath(r.slug)}
                  className="border-line bg-bg-0 group block h-full rounded-xl border p-5 transition-colors hover:border-red-500/50"
                >
                  <p className="font-mono text-[0.65rem] tracking-[0.18em] text-red-400 uppercase">
                    {r.service}
                  </p>
                  <p className="text-text-0 mt-2 font-semibold group-hover:text-red-300">{r.report.title}</p>
                  <p className="text-text-2 mt-1 text-xs">{r.industry}</p>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-text-2 mt-6 text-sm">
            This report belongs to my{' '}
            <a
              href={e.serviceHref}
              className="text-red-400 underline decoration-red-400/40 underline-offset-2"
            >
              {e.service} testing service
            </a>
            .
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} title={`${e.service} sample report FAQs`} />
      <FinalCta
        title="Want this report for"
        highlight="your systems"
        suffix="?"
        description="Tell me what you’re building. You’ll get a scoped plan and a fixed quote, usually within 24 hours."
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: `${e.seoTitle} — ${report.clientShort} (fictional)`,
          description: e.seoDescription,
          url: absoluteUrl(path),
          author: { '@id': PERSON_ID },
          publisher: { '@id': PERSON_ID },
          dateModified: '2026-12-20',
          isAccessibleForFree: true,
          about: e.service,
        }}
      />
    </>
  )
}
