import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { Band, CardGrid, H2, IssuerNote, PageHero, ProseSection } from '@/components/landing/blocks'
import { FlowVisual } from '@/components/company/visuals'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { Icon } from '@/components/ui/Icon'

export const metadata: Metadata = pageMetadata({
  title: 'Pentest Data Handling, NDA & Security | Zenforce',
  description: 'Our pentest data handling: NDA before scoping, minimal data access, encrypted evidence and reports, named testers, and deletion on an agreed schedule.',
  path: '/company/trust',
  ogImage: '/og/company/trust',
})

const t = site.trust
const retention = t.evidenceRetentionDays
  ? `Test evidence and working data are deleted ${t.evidenceRetentionDays} days after the final report, unless your contract sets a different period.`
  : 'Test evidence and working data are deleted at the end of the retention period agreed in your engagement letter.'
const reportRetention = t.reportRetentionDays
  ? `We keep a copy of the final report for ${t.reportRetentionDays} days so we can re-issue it to you, then delete it.`
  : 'We keep a copy of the final report only as long as your engagement letter allows, so we can re-issue it to you.'

const before = [
  { title: 'NDA before scoping', body: 'A mutual NDA is signed before you share architecture diagrams, credentials or anything sensitive. You can use your own template.' },
  { title: 'Written authorisation', body: 'A signed scope and rules of engagement name every asset, environment, test window and contact. Nothing outside it is touched.' },
  { title: 'Data processing agreement', body: 'Where testing may expose personal data, we sign a DPA that reflects the DPDP Act and, for EU or UK data, the GDPR.' },
  { title: 'Named testers', body: 'The proposal names who will test. Every tester is bound by a confidentiality agreement before working on your engagement.' },
]

const during = [
  { title: 'Minimum necessary access', body: 'We prove impact with the smallest possible sample, such as one record or a redacted screenshot, never a bulk export of your data.' },
  { title: 'Test accounts, not real users', body: 'We ask for dedicated test accounts for each role, so no real customer’s session or data is used to demonstrate a finding.' },
  { title: 'Credentials handled once', body: 'Test credentials and keys are shared through a secure channel, stored encrypted, and we ask you to rotate them when testing ends.' },
  { title: 'Stop on sensitive exposure', body: 'If we reach regulated data, health records or card data, we stop, record the minimum evidence and tell you immediately.' },
]

const after = [
  { title: 'Encrypted report delivery', body: 'Reports are delivered encrypted to named recipients only, with the password or link sent through a separate channel.' },
  { title: 'Retention you agree', body: retention },
  { title: 'Report copies', body: reportRetention },
  { title: 'Deletion on request', body: 'Ask us to delete engagement data early and we will, then confirm the deletion in writing.' },
]

const faqs = [
  { question: 'Will you sign our NDA?', answer: 'Yes. We sign an NDA before scoping by default and are happy to use your template. Our own mutual NDA is available if you do not have one.' },
  { question: 'Do you keep copies of our data after the pentest?', answer: 'Only for the retention period agreed in your engagement letter. After that, evidence and working data are deleted. You can ask for earlier deletion and a written confirmation.' },
  { question: 'Who can see our findings?', answer: 'Only the testers and reviewer named for your engagement, and the recipients you name. We never use client findings in marketing; our case studies are illustrative and anonymised.' },
  { question: 'How do you send the report?', answer: 'Encrypted, to named recipients only. The password or download link goes through a separate channel, such as a phone call or a different messaging app.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Trust & data handling', path: '/company/trust' }]}
        eyebrow="Trust"
        title="Pentest data handling: how we protect your data before, during and after testing"
        highlight="Pentest data handling"
        intro="Pentest data handling matters because a security test gives an outside team unusual access: credentials, architecture, and sometimes a path to your most sensitive records. This page sets out how we limit that access, protect what we see, and remove it when the work is done."
        facts={[
          { label: 'NDA', value: 'Before scoping' },
          { label: 'Evidence', value: 'Encrypted' },
          { label: 'Testers', value: 'Named upfront' },
          { label: 'Deletion', value: 'On schedule' },
        ]}
        primary={{ href: '/contact', label: 'Ask about our process' }}
        secondary={{ href: '/responsible-disclosure', label: 'Report a vulnerability' }}
        visual={
          <FlowVisual
            label="engagement · data lifecycle"
            aria="Pentest data handling lifecycle: NDA, authorisation, minimal access, encrypted evidence, encrypted report, deletion"
            steps={[
              { title: 'NDA signed', note: 'Before anything sensitive is shared' },
              { title: 'Scope authorised', note: 'Assets, windows, contacts in writing' },
              { title: 'Minimal access', note: 'Test accounts, smallest proof' },
              { title: 'Evidence encrypted', note: 'Named team only' },
              { title: 'Report delivered', note: 'Encrypted, named recipients' },
              { title: 'Data deleted', note: 'At the agreed retention date' },
            ]}
            active={3}
          />
        }
      />

      <ProseSection
        id="principles"
        eyebrow="Principles"
        title="Why pentest data handling is part of the service"
        body={[
          'A penetration test is only safe to buy if you can trust what happens to the access you hand over. A tester may hold admin credentials, see customer records while proving an access-control flaw, or map your network in more detail than your own documentation. Handled carelessly, the test itself becomes a risk.',
          'Our approach rests on three ideas: agree everything in writing before work starts, take the minimum data needed to prove a finding, and delete what we hold once it has served its purpose. The sections below describe how that works in practice.',
        ]}
      />

      <CardGrid id="before" eyebrow="Before testing" title="Agreements in place before we touch anything" items={before} cols={2} alt />
      <CardGrid id="during" eyebrow="During testing" title="Taking only what we need to prove a finding" items={during} cols={2} />
      <CardGrid id="after" eyebrow="After testing" title="Reports, retention and deletion" items={after} cols={2} alt />

      <Band id="our-security">
        <H2 id="our-security" eyebrow="Our own security" description="A security company should be held to the standard it sells.">
          How we secure our own house
        </H2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { icon: 'shield' as const, title: 'Hardened website', body: 'Strict Content Security Policy, HSTS, no framing, and server-side validation, rate limiting and bot checks on every form.' },
            { icon: 'flag' as const, title: 'Open to reports', body: 'A published responsible disclosure policy with safe harbour, and a security.txt file for researchers.', href: '/responsible-disclosure' },
            { icon: 'doc' as const, title: 'Honest claims', body: 'We publish no client names, logos, testimonials or certifications we cannot verify. Case studies are labelled illustrative.' },
          ].map((c) => (
            <li key={c.title} className="rounded-2xl border border-line bg-bg-1 p-6">
              <Icon name={c.icon} className="h-6 w-6 text-red-400" />
              <h3 className="mt-4 text-lg font-semibold text-text-0">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-1">{c.body}</p>
              {c.href && (
                <Link href={c.href} className="mt-4 inline-flex items-center gap-1.5 text-sm text-red-400 hover:underline">
                  Read the policy <Icon name="arrow" className="h-3.5 w-3.5" />
                </Link>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-text-2">
          Machine-readable security contact:{' '}
          <a href="/.well-known/security.txt" className="font-mono text-red-400 underline decoration-red-400/40 underline-offset-2 hover:decoration-red-400">
            /.well-known/security.txt
          </a>
        </p>
      </Band>

      <div className="pb-12">
        <IssuerNote>
          Independence matters in compliance. We prepare you for audits and provide VAPT evidence; certificates are issued by accredited certification bodies and SOC reports
          by licensed CPA firms, never by us.
        </IssuerNote>
      </div>

      <FaqSection faqs={faqs} title="Trust and data handling FAQs" />
      <FinalCta />
    </>
  )
}
