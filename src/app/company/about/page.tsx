import type { Metadata } from 'next'
import Image from 'next/image'
import { has, site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { Band, CardGrid, H2, IssuerNote, LinkCards, PageHero, ProseSection } from '@/components/landing/blocks'
import { FactsVisual } from '@/components/company/visuals'
import { OfficeBlock } from '@/components/company/OfficeBlock'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { DevPlaceholder } from '@/components/ui/DevPlaceholder'
import { Icon } from '@/components/ui/Icon'

export const metadata: Metadata = pageMetadata({
  title: 'About Zenforce: Offensive Security Company, Pune | Zenforce',
  description: 'Zenforce is an offensive security company in Pune: manual-first penetration testing, AI security and audit readiness, explained in plain English and retested.',
  path: '/company/about',
  ogImage: '/og/company/about',
})

const values = [
  { title: 'Manual first', body: 'Scanners find the obvious. The findings that hurt, such as broken access control, business logic and chained attacks, come from a person who understands your product.' },
  { title: 'Proof over opinion', body: 'Every finding comes with evidence: the request, the response, the screenshot and the impact. If we cannot prove it, we say it is a risk, not a vulnerability.' },
  { title: 'Plain English', body: 'Executives get a summary they can act on. Engineers get reproduction steps and fixes for their stack. Nobody gets a 300-page scanner export.' },
  { title: 'Honest about limits', body: 'We do not issue certificates or SOC reports, and we never call a single pentest “compliance”. We tell you what a test does and does not prove.' },
  { title: 'Fix, then retest', body: 'A report is only useful once the issues are fixed. One retest of reported findings is part of the engagement, and the final report shows what changed.' },
  { title: 'Confidential by default', body: 'NDA before scoping, minimum data during testing, encrypted evidence, and deletion after an agreed period. Your findings are nobody’s marketing material.' },
]

const team = site.team
const teamCerts = site.certifications.team
const companyCerts = site.certifications.company

const faqs = [
  { question: 'Where is Zenforce based?', answer: 'Our office is in Pune, Maharashtra. We test for clients across India and in the UAE, USA, UK, Australia and Singapore, remotely and on-site when the work needs it.' },
  { question: 'What kind of offensive security company is Zenforce?', answer: 'We focus on manual-first penetration testing and VAPT for web, API, mobile, network and cloud, AI and LLM security testing, and compliance readiness for frameworks such as ISO 27001, SOC 2, PCI DSS and the DPDP Act.' },
  { question: 'Do you issue ISO 27001 certificates or SOC 2 reports?', answer: 'No. Certificates are issued by accredited certification bodies and SOC reports by licensed CPA firms. We get you audit-ready, provide the VAPT evidence and stay with you through the audit.' },
  { question: 'Who will actually test our systems?', answer: 'The testers working on your engagement are named in the proposal, and the same people run your readout call and the retest. Work is never passed to an unnamed subcontractor.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'About Zenforce', path: '/company/about' }]}
        eyebrow="About Zenforce"
        title="An offensive security company that tests like attackers and explains like engineers"
        highlight="offensive security company"
        intro="Zenforce is an offensive security company in Pune. We break into web apps, APIs, cloud accounts and AI systems the way real attackers would, with permission, then help your team fix what we find and prove it with a retest. Compliance work builds on the same testing, so the evidence your auditor sees is real."
        facts={[
          { label: 'Based in', value: 'Pune, India' },
          { label: 'Approach', value: 'Manual-first' },
          { label: 'Retest', value: 'Included' },
          { label: 'Markets', value: `${site.areaServed.length} countries` },
        ]}
        primary={{ href: '/contact', label: 'Talk to a tester' }}
        secondary={{ href: '/company/methodology', label: 'See how we work' }}
        visual={
          <FactsVisual
            label="zenforce · about"
            aria="Offensive security company facts: Pune base, manual-first testing, standards and included retest"
            rows={[
              { k: 'Head office', v: 'Pune, Maharashtra', icon: 'pin' },
              { k: 'Testing', v: 'Manual-first, tool-assisted', icon: 'target' },
              { k: 'Standards', v: 'OWASP · PTES · NIST', icon: 'book' },
              { k: 'AI security', v: 'OWASP LLM Top 10', icon: 'brain' },
              { k: 'Retest', v: 'One round included', icon: 'check' },
              { k: 'Confidentiality', v: 'NDA before scoping', icon: 'lock' },
            ]}
            foot="Offensive security. Practical compliance."
          />
        }
      />

      <ProseSection
        id="story"
        eyebrow="Why we exist"
        title="Why we built an offensive security company around proof"
        body={[
          'Two things kept coming up when we talked to engineering and compliance teams. The first was penetration test reports that were really scanner output with a logo on top: hundreds of “findings”, few of them real, and none of the business-logic flaws that attackers actually use. The second was compliance projects that ended with a certificate on the wall and the same weaknesses in production.',
          'Zenforce exists to close that gap. We test the way an attacker would, by hand and with context, and we report only what we can prove. We explain each finding in language a developer can act on and an executive can weigh. Then we retest, because a report nobody acts on protects no one.',
          'The same evidence drives our compliance work. When an ISO 27001 auditor, a SOC 2 auditor or a bank’s vendor-risk team asks for proof of testing, you hand over a report that reflects how your systems really behave.',
        ]}
        glance={[
          { label: 'What we test', value: 'Web, API, mobile, network, cloud, AI/LLM' },
          { label: 'Compliance', value: 'ISO 27001, SOC 2, PCI DSS, DPDP, RBI, SEBI' },
          { label: 'Clients in', value: site.areaServed.join(', ') },
          { label: 'Delivery', value: 'Remote, on-site on request' },
        ]}
      />

      <CardGrid id="values" eyebrow="What we stand for" title="Six principles behind every engagement" items={values} alt />

      {has(team) ? (
        <Band id="team">
          <H2 id="team" eyebrow="The team" description="The people who scope, test and report your engagement.">
            The offensive security team
          </H2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <li key={m.name} className="rounded-2xl border border-line bg-bg-1 p-6">
                <div className="flex items-center gap-4">
                  {m.photo ? (
                    <Image src={m.photo} alt={`${m.name}, ${m.role} at Zenforce`} width={64} height={64} className="h-16 w-16 rounded-full object-cover" />
                  ) : (
                    <span aria-hidden className="grid h-16 w-16 place-items-center rounded-full border border-line bg-bg-0 font-display text-xl font-semibold text-red-400">
                      {m.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-text-0">{m.name}</p>
                    <p className="text-sm text-text-2">{m.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-text-1">{m.bio}</p>
                {m.certifications.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${m.name}'s certifications`}>
                    {m.certifications.map((c) => (
                      <li key={c} className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] text-text-1">{c}</li>
                    ))}
                  </ul>
                )}
                {m.linkedin && (
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-red-400 hover:underline">
                    <Icon name="linkedin" className="h-4 w-4" /> LinkedIn
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Band>
      ) : (
        <div className="container-site py-6">
          <DevPlaceholder label="TEAM_CARDS: add people to site.team (photo, role, bio, certifications)" />
        </div>
      )}

      {has([...teamCerts, ...companyCerts]) ? (
        <Band id="certifications" alt>
          <H2 id="certifications" eyebrow="Credentials" description="Each credential links to the issuer’s verification page where one exists.">
            Certifications held
          </H2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[...companyCerts, ...teamCerts].map((c) => (
              <li key={c.name + (c.credentialId ?? '')} className="rounded-xl border border-line bg-bg-0 p-5">
                <p className="font-semibold text-text-0">{c.name}</p>
                <p className="mt-1 text-sm text-text-2">{c.issuer}</p>
                {c.verifyUrl && (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs text-red-400 hover:underline">
                    Verify <Icon name="external" className="h-3 w-3" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Band>
      ) : (
        <div className="container-site pb-6">
          <DevPlaceholder label="CERTIFICATIONS: add verifiable entries to site.certifications" />
        </div>
      )}

      <LinkCards
        id="what-we-do"
        eyebrow="What we do"
        title="Where to go next"
        items={[
          { href: '/cybersecurity/penetration-testing', name: 'Penetration testing', body: 'Manual-first testing for web apps, APIs, mobile apps, networks and cloud.' },
          { href: '/ai-security', name: 'AI and LLM security', body: 'Chatbots, RAG pipelines and agents tested against the OWASP Top 10 for LLM Applications.' },
          { href: '/compliance', name: 'Compliance readiness', body: 'ISO 27001, SOC 2, PCI DSS, DPDP and Indian regulators, with VAPT evidence built in.' },
          { href: '/company/methodology', name: 'Our methodology', body: 'The seven steps from first call to audit-ready evidence, and the standards behind them.' },
          { href: '/company/trust', name: 'Trust and data handling', body: 'How we protect your data before, during and after an engagement.' },
          { href: '/case-studies', name: 'Case studies', body: 'Illustrative engagements showing how attacks unfold and how they were fixed.' },
        ]}
      />

      <Band id="office" alt>
        <H2 id="office" eyebrow="Visit us" description="Our team works from Pune and serves clients in India and abroad.">
          Our office in Pune
        </H2>
        <div className="mt-10">
          <OfficeBlock />
        </div>
      </Band>

      <div className="py-12">
        <IssuerNote>
          Zenforce provides readiness, gap assessment, implementation support, VAPT evidence and audit support. ISO certificates are issued by accredited certification bodies
          and SOC 1 / SOC 2 reports by licensed CPA firms. We get you audit-ready and stay with you through the audit.
        </IssuerNote>
      </div>

      <FaqSection faqs={faqs} title="About Zenforce: FAQs" />
      <FinalCta />
    </>
  )
}
