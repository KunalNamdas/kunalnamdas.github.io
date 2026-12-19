/**
 * Open-source work on github.com/KunalNamdas, curated for /projects.
 * Facts here come from the public repositories (name, language, creation month,
 * contents). Star counts change, so they are not copied in.
 */

export type ProjectCategory = 'ai' | 'methodology' | 'tools' | 'cloud'

export type Project = {
  name: string
  repo: string
  category: ProjectCategory
  /** Primary language, or 'Markdown' for written research */
  language: string
  /** First published, YYYY-MM */
  created: string
  summary: string
  /** What is inside, in short phrases */
  covers: string[]
  featured?: boolean
}

export const projectCategories: { id: ProjectCategory; label: string; blurb: string }[] = [
  {
    id: 'ai',
    label: 'AI & LLM security',
    blurb: 'Attack maps and pentest methodology for LLM apps, agents, RAG and other AI systems.',
  },
  {
    id: 'methodology',
    label: 'Attack maps & guides',
    blurb: 'Structured manual-testing guides for web apps, industries and the OWASP Top 10.',
  },
  {
    id: 'tools',
    label: 'Offensive tools',
    blurb: 'Recon, exploitation and analysis tools written in Python and JavaScript.',
  },
  { id: 'cloud', label: 'Cloud security', blurb: 'AWS pentest methodology and security automation.' },
]

const gh = (name: string) => `https://github.com/KunalNamdas/${name}`

export const projects: Project[] = [
  {
    name: 'AI-APPLICATION-ATTACK-MAPS',
    repo: gh('AI-APPLICATION-ATTACK-MAPS'),
    category: 'ai',
    language: 'Markdown',
    created: '2026-04',
    summary:
      'Deep flow analysis and attack maps for seven kinds of AI system, written for structured manual pentesting of AI-specific vulnerabilities.',
    covers: [
      'Agentic AI',
      'Chatbots & conversational AI',
      'Generative AI',
      'AI coding tools',
      'Computer vision',
      'Speech AI',
      'Predictive AI',
    ],
    featured: true,
  },
  {
    name: 'AI-LLM-Application',
    repo: gh('AI-LLM-Application'),
    category: 'ai',
    language: 'Markdown',
    created: '2026-11',
    summary:
      'Architecture flows and pentest methodology for LLM applications, agentic AI and RAG pipelines: where untrusted input enters and what to test at each hop.',
    covers: [
      'LLM app architecture flow',
      'Agentic AI methodology',
      'RAG pentest methodology',
      'Tooling notes',
    ],
    featured: true,
  },
  {
    name: 'ATTACK-MAPS-FOR-EVERY-INDUSTRY',
    repo: gh('ATTACK-MAPS-FOR-EVERY-INDUSTRY'),
    category: 'methodology',
    language: 'Markdown',
    created: '2026-04',
    summary:
      'Real-world application flows and attack surfaces mapped industry by industry, for pentesters and bug bounty hunters doing deep manual testing.',
    covers: ['Business-flow analysis', 'Attack surface per industry', 'Manual test ideas'],
    featured: true,
  },
  {
    name: 'OWASP-TOP-10-MASTER-GUIDE',
    repo: gh('OWASP-TOP-10-MASTER-GUIDE'),
    category: 'methodology',
    language: 'Markdown',
    created: '2026-04',
    summary:
      'The OWASP Top 10 explained clearly, with real attack scenarios and practical pentesting checklists for researchers and developers.',
    covers: ['Explanations', 'Attack scenarios', 'Pentest checklists'],
  },
  {
    name: 'Cloud-Pentest',
    repo: gh('Cloud-Pentest'),
    category: 'cloud',
    language: 'Markdown',
    created: '2026-12',
    summary:
      'AWS cloud penetration testing: architecture flow and methodology, from identity and IAM to the services an attacker reaches next.',
    covers: ['AWS architecture flow', 'IAM & privilege escalation', 'Pentest methodology'],
    featured: true,
  },
  {
    name: 'DorkHunter',
    repo: gh('DorkHunter'),
    category: 'tools',
    language: 'Python',
    created: '2024-07',
    summary:
      'Automates Google dork searches for reconnaissance, with custom queries, results saved in several formats and optional email delivery.',
    covers: ['OSINT', 'Google dorks', 'Export & reporting'],
    featured: true,
  },
  {
    name: 'DomainInspector',
    repo: gh('DomainInspector'),
    category: 'tools',
    language: 'Python',
    created: '2024-07',
    summary:
      'One-shot domain and IP reconnaissance: WHOIS, DNS records, TLS certificates, geolocation, HTTP headers, reverse DNS and subdomains.',
    covers: ['Recon', 'DNS & WHOIS', 'TLS & headers'],
    featured: true,
  },
  {
    name: 'CORSExploit-POC',
    repo: gh('CORSExploit-POC'),
    category: 'tools',
    language: 'HTML',
    created: '2024-10',
    summary:
      'Proof-of-concept for exploiting CORS misconfigurations: sends cross-origin requests to a vulnerable endpoint and shows the data it leaks.',
    covers: ['CORS', 'Web exploitation', 'PoC'],
  },
  {
    name: 'JarScanner',
    repo: gh('JarScanner'),
    category: 'tools',
    language: 'HTML',
    created: '2024-08',
    summary:
      'Analyses Java JAR files: extracts contents, checks dependencies against known CVEs, runs SpotBugs static analysis and writes an HTML report.',
    covers: ['SCA', 'CVE lookup', 'Static analysis'],
  },
  {
    name: 'SubHunter',
    repo: gh('SubHunter'),
    category: 'tools',
    language: 'Python',
    created: '2024-07',
    summary:
      'Finds subdomains from certificate transparency logs on crt.sh, filtered by your criteria, to map an attack surface quickly.',
    covers: ['Recon', 'Certificate transparency', 'Subdomains'],
  },
  {
    name: 'MalwareAnalyzer',
    repo: gh('MalwareAnalyzer'),
    category: 'tools',
    language: 'Python',
    created: '2024-07',
    summary:
      'Checks files, URLs, domains and IP addresses against the VirusTotal API and summarises what the engines report.',
    covers: ['Threat intel', 'VirusTotal API', 'Triage'],
  },
  {
    name: 'TrackNLog',
    repo: gh('TrackNLog'),
    category: 'tools',
    language: 'JavaScript',
    created: '2024-07',
    summary:
      'Chrome extension that logs the components and API calls a web app makes, with filtering and export: handy for mapping an API before testing it.',
    covers: ['Browser extension', 'API discovery', 'Export'],
  },
  {
    name: 'GoogleDorkMaster',
    repo: gh('GoogleDorkMaster'),
    category: 'methodology',
    language: 'Markdown',
    created: '2024-07',
    summary: 'A curated collection of Google dorks for security researchers, grouped by what they uncover.',
    covers: ['OSINT', 'Search operators'],
  },
  {
    name: 'AWSGuardDutyFinder',
    repo: gh('AWSGuardDutyFinder'),
    category: 'cloud',
    language: 'Python',
    created: '2024-07',
    summary:
      'AWS Lambda function, triggered by EventBridge, that checks Amazon GuardDuty findings on a schedule and sends alerts through SNS.',
    covers: ['AWS Lambda', 'GuardDuty', 'Alerting'],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

/** "2026-04" → "Apr 2026" */
export function formatMonth(ym: string): string {
  const [y = 1970, m = 1] = ym.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
