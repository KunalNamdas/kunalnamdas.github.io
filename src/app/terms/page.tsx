import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { entityName, site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { LegalPage, type LegalSection } from '@/components/company/LegalPage'

export const metadata: Metadata = pageMetadata({
  title: 'Website Terms of Use | Zenforce',
  description: 'The terms for using gozenforce.com: acceptable use, our content and free tools, non-binding estimates, liability and governing law. Projects use own contracts.',
  path: '/terms',
  ogImage: '/og/terms',
})

const sections: LegalSection[] = [
  {
    title: 'About these terms',
    body: (
      <>
        <p>
          These terms apply to your use of gozenforce.com, operated by {entityName}. By using the site you agree to them. If you do not agree, please do not use the site.
        </p>
        <p>
          They cover the website only. Security testing, compliance and advisory work is always governed by a separate signed proposal, statement of work or master
          services agreement, which takes priority over anything on this site.
        </p>
      </>
    ),
  },
  {
    title: 'Using the site',
    body: (
      <>
        <p>You may browse, read and share the site for lawful purposes. You must not:</p>
        <ul>
          <li>Probe, scan or test the site or its infrastructure, except in good faith under our <Link href="/responsible-disclosure">responsible disclosure policy</Link>.</li>
          <li>Attempt to disrupt the site, overload it, or bypass its security controls, rate limits or bot protection.</li>
          <li>Submit false information, other people’s personal data without permission, or malicious content through our forms.</li>
          <li>Scrape the site in a way that degrades it for others, or use it to build a competing database.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Our content and tools',
    body: (
      <>
        <p>
          The text, design, logo, illustrations, sample report, checklists and tools on this site belong to {entityName} or its licensors. You may link to any page, quote
          short excerpts with attribution, and use our downloadable checklists inside your own organisation.
        </p>
        <p>
          You may not republish substantial parts of the site, present our material as your own, or use our name or logo in a way that suggests we endorse you.
          Third-party trademarks, such as OWASP, ISO, AICPA or PCI SSC, belong to their owners and are used only to describe standards.
        </p>
      </>
    ),
  },
  {
    title: 'Information, estimates and quotes',
    body: (
      <>
        <p>
          Articles, guides and checklists are general information, not professional advice for your situation. Our <Link href="/disclaimer">disclaimer</Link> explains the
          limits in more detail.
        </p>
        <p>
          Results from the <Link href="/tools/vapt-cost-estimator">VAPT cost estimator</Link>, the framework finder and any figures discussed before a signed agreement are
          indicative and non-binding. A price is fixed only in a written proposal you accept.
        </p>
        <p>We test systems only with written authorisation from someone entitled to give it. Submitting a form does not authorise us to test anything.</p>
      </>
    ),
  },
  {
    title: 'Links to other sites',
    body: <p>We link to standards bodies, regulators and other sources we cite. We do not control those sites and are not responsible for their content or availability.</p>,
  },
  {
    title: 'Availability',
    body: <p>We aim to keep the site available and accurate, but we may change, suspend or withdraw any part of it without notice and do not guarantee it will be error-free.</p>,
  },
  {
    title: 'Liability',
    body: (
      <>
        <p>
          To the extent the law allows, the site is provided “as is”, and we are not liable for any indirect or consequential loss, or for loss of profit, data or business
          opportunity, arising from your use of it or reliance on its content.
        </p>
        <p>Nothing in these terms limits liability that cannot be limited by law.</p>
      </>
    ),
  },
  {
    title: 'Governing law',
    body: <p>These terms are governed by the laws of India. The courts at {site.legal.jurisdiction} have exclusive jurisdiction over any dispute about them.</p>,
  },
  {
    title: 'Changes and contact',
    body: (
      <p>
        We may update these terms and will revise the date above when we do. Questions: <a href={`mailto:${site.email.general}`}>{site.email.general}</a>.
      </p>
    ),
  },
]

const faqs = [
  { question: 'Do these terms apply to a penetration testing engagement?', answer: 'No. Every engagement is governed by its own signed proposal or contract and NDA. These terms cover only the use of this website.' },
  { question: 'Can I use your security checklists at work?', answer: 'Yes. You can use the downloadable checklists inside your organisation. Please link to the original page rather than republishing them.' },
  { question: 'Is the VAPT cost estimator result a quote?', answer: 'No. It is an indicative effort estimate. The price is fixed only in a written proposal after a scoping call.' },
]

export default function Page() {
  return (
    <LegalPage
      path="/terms"
      eyebrow="Legal"
      title="Website terms of use"
      intro={<p>The rules for using gozenforce.com. Testing, compliance and advisory engagements are always covered by their own signed agreement.</p>}
      sections={sections}
      faqs={faqs}
    />
  )
}
