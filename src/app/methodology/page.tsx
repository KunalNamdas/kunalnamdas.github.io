import type { Metadata } from 'next'
import { steps } from '@/data/home'
import { pageMetadata } from '@/lib/seo'
import { Band, CardGrid, H2, PageHero, ProseSection, RegulationList } from '@/components/landing/blocks'
import { FlowVisual } from '@/components/company/visuals'
import { ProcessTimeline } from '@/components/sections/ProcessTimeline'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { SeverityBadge } from '@/components/ui/Badge'
import { RedTeamLifecycle } from '@/components/sections/RedTeamLifecycle'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = pageMetadata({
  title: 'Pentest & Red Team Methodology | Kunal Namdas',
  description:
    'My methodology: a 7-step penetration test from scoping to retest, and a 10-step red team lifecycle, built on OWASP, PTES, NIST SP 800-115 and MITRE ATT&CK.',
  path: '/methodology',
  ogImage: '/og/methodology.png',
})

const detail: { step: string; we: string; you: string }[] = [
  {
    step: 'Understand',
    we: 'A 30-minute call about your product, users, data and deadlines. I ask what would hurt most if it leaked or broke.',
    you: 'A clear view of what testing should prove, and for whom.',
  },
  {
    step: 'Scope',
    we: 'Assets, user roles, environments, test windows, exclusions and contacts, written down. NDA and authorisation signed.',
    you: 'A fixed-price proposal and signed rules of engagement.',
  },
  {
    step: 'Test',
    we: 'Manual testing led by your business logic, supported by tools. Critical issues are reported the same day, not saved for the report.',
    you: 'Same-day alerts for anything critical, and status updates during the window.',
  },
  {
    step: 'Explain',
    we: 'Each finding with proof, impact, a CVSS v4.0 vector and fix guidance. A readout call walks your engineers through it.',
    you: 'A report with an executive summary, technical detail and a prioritised fix list.',
  },
  {
    step: 'Fix',
    we: 'I answer your developers’ questions while they remediate and review proposed fixes when asked.',
    you: 'Fixes that address root causes rather than symptoms.',
  },
  {
    step: 'Retest',
    we: 'I verify every reported finding against the fixed system and record its new status.',
    you: 'Updated findings: fixed, partially fixed or open, with evidence.',
  },
  {
    step: 'Evidence',
    we: 'A final report and retest letter mapped to the frameworks you care about.',
    you: 'Evidence for auditors, customers, regulators and your board.',
  },
]

const standards = [
  {
    name: 'OWASP Web Security Testing Guide (WSTG)',
    external: 'https://owasp.org/www-project-web-security-testing-guide/',
    note: 'The test catalogue behind my web application testing.',
    tag: 'Web',
  },
  {
    name: 'OWASP Application Security Verification Standard (ASVS)',
    external: 'https://owasp.org/www-project-application-security-verification-standard/',
    note: 'Verification levels I use to agree depth with you.',
    tag: 'Web',
  },
  {
    name: 'OWASP API Security Top 10 (2023)',
    external: 'https://owasp.org/API-Security/',
    note: 'Coverage baseline for REST and GraphQL APIs, starting with object-level authorisation.',
    tag: 'API',
  },
  {
    name: 'OWASP MASVS and MASTG',
    external: 'https://mas.owasp.org/',
    note: 'Requirements and test guide for Android and iOS apps.',
    tag: 'Mobile',
  },
  {
    name: 'OWASP Top 10 for LLM Applications (2025)',
    external: 'https://genai.owasp.org/llm-top-10/',
    note: 'The risk list my AI, RAG and agent testing maps to.',
    tag: 'AI',
  },
  {
    name: 'PTES (Penetration Testing Execution Standard)',
    external: 'http://www.pentest-standard.org/',
    note: 'The phase structure of an engagement, from pre-engagement to reporting.',
    tag: 'Process',
  },
  {
    name: 'NIST SP 800-115',
    external: 'https://csrc.nist.gov/pubs/sp/800/115/final',
    note: 'NIST’s technical guide to security testing and assessment.',
    tag: 'Process',
  },
  {
    name: 'MITRE ATT&CK',
    external: 'https://attack.mitre.org/',
    note: 'Adversary techniques I map internal network and red team findings to.',
    tag: 'Network',
  },
  {
    name: 'CIS Benchmarks',
    external: 'https://www.cisecurity.org/cis-benchmarks',
    note: 'Configuration baselines for cloud accounts, operating systems and databases.',
    tag: 'Cloud',
  },
  {
    name: 'CVSS v4.0 (FIRST)',
    external: 'https://www.first.org/cvss/v4-0/',
    note: 'How every finding is scored, with the vector string included.',
    tag: 'Scoring',
  },
]

const tools: { area: string; tools: string; use: string }[] = [
  {
    area: 'Recon & OSINT',
    tools: 'Amass, Subfinder, Shodan, theHarvester',
    use: 'External attack surface, people and leaked credentials',
  },
  {
    area: 'Web & API',
    tools: 'Burp Suite Professional, ffuf, sqlmap, Postman',
    use: 'Manual testing of access control, logic and injection',
  },
  {
    area: 'Network & Active Directory',
    tools: 'Nmap, NetExec, Impacket, BloodHound, Responder, Certipy',
    use: 'Internal attack paths, Kerberos and AD CS abuse',
  },
  {
    area: 'Cloud',
    tools: 'Pacu, Prowler, ScoutSuite, ROADtools',
    use: 'IAM escalation and misconfiguration in AWS, Azure and GCP',
  },
  {
    area: 'Mobile',
    tools: 'Frida, objection, jadx, MobSF',
    use: 'Runtime hooking, decompilation and storage review',
  },
  {
    area: 'AI & LLM',
    tools: 'garak, PyRIT, promptfoo, custom payloads',
    use: 'Prompt injection, jailbreak and agent-abuse campaigns',
  },
  {
    area: 'Red team operations',
    tools: 'Sliver or Mythic C2, GoPhish',
    use: 'Scenario-specific, always inside the rules of engagement',
  },
  {
    area: 'Purple teaming',
    tools: 'Atomic Red Team, MITRE Caldera',
    use: 'Replaying techniques to build and verify detections',
  },
]

const approaches = [
  {
    title: 'Black box',
    body: 'I start with only a URL or IP range, like an outside attacker. Realistic for exposure, but time goes into discovery rather than depth.',
  },
  {
    title: 'Grey box (my default)',
    body: 'I get test accounts for each role and basic documentation. It finds the most real issues per testing day, especially access-control flaws.',
  },
  {
    title: 'White box',
    body: 'Source code, architecture and configuration access. Best for high-risk systems and paired with secure code review.',
  },
]

const safety = [
  {
    title: 'Written authorisation first',
    body: 'No testing starts without a signed scope and authorisation from someone entitled to give it, including for cloud and third-party hosted assets.',
  },
  {
    title: 'Agreed test windows',
    body: 'Production testing runs in windows you approve, with named contacts on both sides who can pause the work at any time.',
  },
  {
    title: 'No destructive testing by default',
    body: 'Denial of service, data deletion and load testing are excluded unless explicitly agreed. Proof uses the minimum data needed.',
  },
  {
    title: 'Stop and call',
    body: 'If I see instability, a live intrusion or exposed regulated data, I stop and call you straight away.',
  },
]

const severities: { s: 'critical' | 'high' | 'medium' | 'low' | 'info'; range: string; meaning: string }[] = [
  {
    s: 'critical',
    range: '9.0–10.0',
    meaning: 'Direct path to sensitive data or full compromise. Fix immediately.',
  },
  {
    s: 'high',
    range: '7.0–8.9',
    meaning: 'Serious impact with modest effort. Fix in the current release cycle.',
  },
  { s: 'medium', range: '4.0–6.9', meaning: 'Real weakness with preconditions. Schedule the fix.' },
  { s: 'low', range: '0.1–3.9', meaning: 'Limited impact or hard to exploit. Fix when convenient.' },
  { s: 'info', range: '0.0', meaning: 'Hardening advice or observations without direct risk.' },
]

const faqs = [
  {
    question: 'Which penetration testing methodology do you follow?',
    answer:
      'My engagements follow the PTES phases and NIST SP 800-115, with test cases from the OWASP WSTG, API Security Top 10, MASVS and the OWASP Top 10 for LLM Applications depending on the target. Findings are scored with CVSS v4.0.',
  },
  {
    question: 'Is your testing manual or automated?',
    answer:
      'Manual first. I use tools for coverage and speed, but I verify every reported finding by hand, and the most important ones, like access-control and business-logic flaws, are found by hand.',
  },
  {
    question: 'Will testing affect our production systems?',
    answer:
      'I test production only in windows you approve, avoid destructive techniques unless agreed, and stop immediately if I see instability. Many clients prefer a staging environment that mirrors production.',
  },
  {
    question: 'How do you rate severity?',
    answer:
      'Each finding gets a CVSS v4.0 score and vector, then I adjust the priority for business context, for example whether the affected data is regulated or the endpoint is internet-facing, and explain why.',
  },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Methodology', path: '/methodology' }]}
        eyebrow="How I work"
        title="My penetration testing and red team methodology"
        highlight="penetration testing methodology"
        intro="A penetration testing methodology should make the work predictable for you and unpredictable for attackers. A penetration test runs in seven steps, from understanding your product to evidence your auditor accepts. A red team engagement follows a ten-step lifecycle from rules of engagement to a purple-team replay. Both are built on public standards, so you can check exactly what was covered."
        facts={[
          { label: 'Pentest', value: '7 steps' },
          { label: 'Red team', value: '10 steps' },
          { label: 'Scoring', value: 'CVSS v4.0' },
          { label: 'Retest', value: 'Included' },
        ]}
        primary={{ href: '/contact', label: 'Scope a test' }}
        secondary={{ href: '/resources/sample-security-report', label: 'See a sample report' }}
        visual={
          <FlowVisual
            label="methodology · 7 steps"
            aria="Penetration testing methodology: seven steps from understand to evidence"
            steps={steps.map((s) => ({ title: s.title }))}
            active={2}
            foot="Critical findings are reported the same day."
          />
        }
      />

      <ProseSection
        id="foundation"
        eyebrow="The foundation"
        title="What my penetration testing methodology is built on"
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
        <H2
          id="each-step"
          eyebrow="Step by step"
          description="What I do at each step, and what you have in hand at the end of it."
        >
          What happens at each step
        </H2>
        <div className="border-line mt-10 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="bg-bg-1 text-text-2 font-mono text-[0.65rem] tracking-[0.15em] uppercase">
              <tr>
                <th scope="col" className="w-40 px-5 py-4 font-medium">
                  Step
                </th>
                <th scope="col" className="px-5 py-4 font-medium">
                  What I do
                </th>
                <th scope="col" className="px-5 py-4 font-medium">
                  What you get
                </th>
              </tr>
            </thead>
            <tbody className="divide-line divide-y">
              {detail.map((d, i) => (
                <tr key={d.step} className="align-top">
                  <th scope="row" className="text-text-0 px-5 py-4 font-semibold">
                    <span className="mr-2 font-mono text-xs text-red-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {d.step}
                  </th>
                  <td className="text-text-1 px-5 py-4 leading-relaxed">{d.we}</td>
                  <td className="text-text-1 px-5 py-4 leading-relaxed">{d.you}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <Band id="red-team" alt>
        <H2
          id="red-team"
          eyebrow="Red team lifecycle · 10 steps"
          description="Red teaming tests whether you would detect and stop a real adversary, not just what is vulnerable. Every engagement follows the same ten steps, mapped to MITRE ATT&CK tactics."
        >
          How a red team engagement unfolds
        </H2>
        <RedTeamLifecycle />
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/cybersecurity/red-teaming" arrow>
            Red teaming &amp; adversary simulation
          </Button>
          <Button href="/ai-security" variant="ghost">
            AI &amp; LLM testing methodology
          </Button>
        </div>
      </Band>

      <Band id="tools">
        <H2
          id="tools"
          eyebrow="Toolkit"
          description="Tools give coverage and speed. Every finding is still verified by hand, and the most important ones are found that way."
        >
          The tools I work with
        </H2>
        <div className="border-line mt-10 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-bg-1 text-text-2 font-mono text-[0.65rem] tracking-[0.15em] uppercase">
              <tr>
                <th scope="col" className="w-48 px-5 py-4 font-medium">
                  Area
                </th>
                <th scope="col" className="px-5 py-4 font-medium">
                  Tools
                </th>
                <th scope="col" className="px-5 py-4 font-medium">
                  Used for
                </th>
              </tr>
            </thead>
            <tbody className="divide-line divide-y">
              {tools.map((t) => (
                <tr key={t.area} className="align-top">
                  <th scope="row" className="text-text-0 px-5 py-4 font-semibold">
                    {t.area}
                  </th>
                  <td className="px-5 py-4 font-mono text-[0.8rem] leading-relaxed text-red-400">
                    {t.tools}
                  </td>
                  <td className="text-text-1 px-5 py-4 leading-relaxed">{t.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <RegulationList
        id="standards"
        eyebrow="Standards"
        title="The standards I test against"
        intro="Public, free standards, so you can check exactly what a test covered."
        items={standards}
        alt
      />

      <CardGrid
        id="approach"
        eyebrow="Access level"
        title="Black, grey or white box"
        intro="How much I know at the start decides what a fixed number of testing days can find."
        items={approaches}
      />

      <CardGrid
        id="safety"
        eyebrow="Rules of engagement"
        title="How I keep testing safe"
        items={safety}
        cols={2}
        alt
      />

      <Band id="severity">
        <H2
          id="severity"
          eyebrow="Severity"
          description="CVSS v4.0 qualitative ratings, with the priority adjusted for your business context and explained in the report."
        >
          How I rate findings
        </H2>
        <ul className="mt-10 grid gap-3">
          {severities.map((x) => (
            <li
              key={x.s}
              className="border-line bg-bg-1 flex flex-col gap-3 rounded-xl border p-5 sm:flex-row sm:items-center sm:gap-6"
            >
              <SeverityBadge severity={x.s} className="w-fit" />
              <span className="text-text-0 w-24 shrink-0 font-mono text-sm">{x.range}</span>
              <span className="text-text-1 text-sm">{x.meaning}</span>
            </li>
          ))}
        </ul>
      </Band>

      <FaqSection faqs={faqs} title="Methodology FAQs" />
      <FinalCta />
    </>
  )
}
