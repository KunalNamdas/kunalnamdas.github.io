import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { pageMetadata } from '@/lib/seo'
import { LegalPage, type LegalSection } from '@/components/company/LegalPage'

export const metadata: Metadata = pageMetadata({
  title: 'Disclaimer: Testing, Compliance & Content | Zenforce',
  description: 'What our content, tools and services promise: point-in-time testing, who issues certificates and SOC reports, illustrative case studies and estimates.',
  path: '/disclaimer',
  ogImage: '/og/disclaimer',
})

const sections: LegalSection[] = [
  {
    title: 'General information, not advice',
    body: (
      <p>
        Our articles, guides, checklists and tools explain security and compliance topics in general terms. They are not legal, regulatory or professional advice for your
        organisation. For decisions that matter, talk to us or another qualified adviser about your specific situation.
      </p>
    ),
  },
  {
    title: 'Testing is a point-in-time assessment',
    body: (
      <p>
        A penetration test or VAPT examines the systems in scope, during the agreed window, with the access and time available. It reduces risk; it cannot prove that a
        system has no vulnerabilities, and new weaknesses appear as code, configuration and threats change. That is why we recommend testing after major changes and at
        least once a year.
      </p>
    ),
  },
  {
    title: 'Who issues certificates and reports',
    body: (
      <>
        <p>
          Zenforce provides readiness, gap assessment, implementation support, VAPT evidence and audit support. We get you audit-ready and stay with you through the audit.
        </p>
        <ul>
          <li>ISO/IEC 27001 and ISO/IEC 42001 certificates are issued by accredited certification bodies.</li>
          <li>SOC 1 and SOC 2 reports are issued by licensed CPA firms.</li>
          <li>PCI DSS assessments are performed by Qualified Security Assessors where a Report on Compliance is required.</li>
        </ul>
        <p>A penetration test alone does not make an organisation compliant with any framework or regulation.</p>
      </>
    ),
  },
  {
    title: 'Illustrative case studies and sample report',
    body: (
      <p>
        Our <Link href="/case-studies">case studies</Link> and <Link href="/resources/sample-security-report">sample report</Link> are illustrative engagements: anonymised
        and representative of typical findings. Company names in them are fictional. They describe the kind of work we do, not the results of a named client.
      </p>
    ),
  },
  {
    title: 'Estimates and timelines',
    body: (
      <p>
        Effort estimates, typical timelines and readiness plans on this site describe common cases. Your actual scope, effort and price are fixed in a written proposal after
        scoping.
      </p>
    ),
  },
  {
    title: 'Regulations change',
    body: (
      <p>
        We cite primary sources, such as CERT-In, RBI, SEBI, the DPDP Act and Rules, and the standards bodies, and we date our content. Rules and deadlines change, so
        always check the current official text before acting on a regulatory requirement.
      </p>
    ),
  },
  {
    title: 'Third-party names and links',
    body: (
      <p>
        References to standards, frameworks, products and organisations, such as OWASP, NIST, ISO, AICPA, PCI SSC or cloud providers, are for description only and do not
        imply their endorsement. External links are provided for convenience; we are not responsible for their content.
      </p>
    ),
  },
]

const faqs = [
  { question: 'Does Zenforce issue ISO 27001 certificates or SOC 2 reports?', answer: 'No. Certificates come from accredited certification bodies and SOC reports from licensed CPA firms. We prepare you for the audit, provide VAPT evidence and support you through it.' },
  { question: 'Are your case studies real clients?', answer: 'They are illustrative engagements, anonymised and representative of typical findings, with fictional company names. They show the kind of work we do.' },
  { question: 'Can a penetration test guarantee we will not be breached?', answer: 'No test can guarantee that. It finds and helps you fix the weaknesses that matter most in the scope tested, at that point in time.' },
]

export default function Page() {
  return (
    <LegalPage
      path="/disclaimer"
      eyebrow="Legal"
      title="Disclaimer"
      intro={<p>What our content, tools and services do and do not promise, stated plainly.</p>}
      sections={sections}
      faqs={faqs}
    />
  )
}
