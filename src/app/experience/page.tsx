import type { Metadata } from 'next'
import { has, site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { Band, H2, LinkCards, PageHero } from '@/components/landing/blocks'
import { FlowVisual } from '@/components/company/visuals'
import {
  AchievementList,
  CertificationList,
  JourneyTimeline,
  RoleList,
  SkillMatrix,
  type Milestone,
  type SkillArea,
} from '@/components/sections/ExperienceBlocks'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'

const path = '/experience'

export const metadata: Metadata = pageMetadata({
  title: 'Experience & Skills: AI Security, Red Team | Kunal Namdas',
  description:
    'Kunal Namdas: skills in AI and LLM security, red teaming, Active Directory, web, API and cloud pentesting, plus education and a public research record.',
  path,
  ogImage: '/og/experience.png',
})

const gh = (r: string) => `https://github.com/KunalNamdas/${r}`

/** Newest first. Every entry is checkable: dates come from the repositories and education records. */
const journey: Milestone[] = [
  {
    when: 'Nov – Dec 2026',
    kind: 'open-source',
    title: 'LLM, agentic AI, RAG and AWS pentest methodology',
    body: 'Published architecture flows and step-by-step methodology for testing LLM applications, autonomous agents, RAG pipelines and AWS accounts: where untrusted input enters, what to test at each hop, and how findings chain.',
    links: [
      { label: 'AI-LLM-Application', href: gh('AI-LLM-Application') },
      { label: 'Cloud-Pentest', href: gh('Cloud-Pentest') },
    ],
  },
  {
    when: 'Apr 2026',
    kind: 'open-source',
    title: 'Attack maps for AI systems and every industry',
    body: 'Deep flow analysis for seven kinds of AI system, from agentic AI and chatbots to computer vision and speech, plus attack maps of real application flows by industry and a practical OWASP Top 10 guide.',
    links: [
      { label: 'AI-APPLICATION-ATTACK-MAPS', href: gh('AI-APPLICATION-ATTACK-MAPS') },
      { label: 'ATTACK-MAPS-FOR-EVERY-INDUSTRY', href: gh('ATTACK-MAPS-FOR-EVERY-INDUSTRY') },
      { label: 'OWASP-TOP-10-MASTER-GUIDE', href: gh('OWASP-TOP-10-MASTER-GUIDE') },
    ],
  },
  {
    when: 'Dec 2025',
    kind: 'certification',
    title: 'Certified Red Team Operations Management (CRTOM)',
    body: 'Passed the Red Team Leaders exam on advanced red team operations and governance: planning, running and managing adversary simulation engagements.',
    links: [
      { label: 'Verify CRTOM', href: 'https://courses.redteamleaders.com/exam-completion/60bd777531e99c2b' },
    ],
  },
  {
    when: 'Aug – Oct 2024',
    kind: 'open-source',
    title: 'Exploitation and code-analysis tooling',
    body: 'A proof-of-concept for exploiting CORS misconfigurations, and a JAR analyser that checks dependencies for known CVEs and runs static analysis.',
    links: [
      { label: 'CORSExploit-POC', href: gh('CORSExploit-POC') },
      { label: 'JarScanner', href: gh('JarScanner') },
    ],
  },
  {
    when: 'Jul 2024',
    kind: 'open-source',
    title: 'Recon and cloud security tools',
    body: 'Python tools for reconnaissance and triage: Google dork automation, domain and IP inspection, subdomain discovery from certificate logs, VirusTotal analysis, and an AWS GuardDuty alerting function.',
    links: [
      { label: 'DorkHunter', href: gh('DorkHunter') },
      { label: 'DomainInspector', href: gh('DomainInspector') },
      { label: 'SubHunter', href: gh('SubHunter') },
      { label: 'All projects', href: '/projects' },
    ],
  },
  ...site.education.map((e): Milestone => ({
    when: `${e.start} – ${e.end}`,
    kind: 'education',
    title: e.degree,
    body: e.school,
  })),
]

const skills: SkillArea[] = [
  {
    title: 'AI & LLM security',
    icon: 'brain',
    lead: true,
    skills: [
      'Direct & indirect prompt injection',
      'Jailbreaks & guardrail bypass',
      'System prompt leakage',
      'Sensitive data disclosure',
      'Agent & tool abuse',
      'Excessive agency',
      'MCP server review',
      'RAG poisoning & retrieval authorisation',
      'Vector store isolation',
      'Insecure output handling',
      'AI red teaming campaigns',
      'OWASP LLM Top 10 (2025)',
      'MITRE ATLAS',
      'NIST AI RMF',
    ],
  },
  {
    title: 'Red teaming',
    icon: 'target',
    skills: [
      'OSINT & recon',
      'Phishing simulation',
      'Initial access',
      'C2 operations',
      'Evasion testing in a lab',
      'Lateral movement',
      'Purple teaming',
      'MITRE ATT&CK',
    ],
  },
  {
    title: 'Active Directory',
    icon: 'network',
    skills: [
      'Kerberoasting',
      'AS-REP roasting',
      'AD CS abuse',
      'NTLM relay',
      'Delegation abuse',
      'DCSync',
      'BloodHound path analysis',
    ],
  },
  {
    title: 'Web & API',
    icon: 'api',
    skills: [
      'OWASP WSTG',
      'OWASP API Top 10',
      'BOLA / IDOR',
      'Broken authentication',
      'Business logic',
      'SSRF',
      'CORS',
      'Injection',
    ],
  },
  {
    title: 'Cloud & network',
    icon: 'cloud',
    skills: [
      'AWS IAM escalation',
      'Misconfiguration review',
      'Secrets in CI/CD',
      'External network',
      'Internal network',
      'Segmentation testing',
    ],
  },
  {
    title: 'Reporting',
    icon: 'doc',
    skills: [
      'CVSS v4.0',
      'Attack narratives',
      'Fix guidance per stack',
      'Retest letters',
      'Executive summaries',
    ],
  },
]

const faqs = [
  {
    question: 'What is Kunal Namdas’s main area of expertise?',
    answer:
      'AI and LLM application security: prompt injection, jailbreaks, agent and tool abuse, RAG and MCP security, and AI red teaming. Red teaming and Active Directory attacks come second, then web, API, network and cloud penetration testing.',
  },
  {
    question: 'Can I see examples of Kunal’s work?',
    answer:
      'Yes. The attack maps, pentest methodologies and tools are public on GitHub and listed on the projects page. The case studies show illustrative, anonymised engagements, and the sample report shows exactly what a deliverable looks like.',
  },
  {
    question: 'What is Kunal’s educational background?',
    answer: `A ${site.education[0]?.degree ?? 'degree in computer engineering'} (${site.education[0]?.start ?? ''}–${site.education[0]?.end ?? ''}), after a diploma in computer engineering.`,
  },
]

export default function Page() {
  const roles = has(site.experience)
  const certs = has(site.certifications) || has(site.achievements)
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'About', path: '/about' },
          { name: 'Experience', path },
        ]}
        eyebrow="Experience & skills"
        title="From computer engineering to breaking AI systems"
        highlight="breaking AI systems"
        intro="What I can do, and a record you can check. The skills below are the techniques I use on real engagements; the journey is built only from dates you can verify in my education records, public repositories and certification pages."
        facts={[
          { label: 'Primary', value: 'AI & LLM security' },
          { label: 'Also', value: 'Red teaming · AD' },
          { label: 'Open source', value: 'Since 2024' },
          { label: 'Degree', value: 'B.E. Computer Eng.' },
        ]}
        primary={{ href: '/projects', label: 'See my projects' }}
        secondary={{ href: '/contact', label: 'Let’s talk' }}
        visual={
          <FlowVisual
            label="kunal · journey"
            aria="Kunal Namdas journey: computer engineering, offensive tools, attack maps, AI security methodology"
            steps={[
              { title: 'Computer engineering', note: 'Diploma, then B.E.' },
              { title: 'Offensive tooling', note: 'Recon & exploitation, 2024' },
              { title: 'Attack maps', note: 'AI systems & industries, 2026' },
              { title: 'AI security methodology', note: 'LLM · agents · RAG · AWS' },
            ]}
            foot="Securing AI. Simulating adversaries."
          />
        }
      />

      <Band id="skills">
        <H2
          id="skills"
          eyebrow="Skills"
          description="Grouped by area, with AI and LLM security first because that is where most of my work goes."
        >
          What I test, technique by technique
        </H2>
        <SkillMatrix areas={skills} />
      </Band>

      {roles && (
        <Band id="roles" alt>
          <H2 id="roles" eyebrow="Roles" description="Professional roles in offensive security.">
            Where I have worked
          </H2>
          <RoleList />
        </Band>
      )}

      <Band id="journey" alt={!roles}>
        <H2
          id="journey"
          eyebrow="Journey"
          description="Newest first. Each step links to the public work behind it."
        >
          A record you can check
        </H2>
        <JourneyTimeline items={journey} />
      </Band>

      {certs && (
        <Band id="certifications">
          <H2
            id="certifications"
            eyebrow="Credentials"
            description="Each credential links to the issuer’s verification page where one exists."
          >
            Certifications and recognition
          </H2>
          <CertificationList />
          <AchievementList />
        </Band>
      )}

      <LinkCards
        id="next"
        alt={certs}
        eyebrow="Keep exploring"
        title="See the work behind the skills"
        items={[
          {
            href: '/projects',
            name: 'Open-source projects',
            body: 'Attack maps, methodology and tools, filterable by area.',
          },
          {
            href: '/research',
            name: 'Research',
            body: 'Case studies, breach analyses and AI security writing in one place.',
          },
          {
            href: '/methodology',
            name: 'Methodology',
            body: 'The 7-step pentest and 10-step red team process I follow.',
          },
          {
            href: '/about',
            name: 'About me',
            body: 'Why I focus on AI security, and the principles behind every engagement.',
          },
        ]}
      />

      <FaqSection faqs={faqs} title="Experience: FAQs" />
      <FinalCta />
    </>
  )
}
