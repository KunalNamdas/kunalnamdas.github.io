import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { countBy, severityOrder } from '@/data/sample-report'
import { reportPath, reportPdf, sampleReports } from '@/data/sample-reports'
import { PageHero } from '@/components/landing/blocks'
import { Cover } from '@/components/report/ReportView'
import { ReportDownload } from '@/components/forms/ReportDownload'
import { ContactForm } from '@/components/forms/ContactForm'
import { SeverityBadge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
import { SectionHeading } from '@/components/ui/Section'
import { FaqSection } from '@/components/sections/FaqSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { PERSON_ID } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

const path = '/resources/sample-security-report'

export const metadata: Metadata = pageMetadata({
  title: 'Sample VAPT Reports: AI, Web, API, Cloud & More',
  description:
    'Free sample penetration test reports for AI/LLM, web, API, network, cloud, red team and mobile testing. Read online or download the PDF. CVSS v4.0 scored.',
  path,
  ogImage: '/og/resources/sample-security-report.png',
})

const includes = [
  [
    'Executive summary',
    'Overall risk before and after, a heat-map and the five things leadership should do.',
  ],
  ['Scope & rules of engagement', 'Exactly what was tested, as which roles, and what was out of bounds.'],
  ['Methodology', 'OWASP, MITRE, NIST and CIS standards used, and the day-by-day test plan.'],
  [
    'Every finding in full',
    'CVSS v4.0 vector, business risk, proof of concept, impact, fix and code where useful.',
  ],
  ['Remediation roadmap', 'What to fix first, in three time-boxed phases.'],
  ['Retest letter', 'Verified status of every finding after your fixes, for customers and auditors.'],
]

const faqs = [
  {
    question: 'Are these real client reports?',
    answer:
      'No. Every company in these reports is fictional and every host uses the reserved .example domain. The findings are representative of what each kind of test typically uncovers, written in exactly the format my real reports use. Real client reports are confidential and never shared.',
  },
  {
    question: 'Why is there a form before the PDF?',
    answer:
      'So I know who finds them useful and can follow up once if you want a test of your own. The full web version of every report stays free to read, with no form.',
  },
  {
    question: 'Which report should I read?',
    answer:
      'Pick the one closest to what you need tested: AI/LLM for chatbots, agents and RAG; web or API for applications; network for your perimeter and Active Directory; cloud for AWS, Azure or GCP; red team for an objective-based exercise; mobile for Android and iOS apps.',
  },
  {
    question: 'Can auditors and customers accept this format?',
    answer:
      'The structure supports common evidence needs for ISO 27001, SOC 2, PCI DSS, RBI and SEBI reviews: defined scope, methodology, dated findings and verified retest results. Whether a specific report meets a specific requirement is decided by your auditor or regulator.',
  },
]

export default function Page() {
  const total = sampleReports.reduce((n, r) => n + r.findings.length, 0)
  const ai = sampleReports[0]!
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Resources', path: '/resources' },
          { name: 'Sample reports', path },
        ]}
        eyebrow="Free resource · 7 sample reports"
        title="Sample VAPT reports for every service I offer"
        highlight="Sample VAPT reports"
        intro="See exactly what you get before you hire me. One complete sample report per service: AI/LLM, web application, API, network, cloud, red team and mobile. Read any of them online, or download the branded PDF."
        facts={[
          { label: 'Reports', value: String(sampleReports.length) },
          { label: 'Findings', value: String(total) },
          { label: 'Scoring', value: 'CVSS v4.0' },
          { label: 'Companies', value: 'Fictional' },
        ]}
        primary={{ href: '#reports', label: 'Choose a report' }}
        secondary={{ href: '#enquiry', label: 'Get a quote' }}
        visual={<Cover report={ai.report} compact />}
      />

      <section id="reports" aria-labelledby="reports-title" className="scroll-mt-24 py-16 md:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Pick your service"
            title={<span id="reports-title">One sample report per service</span>}
            description="Each report is a full engagement write-up for a fictional company in a relevant industry, with findings mapped to the standards that matter for that kind of test."
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {sampleReports.map((r) => {
              const counts = countBy(r.findings)
              return (
                <li
                  key={r.slug}
                  className="border-line bg-bg-1 flex flex-col rounded-2xl border p-6 transition-colors hover:border-red-500/40"
                >
                  <p className="font-mono text-[0.65rem] tracking-[0.2em] text-red-400 uppercase">
                    {r.service}
                  </p>
                  <h2 className="text-text-0 mt-3 text-xl font-semibold">
                    <a href={reportPath(r.slug)} className="hover:text-red-300">
                      {r.report.title}
                    </a>
                  </h2>
                  <p className="text-text-2 mt-1 text-xs">
                    {r.report.clientShort} (fictional) · {r.industry}
                  </p>
                  <p className="text-text-1 mt-4 flex-1 text-sm leading-relaxed">{r.tagline}</p>
                  <div className="mt-5 flex flex-wrap gap-2" aria-label="Findings by risk">
                    {severityOrder
                      .filter((s) => counts[s] > 0)
                      .map((s) => (
                        <span key={s} className="inline-flex items-center gap-1.5">
                          <SeverityBadge severity={s} />
                          <span className="text-text-1 font-mono text-xs">×{counts[s]}</span>
                        </span>
                      ))}
                  </div>
                  <div className="border-line mt-6 flex flex-wrap gap-3 border-t pt-5">
                    <a
                      href={reportPath(r.slug)}
                      className="text-text-0 border-line inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-colors hover:border-red-500/60"
                    >
                      Read online <Icon name="arrow" className="h-4 w-4" />
                    </a>
                    <ReportDownload
                      slug={r.slug}
                      title={`${r.report.title} (sample)`}
                      pdf={reportPdf(r)}
                      fileName={r.file}
                      label="PDF"
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="includes-title" className="border-line bg-bg-1 border-y py-16 md:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="In every report"
            title={<span id="includes-title">What your report will include</span>}
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {includes.map(([t, b], i) => (
              <li key={t} className="border-line bg-bg-0 rounded-2xl border p-5">
                <p className="font-mono text-xs text-red-400">{String(i + 1).padStart(2, '0')}</p>
                <p className="text-text-0 mt-2 font-semibold">{t}</p>
                <p className="text-text-2 mt-1 text-sm">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-title" className="scroll-mt-24 py-16 md:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Get a quote"
              title={<span id="enquiry-title">Want a report like this for your systems?</span>}
              description="Pick the services you need and tell me a little about what you are building. Your message comes straight to my inbox and I reply within a day with a scoped plan."
            />
          </div>
          <ContactForm className="lg:col-span-8" />
        </div>
      </section>

      <FaqSection faqs={faqs} title="Sample report FAQs" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Sample VAPT reports by service',
          url: absoluteUrl(path),
          author: { '@id': PERSON_ID },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: sampleReports.map((r, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: r.seoTitle,
              url: absoluteUrl(reportPath(r.slug)),
            })),
          },
        }}
      />
    </>
  )
}
