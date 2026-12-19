import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { assetTypes } from '@/lib/vapt-estimator'
import { Band, CardGrid, H2, IssuerNote, PageHero } from '@/components/landing/blocks'
import { VaptEstimator } from '@/components/tools/VaptEstimator'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl } from '@/lib/utils'

const path = '/tools/vapt-cost-estimator'

export const metadata: Metadata = pageMetadata({
  title: 'VAPT Cost Estimator: Free Testing-Days Calculator | Zenforce',
  description: 'Free VAPT cost estimator: answer six questions on your apps, APIs, IPs, roles and timeline, see the effort in testing days, then get an exact quote in 24 hours.',
  path,
  ogImage: '/og/tools/vapt-cost-estimator',
})

const faqs = [
  { question: 'Why does the VAPT cost estimator show days, not a price?', answer: 'Because effort is what drives cost, and it is the part we can estimate honestly from six answers. Day rates vary with the tester’s seniority, location and engagement type, so we confirm the price in a fixed quote after a short scoping call.' },
  { question: 'How accurate is the estimate?', answer: 'It is a rule of thumb based on asset size, user roles and environment, with a ±15% range. Unusual architectures, very large APIs or strict testing windows can move it. The scoping call firms it up.' },
  { question: 'Does the estimate include the retest?', answer: 'The retest is shown separately. It covers verifying your fixes with the original proof-of-concept steps and issuing a retest letter.' },
  { question: 'Do you store my answers?', answer: 'No. The estimator runs in your browser. Your answers are only sent if you submit the quote request at the end.' },
  { question: 'What makes a VAPT take longer?', answer: 'More user roles and tenants (every permission boundary needs testing), large API surfaces, testing in both staging and production, compliance mapping in the report, and complex business logic such as payments.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Resources', path: '/resources' },
          { name: 'VAPT cost estimator', path },
        ]}
        eyebrow="Free tool · 2 minutes · no sign-up"
        title="VAPT cost estimator: see the effort before you talk to anyone"
        highlight="VAPT cost estimator"
        intro="Our VAPT cost estimator turns six answers (what you want tested, how big it is, user roles, environment, compliance driver and timeline) into an effort range in testing days, plus calendar time and retest effort. It shows effort, not a price, so you can budget and compare quotes on a like-for-like basis."
        facts={[
          { label: 'Questions', value: '6' },
          { label: 'Asset types', value: String(assetTypes.length) },
          { label: 'Output', value: 'Testing days' },
          { label: 'Data stored', value: 'None' },
        ]}
        primary={{ href: '#estimator', label: 'Start the estimate' }}
        secondary={{ href: '/resources/sample-security-report', label: 'See what you get' }}
        visual={
          <div className="rounded-2xl border border-line bg-bg-1/80 p-6 backdrop-blur md:p-8">
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Example estimate</p>
            <p className="mt-3 text-sm text-text-1">1 web app · API with 20–50 endpoints · 2–3 roles · staging</p>
            <p className="mt-4 font-display text-4xl font-bold text-text-0">
              9–12<span className="ml-2 text-lg font-medium text-text-1">testing days</span>
            </p>
            <p className="mt-2 text-xs text-text-2">+ reporting · retest shown separately</p>
          </div>
        }
      />
      <Band id="estimator" alt>
        <H2 id="estimator" eyebrow="Estimator" description="Pick everything that applies. You can go back and change answers at any time.">
          Estimate your VAPT effort in six steps
        </H2>
        <div className="mt-10 max-w-4xl">
          <VaptEstimator />
        </div>
      </Band>
      <CardGrid
        id="drivers"
        eyebrow="What drives VAPT cost"
        title="What changes the VAPT cost estimate"
        intro="Effort grows with the number of things an attacker could abuse, not just the number of pages."
        items={[
          { title: 'User roles and tenants', body: 'Every role boundary is tested in both directions. Seven roles take far longer than two, and multi-tenant SaaS adds cross-tenant tests.' },
          { title: 'API surface', body: 'Each endpoint is tested for object and property authorisation, injection and abuse. Large or undocumented APIs need more discovery time.' },
          { title: 'Business logic', body: 'Payments, refunds, approvals and limits need manual testing that scanners cannot do: often the most valuable days of a test.' },
          { title: 'Environment', body: 'Staging allows deeper testing. Production needs agreed windows and extra care, and testing both adds verification time.' },
          { title: 'Compliance mapping', body: 'Mapping findings to PCI DSS, RBI, SEBI or ISO 27001 controls adds reporting effort but saves time with auditors.' },
          { title: 'Timeline', body: 'An urgent deadline does not reduce effort; it adds testers in parallel to shorten calendar time.' },
        ]}
      />
      <div className="border-t border-line py-12">
        <IssuerNote>The estimate is a guide based on your answers, not a quote or a commitment. We confirm scope and price in writing after a scoping call, before any testing starts.</IssuerNote>
      </div>
      <FaqSection faqs={faqs} title="VAPT cost estimator FAQs" />
      <FinalCta title="Want the exact" highlight="number" suffix="?" description="Share your scope and get a fixed quote, usually within 24 hours. NDA before scoping." />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VAPT cost estimator',
          url: absoluteUrl(path),
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any (web browser)',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          description: 'Estimate VAPT effort in testing days from six questions about assets, roles, environment, compliance and timeline.',
        }}
      />
    </>
  )
}
