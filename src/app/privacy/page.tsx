import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { addressLine, entityName, inbox, site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { LegalPage, type LegalSection } from '@/components/company/LegalPage'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy: DPDP Act & GDPR | Zenforce',
  description: 'How Zenforce collects, uses and protects personal data from this website and enquiries, your rights under India’s DPDP Act and the GDPR, and who to contact.',
  path: '/privacy',
  ogImage: '/og/privacy',
})

const officer = site.legal.grievanceOfficer
const address = addressLine()

const sections: LegalSection[] = [
  {
    title: 'Who we are',
    body: (
      <>
        <p>
          This website, gozenforce.com, is operated by {entityName} (“Zenforce”, “we”, “us”), an offensive security and compliance company based in Pune, Maharashtra,
          India{address ? `, at ${address}` : ''}.
        </p>
        <p>
          For personal data collected through this website, we are the <strong>Data Fiduciary</strong> under India’s Digital Personal Data Protection Act, 2023 (DPDP Act)
          and the <strong>controller</strong> under the EU and UK General Data Protection Regulation (GDPR), where those laws apply to you.
        </p>
      </>
    ),
  },
  {
    title: 'What this policy covers',
    body: (
      <>
        <p>
          This policy covers personal data we collect when you visit this website, fill in a form, download a resource, book a call, or contact us by email, phone or
          WhatsApp.
        </p>
        <p>
          It does <strong>not</strong> cover data we access while testing a client’s systems. That data is governed by the engagement contract, the NDA and, where personal
          data is involved, a data processing agreement. Our <Link href="/company/trust">trust and data handling page</Link> explains how we treat it.
        </p>
      </>
    ),
  },
  {
    title: 'Personal data we collect',
    body: (
      <>
        <h3>Data you give us</h3>
        <ul>
          <li>Quote and contact forms: name, work email, company, role, phone number (optional), country, the services you are interested in, scope and timeline answers, and your message.</li>
          <li>Resource downloads: name, work email and company.</li>
          <li>Emails, calls, WhatsApp messages and booked meetings: whatever you choose to share with us.</li>
        </ul>
        <h3>Data collected automatically</h3>
        <ul>
          <li>Server and security logs: IP address, browser type, the page requested and the time. We use these to keep the site secure and to stop form abuse (rate limiting).</li>
          <li>Analytics, only if you allow it: Google Analytics 4 records pages viewed, device type, approximate location (country or city) and how you arrived. It is off until you accept it in the cookie banner.</li>
        </ul>
        <p>
          Please do not send us passwords, secrets or sensitive personal data through the forms. If you need to share credentials for a test, we will arrange a secure
          channel after the NDA is signed.
        </p>
      </>
    ),
  },
  {
    title: 'Why we use it, and on what basis',
    body: (
      <>
        <ul>
          <li>
            <strong>To answer your enquiry and prepare a quote.</strong> Under the DPDP Act we rely on the consent you give when you submit the form, and on your voluntarily
            providing the data for this purpose. Under the GDPR the basis is taking steps at your request before entering into a contract, and our legitimate interest in
            responding to business enquiries.
          </li>
          <li>
            <strong>To send a resource you asked for</strong> and, at most, a short follow-up about it. Consent under the DPDP Act; legitimate interests under the GDPR. You
            can tell us to stop at any time.
          </li>
          <li>
            <strong>To keep this website secure</strong> and prevent spam and abuse. Legitimate interests, and legitimate uses permitted by law.
          </li>
          <li>
            <strong>To understand how the site is used</strong> (analytics). Consent only. Nothing loads unless you accept.
          </li>
          <li>
            <strong>To meet legal obligations</strong>, such as tax records once you become a client or responding to lawful requests from authorities.
          </li>
        </ul>
        <p>We do not sell personal data, use it for advertising profiles, or make automated decisions about you that have legal or similar effects.</p>
      </>
    ),
  },
  {
    title: 'Who we share it with',
    body: (
      <>
        <p>We share personal data only with service providers that process it on our behalf and under our instructions, in these categories:</p>
        <ul>
          <li>Website hosting and content delivery.</li>
          <li>Email delivery, and the CRM or spreadsheet where enquiries are logged.</li>
          <li>Bot protection (Cloudflare Turnstile), if enabled on our forms.</li>
          <li>Google Analytics, only if you consent.</li>
          <li>Google Maps and our scheduling provider, only when you click to load the map or the booking calendar on our pages.</li>
        </ul>
        <p>
          We may also disclose data where the law requires it, to protect our rights, or as part of a merger or acquisition, in which case this policy would continue to
          apply to your data.
        </p>
      </>
    ),
  },
  {
    title: 'Transfers outside India',
    body: (
      <p>
        Some of our service providers may store or process data outside India. The DPDP Act allows such transfers except to countries the Government of India restricts by
        notification, and we will follow any such restriction. If you are in the EEA or the UK, transfers of your data out of those regions rely on appropriate safeguards,
        such as the European Commission’s Standard Contractual Clauses, where they are required.
      </p>
    ),
  },
  {
    title: 'How long we keep it',
    body: (
      <>
        <p>We keep personal data only for as long as we need it for the purpose it was collected for:</p>
        <ul>
          <li>Enquiries that do not become an engagement: long enough to answer and follow up, then deleted or anonymised under our retention schedule.</li>
          <li>Client contacts and contract records: for the engagement, then as long as tax and company law require.</li>
          <li>Security logs: for a short period, unless needed to investigate an incident.</li>
          <li>Analytics: no longer than the retention period we set in Google Analytics.</li>
        </ul>
        <p>If you withdraw consent or ask us to erase your data, we delete it unless the law requires us to keep it.</p>
      </>
    ),
  },
  {
    title: 'Your rights',
    body: (
      <>
        <h3>Under the DPDP Act (India)</h3>
        <ul>
          <li>Get a summary of the personal data we process about you and how we process it.</li>
          <li>Have inaccurate or incomplete data corrected, completed or updated.</li>
          <li>Have your data erased when it is no longer needed, or when you withdraw consent.</li>
          <li>Withdraw consent at any time, as easily as you gave it.</li>
          <li>Have a grievance addressed by us, and then, if unresolved, complain to the Data Protection Board of India.</li>
          <li>Nominate another person to exercise your rights in the event of death or incapacity.</li>
        </ul>
        <h3>Under the GDPR (EEA and UK)</h3>
        <ul>
          <li>Access, rectification, erasure, restriction of processing and data portability.</li>
          <li>Object to processing based on legitimate interests, and withdraw consent at any time.</li>
          <li>Complain to your local data protection supervisory authority.</li>
        </ul>
        <p>
          To exercise any right, email <a href={`mailto:${inbox.privacy}`}>{inbox.privacy}</a>. We may ask you to confirm your identity. We reply within one month, and
          always within the time the applicable law requires.
        </p>
      </>
    ),
  },
  {
    title: 'Children',
    body: <p>This website is meant for businesses. It is not directed at children (under 18 under the DPDP Act), and we do not knowingly collect their personal data.</p>,
  },
  {
    title: 'How we protect it',
    body: (
      <p>
        The site is served only over HTTPS with strict security headers. Form submissions are validated on the server, rate limited and screened for bots, and only the
        people who handle enquiries can see them. No system is perfectly secure. If a breach affects your personal data, we will notify you and the relevant authority as
        the law requires.
      </p>
    ),
  },
  {
    title: 'Cookies and similar technologies',
    body: (
      <p>
        We set no advertising cookies. Analytics cookies are used only with your consent. Our <Link href="/cookies">cookie policy</Link> lists everything stored on your
        device and how to change your choice.
      </p>
    ),
  },
  {
    title: 'Changes to this policy',
    body: <p>We will update this page when our practices change and revise the “last updated” date above. For significant changes, we will make the update prominent on the site.</p>,
  },
  {
    title: 'Contact and grievance officer',
    body: (
      <>
        <p>
          For privacy questions, requests or grievances, contact {officer ? `${officer.name}, our grievance officer, at ` : 'us at '}
          <a href={`mailto:${inbox.privacy}`}>{inbox.privacy}</a>
          {address ? `, or write to ${entityName}, ${address}` : ''}.
        </p>
        <p>
          To report a security vulnerability in our own systems, follow our <Link href="/responsible-disclosure">responsible disclosure policy</Link> instead.
        </p>
      </>
    ),
  },
]

const faqs = [
  { question: 'Do you sell or share my data for advertising?', answer: 'No. We do not sell personal data, and we do not use advertising cookies or build advertising profiles. Data is shared only with service providers that help us run the site and answer enquiries.' },
  { question: 'Can I ask you to delete my enquiry?', answer: `Yes. Email ${inbox.privacy} and we will erase your data unless the law requires us to keep part of it, for example invoices for existing clients.` },
  { question: 'Does this policy cover data you see during a penetration test?', answer: 'No. Data accessed during testing is covered by the engagement contract, the NDA and, where relevant, a data processing agreement. Our trust page explains how we handle it.' },
]

export default function Page() {
  return (
    <LegalPage
      path="/privacy"
      eyebrow="Legal"
      title="Privacy policy"
      intro={<p>How we collect, use and protect personal data from this website, written to meet India’s DPDP Act and the GDPR. Short version: we collect what we need to reply to you, analytics only runs if you allow it, and we never sell your data.</p>}
      sections={sections}
      faqs={faqs}
    />
  )
}
