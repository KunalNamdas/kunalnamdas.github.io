import type { Metadata } from 'next'
import { steps } from '@/data/home'
import { pageMetadata } from '@/lib/seo'
import { Band, CardGrid, H2, PageHero, ProseSection, RegulationList } from '@/components/landing/blocks'
import { FlowVisual } from '@/components/company/visuals'
import { ProcessTimeline } from '@/components/sections/ProcessTimeline'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { SeverityBadge } from '@/components/ui/Badge'

export const metadata: Metadata = pageMetadata({
  title: 'Penetration Testing Methodology: 7 Steps | Zenforce',
  description: 'Our penetration testing methodology in seven steps, from scoping to retest evidence, built on OWASP, PTES, NIST SP 800-115, MITRE ATT&CK and CVSS v4.0 scoring.',
  path: '/company/methodology',
  ogImage: '/og/company/methodology',
})

const detail: { step: string; we: string; you: string }[] = [
  { step: 'Understand', we: 'A 30-minute call about your product, users, data and deadlines. We ask what would hurt most if it leaked or broke.', you: 'A clear view of what testing should prove, and for whom.' },
  { step: 'Scope', we: 'Assets, user roles, environments, test windows, exclusions and contacts, written down. NDA and authorisation signed.', you: 'A fixed-price proposal and signed rules of engagement.' },
  { step: 'Test', we: 'Manual testing led by your business logic, supported by tools. Critical issues are reported the same day, not saved for the report.', you: 'Same-day alerts for anything critical, and status updates during the window.' },
  { step: 'Explain', we: 'Each finding with proof, impact, a CVSS v4.0 vector and fix guidance. A readout call walks your engineers through it.', you: 'A report with an executive summary, technical detail and a prioritised fix list.' },
  { step: 'Fix', we: 'We answer your developers’ questions while they remediate and review proposed fixes when asked.', you: 'Fixes that address root causes rather than symptoms.' },
  { step: 'Retest', we: 'We verify every reported finding against the fixed system and record its new status.', you: 'Updated findings: fixed, partially fixed or open, with evidence.' },
  { step: 'Evidence', we: 'A final report and retest letter mapped to the frameworks you care about.', you: 'Evidence for auditors, customers, regulators and your board.' },
]

const standards = [
  { name: 'OWASP Web Security Testing Guide (WSTG)', external: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'The test catalogue behind our web application testing.', tag: 'Web' },
  { name: 'OWASP Application Security Verification Standard (ASVS)', external: 'https://owasp.org/www-project-application-security-verification-standard/', note: 'Verification levels we use to agree depth with you.', tag: 'Web' },
  { name: 'OWASP API Security Top 10 (2023)', external: 'https://owasp.org/API-Security/', note: 'Coverage baseline for REST and GraphQL APIs, starting with object-level authorisation.', tag: 'API' },
  { name: 'OWASP MASVS and MASTG', external: 'https://mas.owasp.org/', note: 'Requirements and test guide for Android and iOS apps.', tag: 'Mobile' },
  { name: 'OWASP Top 10 for LLM Applications (2025)', external: 'https://genai.owasp.org/llm-top-10/', note: 'The risk list our AI, RAG and agent testing maps to.', tag: 'AI' },
  { name: 'PTES (Penetration Testing Execution Standard)', external: 'http://www.pentest-standard.org/', note: 'The phase structure of an engagement, from pre-engagement to reporting.', tag: 'Process' },
  { name: 'NIST SP 800-115', external: 'https://csrc.nist.gov/pubs/sp/800/115/final', note: 'NIST’s technical guide to security testing and assessment.', tag: 'Process' },
  { name: 'MITRE ATT&CK', external: 'https://attack.mitre.org/', note: 'Adversary techniques we map internal network and red team findings to.', tag: 'Network' },
  { name: 'CIS Benchmarks', external: 'https://www.cisecurity.org/cis-benchmarks', note: 'Configuration baselines for cloud accounts, operating systems and databases.', tag: 'Cloud' },
  { name: 'CVSS v4.0 (FIRST)', external: 'https://www.first.org/cvss/v4-0/', note: 'How every finding is scored, with the vector string included.', tag: 'Scoring' },
]

const approaches = [
  { title: 'Black box', body: 'We start with only a URL or IP range, like an outside attacker. Realistic for exposure, but time goes into discovery rather than depth.' },
  { title: 'Grey box (our default)', body: 'We get test accounts for each role and basic documentation. It finds the most real issues per testing day, especially access-control flaws.' },
  { title: 'White box', body: 'Source code, architecture and configuration access. Best for high-risk systems and paired with secure code review.' },
]

const safety = [
  { title: 'Written authorisation first', body: 'No testing starts without a signed scope and authorisation from someone entitled to give it, including for cloud and third-party hosted assets.' },
  { title: 'Agreed test windows', body: 'Production testing runs in windows you approve, with named contacts on both sides who can pause the work at any time.' },
  { title: 'No destructive testing by default', body: 'Denial of service, data deletion and load testing are excluded unless explicitly agreed. Proof uses the minimum data needed.' },
  { title: 'Stop and call', body: 'If we see instability, a live intrusion or exposed regulated data, we stop and call you straight away.' },
]

const severities: { s: 'critical' | 'high' | 'medium' | 'low' | 'info'; range: string; meaning: string }[] = [
  { s: 'critical', range: '9.0–10.0', meaning: 'Direct path to sensitive data or full compromise. Fix immediately.' },
  { s: 'high', range: '7.0–8.9', meaning: 'Serious impact with modest effort. Fix in the current release cycle.' },
  { s: 'medium', range: '4.0–6.9', meaning: 'Real weakness with preconditions. Schedule the fix.' },
  { s: 'low', range: '0.1–3.9', meaning: 'Limited impact or hard to exploit. Fix when convenient.' },
  { s: 'info', range: '0.0', meaning: 'Hardening advice or observations without direct risk.' },
]

const faqs = [
  { question: 'Which penetration testing methodology do you follow?', answer: 'Our engagements follow the PTES phases and NIST SP 800-115, with test cases from the OWASP WSTG, API Security Top 10, MASVS and the OWASP Top 10 for LLM Applications depending on the target. Findings are scored with CVSS v4.0.' },
  { question: 'Is your testing manual or automated?', answer: 'Manual first. We use tools for coverage and speed, but every reported finding is verified by a tester, and the most important ones, like access-control and business-logic flaws, are found by hand.' },
  { question: 'Will testing affect our production systems?', answer: 'We test production only in windows you approve, avoid destructive techniques unless agreed, and stop immediately if we see instability. Many clients prefer a staging environment that mirrors production.' },
  { question: 'How do you rate severity?', answer: 'Each finding gets a CVSS v4.0 score and vector, then we adjust the priority for business context, for example whether the affected data is regulated or the endpoint is internet-facing, and explain why.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Methodology', path: '/company/methodology' }]}
        eyebrow="How we work"
        title="Our penetration testing methodology, in seven steps"
        highlight="penetration testing methodology"
        intro="A penetration testing methodology should make the work predictable for you and unpredictable for attackers. Ours runs in seven steps, from understanding your product to evidence your auditor accepts, and it is built on public standards so you can check exactly what was covered."
        facts={[
          { label: 'Steps', value: '7, start to evidence' },
          { label: 'Default', value: 'Grey box' },
          { label: 'Scoring', value: 'CVSS v4.0' },
          { label: 'Retest', value: 'Included' },
        ]}
        primary={{ href: '/contact', label: 'Scope a test' }}
        secondary={{ href: '/resources/sample-security-report', label: 'See a sample report' }}
        visual={<FlowVisual label="methodology · 7 steps" aria="Penetration testing methodology: seven steps from understand to evidence" steps={steps.map((s) => ({ title: s.title }))} active={2} foot="Critical findings are reported the same day." />}
      />

      <ProseSection
        id="foundation"
        eyebrow="The foundation"
        title="What our penetration testing methodology is built on"
        body={[
          'Most testing goes wrong in the same places. The scope is vague, so important systems are missed. The tester has no accounts, so a week goes on the login page. The report lists scanner output without proof, so engineers argue with it instead of fixing it. Nobody retests, so nobody knows whether the fixes worked.',
          'Each step below exists to stop one of those failures. Scoping fixes what is in and out before work starts. Grey-box access puts testing time where the risk is. Proof and CVSS v4.0 vectors make every finding verifiable. The retest closes the loop and produces evidence that stands up to an auditor.',
        ]}
        glance={[
          { label: 'Process', value: 'PTES, NIST SP 800-115' },
          { label: 'Test cases', value: 'OWASP WSTG, API Top 10, MASVS, LLM Top 10' },
          { label: 'Mapping', value: 'MITRE ATT&CK, CIS Benchmarks' },
          { label: 'Scoring', value: 'CVSS v4.0 + business context' },
        ]}
      />

      <ProcessTimeline />

      <Band id="each-step">
        <H2 id="each-step" eyebrow="Step by step" description="What we do at each step, and what you have in hand at the end of it.">
          What happens at each step
        </H2>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="bg-bg-1 font-mono text-[0.65rem] tracking-[0.15em] text-text-2 uppercase">
              <tr>
                <th scope="col" className="w-40 px-5 py-4 font-medium">Step</th>
                <th scope="col" className="px-5 py-4 font-medium">What we do</th>
                <th scope="col" className="px-5 py-4 font-medium">What you get</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {detail.map((d, i) => (
                <tr key={d.step} className="align-top">
                  <th scope="row" className="px-5 py-4 font-semibold text-text-0">
                    <span className="mr-2 font-mono text-xs text-red-400">{String(i + 1).padStart(2, '0')}</span>
                    {d.step}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-text-1">{d.we}</td>
                  <td className="px-5 py-4 leading-relaxed text-text-1">{d.you}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <RegulationList id="standards" eyebrow="Standards" title="The standards we test against" intro="Public, free standards, so you can check exactly what a test covered." items={standards} alt />

      <CardGrid id="approach" eyebrow="Access level" title="Black, grey or white box" intro="How much we know at the start decides what a fixed number of testing days can find." items={approaches} />

      <CardGrid id="safety" eyebrow="Rules of engagement" title="How we keep testing safe" items={safety} cols={2} alt />

      <Band id="severity">
        <H2 id="severity" eyebrow="Severity" description="CVSS v4.0 qualitative ratings, with the priority adjusted for your business context and explained in the report.">
          How we rate findings
        </H2>
        <ul className="mt-10 grid gap-3">
          {severities.map((x) => (
            <li key={x.s} className="flex flex-col gap-3 rounded-xl border border-line bg-bg-1 p-5 sm:flex-row sm:items-center sm:gap-6">
              <SeverityBadge severity={x.s} className="w-fit" />
              <span className="w-24 shrink-0 font-mono text-sm text-text-0">{x.range}</span>
              <span className="text-sm text-text-1">{x.meaning}</span>
            </li>
          ))}
        </ul>
      </Band>

      <FaqSection faqs={faqs} title="Methodology FAQs" />
      <FinalCta />
    </>
  )
}
