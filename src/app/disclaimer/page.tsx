import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { pageMetadata } from '@/lib/seo'
import { LegalPage, type LegalSection } from '@/components/company/LegalPage'

export const metadata: Metadata = pageMetadata({
  title: 'Disclaimer: Testing & Content | Kunal Namdas',
  description: 'What the content and services on this site do and do not promise: point-in-time testing, AI test limits, illustrative case studies and third-party names.',
  path: '/disclaimer',
  ogImage: '/og/disclaimer.png',
})

const sections: LegalSection[] = [
  {
    title: 'General information, not advice',
    body: (
      <p>
        The articles, guides and checklists on this site explain security topics in general terms. They are not legal, regulatory or professional advice for your
        organisation. For decisions that matter, talk to me or another qualified adviser about your specific situation.
      </p>
    ),
  },
  {
    title: 'Testing is a point-in-time assessment',
    body: (
      <p>
        A penetration test or VAPT examines the systems in scope, during the agreed window, with the access and time available. It reduces risk; it cannot prove that a
        system has no vulnerabilities, and new weaknesses appear as code, configuration and threats change. That is why I recommend testing after major changes and at
        least once a year.
      </p>
    ),
  },
  {
    title: 'AI testing has limits too',
    body: (
      <>
        <p>
          LLMs are non-deterministic: the same prompt can produce different outputs. AI security testing shows which attacks worked during the engagement and how
          reliably; it cannot prove that a model will never misbehave. Guardrails and filters reduce risk but are not a security boundary on their own.
        </p>
        <p>A penetration test alone does not make an organisation compliant with any framework or regulation.</p>
      </>
    ),
  },
  {
    title: 'Illustrative case studies and sample report',
    body: (
      <p>
        The <Link href="/case-studies">case studies</Link> and <Link href="/resources/sample-security-report">sample report</Link> are illustrative engagements: anonymised
        and representative of typical findings. Company names in them are fictional. They describe the kind of work I do, not the results of a named client.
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
        I cite primary sources, such as OWASP, MITRE, NIST and the standards bodies, and date the content. Standards and guidance change, so always check the
        current official text before acting on it.
      </p>
    ),
  },
  {
    title: 'Third-party names and links',
    body: (
      <p>
        References to standards, frameworks, products and organisations, such as OWASP, MITRE, NIST, model providers or cloud providers, are for description only and do not
        imply their endorsement. External links are provided for convenience; I am not responsible for their content.
      </p>
    ),
  },
]

const faqs = [
  { question: 'Can AI red teaming prove a model is safe?', answer: 'No. It shows which attacks succeeded during testing and how often. Because models are non-deterministic and change over time, AI systems should be retested after model, prompt or tool changes.' },
  { question: 'Are your case studies real clients?', answer: 'They are illustrative engagements, anonymised and representative of typical findings, with fictional company names. They show the kind of work I do.' },
  { question: 'Can a penetration test guarantee we will not be breached?', answer: 'No test can guarantee that. It finds and helps you fix the weaknesses that matter most in the scope tested, at that point in time.' },
]

export default function Page() {
  return (
    <LegalPage
      path="/disclaimer"
      eyebrow="Legal"
      title="Disclaimer"
      intro={<p>What the content and services on this site do and do not promise, stated plainly.</p>}
      sections={sections}
      faqs={faqs}
    />
  )
}
