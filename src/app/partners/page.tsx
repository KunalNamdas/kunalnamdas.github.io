import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { Band, CardGrid, H2, IssuerNote, PageHero, ProseSection } from '@/components/landing/blocks'
import { FactsVisual } from '@/components/company/visuals'
import { FaqSection } from '@/components/sections/FaqSection'
import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { TrustLine } from '@/components/forms/submit'

export const metadata: Metadata = pageMetadata({
  title: 'Cybersecurity Partner Program: Referral & Channel | Zenforce',
  description: 'Join the Zenforce cybersecurity partner program: refer clients, resell or white-label manual pentesting and AI security, or partner on audits and MSP work.',
  path: '/partners',
  ogImage: '/og/partners',
})

const types = [
  { title: 'Referral partners', body: 'Consultants, CA and legal firms, software agencies and investors whose clients ask for security testing. You introduce; we scope, deliver and report.' },
  { title: 'Channel and resale partners', body: 'MSPs, IT resellers and cloud partners who want to add manual penetration testing and AI security to their own offer, billed through you.' },
  { title: 'Delivery partners', body: 'Development agencies and managed security providers who need white-label or co-branded testing for the products they build or run.' },
  { title: 'Audit ecosystem', body: 'Certification bodies, CPA firms and QSAs. We prepare clients for audit and provide VAPT evidence; you keep full audit independence.' },
]

const steps = [
  { title: 'Introductory call', body: 'We learn about your clients, the services they ask for and how you like to work.' },
  { title: 'Written agreement', body: 'Roles, commercial terms, confidentiality and branding are agreed in writing before the first referral.' },
  { title: 'Joint scoping', body: 'For each opportunity we scope together, so your client gets one clear proposal and a fixed price.' },
  { title: 'Delivery and reporting', body: 'We test, report and retest, under our brand or yours, and keep you informed throughout.' },
]

const faqs = [
  { question: 'Who can join the cybersecurity partner program?', answer: 'Firms whose clients need security testing or compliance readiness: consultancies, CA and legal firms, software agencies, MSPs, cloud resellers and audit firms. Tell us about your clients and we will suggest the right partnership type.' },
  { question: 'Can you deliver testing under our brand?', answer: 'Yes, for channel and delivery partners. White-label and co-branded reports are agreed in the partner agreement, including who communicates with the end client.' },
  { question: 'How are partners paid?', answer: 'Referral fees or resale margins are agreed case by case and written into the partner agreement before any referral. We do not publish standard rates.' },
  { question: 'How do you protect audit independence?', answer: 'We never audit or certify. Certification bodies and CPA firms remain independent: we prepare the client and provide testing evidence, and the auditor forms its own opinion.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Partners', path: '/partners' }]}
        eyebrow="Partners"
        title="A cybersecurity partner program for firms your clients already trust"
        highlight="cybersecurity partner program"
        intro="Our cybersecurity partner program is for consultancies, agencies, MSPs and audit firms whose clients need penetration testing, AI security or compliance readiness. Refer the work, resell it, or deliver it under your own brand, with the same manual-first testing and reports we give our direct clients."
        facts={[
          { label: 'Models', value: 'Refer, resell, white-label' },
          { label: 'Delivery', value: 'Zenforce testers' },
          { label: 'Terms', value: 'Agreed in writing' },
          { label: 'Clients in', value: 'India & abroad' },
        ]}
        primary={{ href: '#apply', label: 'Become a partner' }}
        secondary={{ href: '/company/methodology', label: 'Our methodology' }}
        visual={
          <FactsVisual
            label="partners · program"
            aria="Cybersecurity partner program types: referral, channel, delivery and audit ecosystem"
            rows={[
              { k: 'Referral', v: 'You introduce, we deliver', icon: 'users' },
              { k: 'Channel / resale', v: 'Billed through you', icon: 'building' },
              { k: 'Delivery', v: 'White-label or co-branded', icon: 'doc' },
              { k: 'Audit ecosystem', v: 'Independence kept', icon: 'scale' },
            ]}
            foot="Commercial terms are agreed per partner, in writing."
          />
        }
      />

      <CardGrid id="types" eyebrow="Partnership types" title="Four ways to work with us" items={types} cols={2} alt />

      <ProseSection
        id="why"
        eyebrow="Why partner"
        title="What our cybersecurity partner program gives your clients"
        body={[
          'Your clients get testing that holds up: manual-first, with proof for every finding, fixes their developers can follow, and a retest that shows what changed. That protects your reputation as much as theirs.',
          'You get a specialist team without hiring one. We handle scoping, testing, reporting and retests, including AI and LLM applications that few firms can test today, while you keep the client relationship.',
        ]}
      />

      <CardGrid id="how" eyebrow="How it works" title="From first call to first engagement" items={steps} />

      <div className="pb-12">
        <IssuerNote>We do not issue certificates or SOC reports. Audit partners keep full independence: we prepare clients and provide testing evidence; the auditor decides.</IssuerNote>
      </div>

      <Band id="apply" alt>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="apply" eyebrow="Apply" description="Tell us about your firm and your clients. We reply within a few business days.">
              Become a partner
            </H2>
            <div className="mt-8">
              <TrustLine />
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-bg-0 p-6 md:p-8 lg:col-span-7">
            <EnquiryForm topic="Partnership" idPrefix="partner" messageLabel="Your firm, your clients and the partnership type you’re interested in" cta="Send partnership enquiry" />
          </div>
        </div>
      </Band>

      <FaqSection faqs={faqs} title="Partner program FAQs" />
    </>
  )
}
