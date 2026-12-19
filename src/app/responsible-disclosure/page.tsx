import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { inbox, site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { LegalPage, type LegalSection } from '@/components/company/LegalPage'

export const metadata: Metadata = pageMetadata({
  title: 'Responsible Disclosure Policy | Kunal Namdas',
  description: 'Found a vulnerability on kunalnamdas.github.io? This responsible disclosure policy covers scope, how to report it, what I commit to and safe harbour.',
  path: '/responsible-disclosure',
  ogImage: '/og/responsible-disclosure.png',
})

const d = site.disclosure

const sections: LegalSection[] = [
  {
    title: 'Why this policy exists',
    body: (
      <p>
        I test other people’s systems for a living, so I expect mine to be tested too. This policy explains how to report a vulnerability in this website,
        and what you can expect from me in return. Our machine-readable contact file is at{' '}
        <a href="/.well-known/security.txt">/.well-known/security.txt</a>.
      </p>
    ),
  },
  {
    title: 'Scope',
    body: (
      <>
        <h3>In scope</h3>
        <ul>
          <li>kunalnamdas.github.io, the static website you are reading.</li>
          <li>Public repositories under github.com/KunalNamdas.</li>
        </ul>
        <h3>Out of scope</h3>
        <ul>
          <li>Systems of my clients. If you find an issue in a client’s system, report it to that organisation.</li>
          <li>GitHub Pages itself and other third-party services. Report those to the provider.</li>
          <li>Denial of service, load testing, spam, social engineering and physical attacks.</li>
          <li>Reports from automated scanners without a demonstrated, practical impact.</li>
          <li>Missing best practices with no exploitable consequence, such as a header on a static page with no sensitive actions.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'How to report',
    body: (
      <>
        <p>
          Email <a href={`mailto:${inbox.security}?subject=Vulnerability%20report`}>{inbox.security}</a> with:
        </p>
        <ul>
          <li>The affected URL or component, and the type of issue.</li>
          <li>Step-by-step instructions to reproduce it, with requests, responses or screenshots.</li>
          <li>The impact you believe it has, and any data you accessed.</li>
          <li>How you would like to be credited, if at all.</li>
        </ul>
        {d.pgpKeyUrl ? (
          <p>
            To encrypt your report, use my <a href={d.pgpKeyUrl}>public key</a>.
          </p>
        ) : (
          <p>If your report contains sensitive detail, send a short first message and I will agree a secure channel with you.</p>
        )}
      </>
    ),
  },
  {
    title: 'What I commit to',
    body: (
      <ul>
        <li>Acknowledge your report within {d.acknowledgeBusinessDays} business days.</li>
        <li>Confirm whether I can reproduce the issue and keep you updated as I fix it.</li>
        <li>Tell you when it is resolved, and agree on any public disclosure with you.</li>
        <li>Credit you publicly, with your permission, once the issue is fixed.</li>
      </ul>
    ),
  },
  {
    title: 'Rules for researchers',
    body: (
      <ul>
        <li>Act in good faith and stay within the scope above.</li>
        <li>Access only the minimum data needed to demonstrate the issue. Do not modify, delete or keep other people’s data; stop and report as soon as you reach it.</li>
        <li>Do not degrade the service for other users.</li>
        <li>Give me reasonable time to fix the issue before any public disclosure. I suggest 90 days, or sooner once a fix is live, by agreement.</li>
        <li>Do not ask for payment in exchange for withholding details.</li>
      </ul>
    ),
  },
  {
    title: 'Safe harbour',
    body: (
      <p>
        If you follow this policy, I consider your research authorised, I will not pursue legal action against you for it, and I will not ask law enforcement to act
        against you. If a third party takes action against you for research that complied with this policy, I will make it known that your work was authorised.
      </p>
    ),
  },
  {
    title: 'Rewards',
    body: (
      <p>
        There is no paid bug bounty. I am grateful for every valid report, and happy to credit researchers here and to provide a letter of
        acknowledgement on request.
      </p>
    ),
  },
]

const faqs = [
  { question: 'Do you pay bug bounties?', answer: 'No. I credit researchers publicly with their permission and can provide a letter of acknowledgement for valid reports.' },
  { question: 'I found a vulnerability in one of your clients. Can I report it to you?', answer: 'Please report it directly to that organisation. Client systems are outside the scope of this policy, and I cannot act on them without the client’s authorisation.' },
  { question: 'How quickly will you respond?', answer: `I acknowledge reports within ${d.acknowledgeBusinessDays} business days and keep you updated until the issue is fixed.` },
]

export default function Page() {
  return (
    <LegalPage
      path="/responsible-disclosure"
      eyebrow="Security"
      title="Responsible disclosure policy"
      intro={
        <p>
          Found a vulnerability on this site? Thank you. This policy explains what is in scope, how to report it and how I protect good-faith researchers. For how I
          handle client data during engagements, see the <Link href="/methodology">methodology</Link>.
        </p>
      }
      sections={sections}
      faqs={faqs}
      aside={
        d.acknowledgements.length > 0 && (
          <section aria-labelledby="thanks" className="mt-14">
            <h2 id="thanks" className="scroll-mt-32 text-2xl font-bold text-text-0 md:text-3xl">
              Thanks to these researchers
            </h2>
            <ul className="mt-5 divide-y divide-line rounded-xl border border-line">
              {d.acknowledgements.map((a) => (
                <li key={a.name + a.date} className="flex justify-between gap-4 px-4 py-3 text-sm">
                  {a.url ? (
                    <a href={a.url} rel="noopener noreferrer nofollow" target="_blank" className="text-text-0 hover:text-red-400">
                      {a.name}
                    </a>
                  ) : (
                    <span className="text-text-0">{a.name}</span>
                  )}
                  <time className="font-mono text-xs text-text-2" dateTime={a.date}>
                    {a.date}
                  </time>
                </li>
              ))}
            </ul>
          </section>
        )
      }
    />
  )
}
