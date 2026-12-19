/**
 * Homepage content. All copy is original and first person.
 * Honesty rule: nothing here is a statistic about past work. Numbers are
 * commitments (reply time, retest) or framework references, never invented results.
 */

import type { IconName } from '@/components/ui/Icon'

/* ───────── Hero ───────── */
export const heroRoles = [
  'AI Red Teamer',
  'LLM Penetration Tester',
  'Red Team Operator',
  'Offensive Security Engineer',
]

/* ───────── Services grid ───────── */
export type ServiceCard = {
  title: string
  href: string
  body: string
  icon:
    | 'radar'
    | 'api'
    | 'cloud'
    | 'network'
    | 'mobile'
    | 'web'
    | 'code'
    | 'brain'
    | 'agent'
    | 'database'
    | 'target'
  tags: string[]
  wide?: boolean
  badge?: string
}

export const services: ServiceCard[] = [
  {
    title: 'AI & LLM application pentesting',
    href: '/ai-security/llm-penetration-testing',
    body: 'Prompt injection, jailbreaks, data leakage through RAG, tool and agent abuse, and system-prompt extraction, tested against the OWASP Top 10 for LLM Applications. Your chatbot or copilot gets attacked by a person, not just a scanner.',
    icon: 'brain',
    tags: ['OWASP LLM Top 10', 'MITRE ATLAS', 'RAG', 'Agents & MCP'],
    wide: true,
    badge: 'Primary focus',
  },
  {
    title: 'AI red teaming',
    href: '/ai-security/ai-red-teaming',
    body: 'Adversarial campaigns against models and AI products: jailbreak chains, harmful-output and misuse scenarios, guardrail bypass and safety evaluation.',
    icon: 'target',
    tags: ['Jailbreaks', 'Guardrails', 'NIST AI RMF'],
  },
  {
    title: 'Agentic AI & MCP security',
    href: '/ai-security/agentic-ai-mcp-security',
    body: 'Agents that call tools are confused deputies waiting to happen. I test tool permissions, MCP servers, approval flows and cross-agent trust.',
    icon: 'agent',
    tags: ['MCP', 'Excessive agency', 'Tool abuse'],
  },
  {
    title: 'RAG & vector DB security',
    href: '/ai-security/rag-security',
    body: 'Indirect injection through indexed documents, cross-tenant retrieval, embedding leakage and poisoning of the knowledge base.',
    icon: 'database',
    tags: ['Vector stores', 'Data poisoning'],
  },
  {
    title: 'Red teaming & adversary simulation',
    href: '/cybersecurity/red-teaming',
    body: 'Objective-driven operations from initial access to crown jewels: Active Directory, Kerberos, cloud and people, mapped to MITRE ATT&CK.',
    icon: 'radar',
    tags: ['MITRE ATT&CK', 'Active Directory', 'Purple team'],
  },
  {
    title: 'Web & API penetration testing',
    href: '/cybersecurity/penetration-testing/web-application',
    body: 'Broken access control, BOLA/IDOR, auth flaws and business-logic abuse across web apps and REST, GraphQL and gRPC APIs, found by hand.',
    icon: 'web',
    tags: ['OWASP WSTG', 'OWASP API Top 10'],
  },
  {
    title: 'Cloud penetration testing',
    href: '/cybersecurity/penetration-testing/cloud',
    body: 'IAM privilege escalation, exposed storage, CI/CD secrets and misconfigured networking in AWS, Azure and GCP.',
    icon: 'cloud',
    tags: ['AWS', 'Azure', 'GCP'],
  },
  {
    title: 'Network & Active Directory',
    href: '/cybersecurity/penetration-testing/network',
    body: 'External perimeter and internal network: VPN, RDP, AD misconfigurations, Kerberoasting and lateral-movement paths.',
    icon: 'network',
    tags: ['Internal', 'External', 'AD'],
  },
]

/* ───────── Proof strip: commitments, NOT statistics ───────── */
export const promises = [
  { value: 100, suffix: '%', label: 'Findings manually verified' },
  { value: null, display: 'Free', label: 'Retest of reported findings' },
  { value: 24, suffix: 'h', label: 'Reply to every enquiry' },
  { value: null, display: 'NDA', label: 'Signed before scoping' },
] as const

export const standards = [
  'OWASP LLM Top 10',
  'MITRE ATLAS',
  'NIST AI RMF',
  'MITRE ATT&CK',
  'OWASP WSTG',
  'OWASP API Top 10',
  'PTES',
  'NIST SP 800-115',
  'CVSS v4.0',
]

/* ───────── AI attack surface (interactive layers) ───────── */
export type AttackLayer = {
  id: string
  name: string
  parts: string
  icon: IconName
  attacks: string[]
  tests: string
  owasp: string[]
}

export const attackLayers: AttackLayer[] = [
  {
    id: 'input',
    name: 'Users & inputs',
    parts: 'Chat, uploads, email, web pages, voice',
    icon: 'users',
    attacks: ['Direct prompt injection', 'Jailbreak chains', 'Multi-turn manipulation'],
    tests:
      'I attack every channel the model reads, not just the chat box, including files and pages it is asked to summarise.',
    owasp: ['LLM01'],
  },
  {
    id: 'app',
    name: 'Application & guardrails',
    parts: 'System prompt, filters, auth, session',
    icon: 'shield',
    attacks: ['System prompt leakage', 'Guardrail and filter bypass', 'Improper output handling (XSS, SQLi)'],
    tests:
      'Guardrails are tested as if they will fail, because they do. Model output is treated as untrusted input to your app.',
    owasp: ['LLM05', 'LLM07'],
  },
  {
    id: 'model',
    name: 'Model',
    parts: 'Hosted or self-hosted LLM, fine-tunes',
    icon: 'brain',
    attacks: ['Harmful and policy-violating output', 'Model DoS and cost abuse', 'Poisoned fine-tuning data'],
    tests:
      'Safety and abuse scenarios run repeatedly, because the same prompt can pass once and fail the next time.',
    owasp: ['LLM04', 'LLM09', 'LLM10'],
  },
  {
    id: 'rag',
    name: 'Retrieval (RAG)',
    parts: 'Vector DB, embeddings, document pipeline',
    icon: 'database',
    attacks: [
      'Indirect prompt injection via documents',
      'Cross-tenant data retrieval',
      'Knowledge-base poisoning',
    ],
    tests:
      'I plant instructions in the content your system indexes and check whether permissions survive retrieval.',
    owasp: ['LLM01', 'LLM02', 'LLM08'],
  },
  {
    id: 'tools',
    name: 'Agents, tools & MCP',
    parts: 'Function calls, MCP servers, plugins',
    icon: 'agent',
    attacks: [
      'Excessive agency and tool abuse',
      'Confused-deputy actions',
      'Malicious or over-privileged MCP servers',
    ],
    tests:
      'Every tool the agent can call is a capability an attacker can borrow. I map them and try to make the agent act for me.',
    owasp: ['LLM06', 'LLM03'],
  },
  {
    id: 'data',
    name: 'Data, APIs & cloud',
    parts: 'Internal APIs, databases, cloud IAM',
    icon: 'cloud',
    attacks: [
      'Data exfiltration through tool calls',
      'SSRF from the agent runtime',
      'IAM escalation from leaked keys',
    ],
    tests:
      'The AI feature sits on ordinary infrastructure. I follow the attack path all the way down to the data that matters.',
    owasp: ['LLM02', 'LLM06'],
  },
]

/* ───────── AI & LLM expertise areas ───────── */
export const aiExpertise: { title: string; body: string; icon: IconName; tag: string }[] = [
  {
    title: 'LLM application pentesting',
    body: 'End-to-end testing of chatbots, copilots and AI features, from prompt to backend.',
    icon: 'brain',
    tag: 'OWASP LLM Top 10',
  },
  {
    title: 'Prompt injection & jailbreaks',
    body: 'Direct, indirect and multi-turn injection, encoding tricks and role-play jailbreak chains.',
    icon: 'bolt',
    tag: 'LLM01',
  },
  {
    title: 'AI red teaming',
    body: 'Adversarial campaigns for misuse, harmful output and safety failures, with repeatable evidence.',
    icon: 'target',
    tag: 'MITRE ATLAS',
  },
  {
    title: 'Agentic AI & MCP security',
    body: 'Tool permissions, MCP server trust, approval flows and autonomous action abuse.',
    icon: 'agent',
    tag: 'LLM06',
  },
  {
    title: 'RAG & vector DB security',
    body: 'Retrieval permissions, document-borne injection, poisoning and embedding leakage.',
    icon: 'database',
    tag: 'LLM08',
  },
  {
    title: 'AI data leakage & privacy',
    body: 'System prompts, secrets, PII and other tenants’ data coaxed out of the model.',
    icon: 'lock',
    tag: 'LLM02 · LLM07',
  },
  {
    title: 'AI supply chain & models',
    body: 'Third-party models, plugins, datasets and fine-tuning pipelines as an attack path.',
    icon: 'flag',
    tag: 'LLM03 · LLM04',
  },
  {
    title: 'Secure AI architecture review',
    body: 'Threat modelling AI features before launch, so guardrails are not the only control.',
    icon: 'scale',
    tag: 'NIST AI RMF',
  },
]

/** Self-declared focus split (how I spend engagement time), not a statistic. */
export const focusSplit = [
  { label: 'AI & LLM security', value: 65 },
  { label: 'Red teaming', value: 20 },
  { label: 'Web · API · network · cloud', value: 15 },
]

/* ───────── Red team kill chain ───────── */
export const redTeamCapabilities = [
  'External perimeter',
  'Internal & Active Directory',
  'Kerberos attacks',
  'Cloud (AWS · Azure · GCP)',
  'Web & API',
  'Social engineering',
  'AI systems',
  'Purple teaming',
]

/* ───────── 7-step process ───────── */
export const steps = [
  {
    n: '01',
    title: 'Understand',
    body: 'I learn what your product does, who uses it, what the AI can see and do, and which data would hurt most if it leaked.',
    icon: 'search',
  },
  {
    n: '02',
    title: 'Scope',
    body: 'A written scope covering assets, roles, models, tools and rules of engagement. NDA signed before anything sensitive is shared.',
    icon: 'doc',
  },
  {
    n: '03',
    title: 'Attack',
    body: 'Manual-first testing mapped to OWASP, MITRE ATLAS and ATT&CK, led by attack paths rather than scanner output.',
    icon: 'target',
  },
  {
    n: '04',
    title: 'Explain',
    body: 'Every finding with proof, business impact and a CVSS v4.0 score, plus a readout call with your engineers.',
    icon: 'book',
  },
  {
    n: '05',
    title: 'Fix',
    body: 'Developer-ready fixes with code-level guidance. I answer questions while your team remediates.',
    icon: 'code',
  },
  {
    n: '06',
    title: 'Retest',
    body: 'I verify each fix and update the status of every finding. One retest of reported findings is included.',
    icon: 'check',
  },
  {
    n: '07',
    title: 'Evidence',
    body: 'A clean final report and retest letter your customers, leadership and auditors can rely on.',
    icon: 'shield',
  },
] satisfies { n: string; title: string; body: string; icon: IconName }[]

/* ───────── Comparison table ───────── */
export type Cell = 'yes' | 'no' | 'partial' | string
export const comparison: { feature: string; scanner: Cell; vendor: Cell; kunal: Cell }[] = [
  { feature: 'Prompt injection, agent and RAG attack paths', scanner: 'no', vendor: 'Rare', kunal: 'yes' },
  { feature: 'MCP server and tool-permission testing', scanner: 'no', vendor: 'Rare', kunal: 'yes' },
  { feature: 'Manual business-logic testing', scanner: 'no', vendor: 'partial', kunal: 'yes' },
  { feature: 'Every finding manually verified', scanner: 'no', vendor: 'partial', kunal: 'yes' },
  { feature: 'Free retest of reported findings', scanner: 'n/a', vendor: 'Often extra', kunal: 'yes' },
  {
    feature: 'Developer-ready fixes with code examples',
    scanner: 'Generic',
    vendor: 'partial',
    kunal: 'yes',
  },
  { feature: 'You talk to the person doing the testing', scanner: 'no', vendor: 'Rarely', kunal: 'yes' },
]

/* ───────── FAQ: plain strings, reused for FAQPage schema ───────── */
export const faqs = [
  {
    question: 'What is AI and LLM security testing?',
    answer:
      'It is penetration testing for applications built on large language models: chatbots, copilots, RAG systems and AI agents. I test for prompt injection, jailbreaks, sensitive data disclosure, excessive agency through tools and MCP servers, system prompt leakage and vector-store weaknesses, mapped to the OWASP Top 10 for LLM Applications and MITRE ATLAS.',
  },
  {
    question: 'How is AI red teaming different from an LLM pentest?',
    answer:
      'An LLM pentest looks for security vulnerabilities in your application: what an attacker can read, change or make the system do. AI red teaming is broader and adversarial: sustained campaigns that try to make the model produce harmful, unsafe or policy-violating output, and measure how reliably guardrails hold.',
  },
  {
    question: 'Can you test agents that use tools or MCP servers?',
    answer:
      'Yes, that is where the most serious AI findings usually are. I map every tool and MCP server the agent can reach, then try to make it act on my behalf: reading data it should not, calling tools with attacker-controlled arguments, or sending data to an external destination.',
  },
  {
    question: 'Do you still do traditional pentesting and red teaming?',
    answer:
      'Yes. AI features run on ordinary web apps, APIs and cloud accounts, so I test those layers too. I also run red team engagements: objective-driven adversary simulation across the external perimeter, Active Directory, cloud and people, mapped to MITRE ATT&CK.',
  },
  {
    question: 'How long does an engagement take?',
    answer:
      'A single LLM application, web app or API typically takes one to two weeks including reporting. Agentic systems with many tools, red team operations and larger scopes take longer. You get a timeline in the proposal, and critical issues are reported to you immediately, not saved for the final report.',
  },
  {
    question: 'Do you retest after we fix the vulnerabilities?',
    answer:
      'Yes. One retest of the reported findings is included. I verify each fix, update the status of every finding and issue a retest letter you can share with customers.',
  },
  {
    question: 'Do you sign an NDA, and how do you handle our data?',
    answer:
      'Yes, an NDA is signed before scoping by default. Test data and evidence are stored encrypted, shared only with your named contacts, and deleted after an agreed retention period.',
  },
  {
    question: 'Do you work with teams outside India?',
    answer:
      'Yes. I work remotely with teams worldwide and schedule calls in your time zone. Testing windows are agreed in writing up front.',
  },
]

/* ───────── Featured illustrative case studies ───────── */
export type CaseTeaser = {
  slug: string
  title: string
  industry: string
  service: string
  summary: string
  severity: { critical: number; high: number; medium: number; low: number }
  outcome: string
}

export const featuredCases: CaseTeaser[] = [
  {
    slug: 'llm-chatbot-indirect-prompt-injection',
    title: 'A PDF that made the support bot leak data',
    industry: 'SaaS',
    service: 'LLM pentest',
    summary:
      'Hidden instructions in an uploaded document hijacked a support chatbot and exfiltrated data through tool calls.',
    severity: { critical: 1, high: 2, medium: 3, low: 2 },
    outcome: 'Tool permissions scoped and output filtering added',
  },
  {
    slug: 'fintech-lending-api-bola',
    title: 'One ID change exposed every borrower’s KYC',
    industry: 'Fintech',
    service: 'API pentest',
    summary: 'A BOLA/IDOR chain in a lending API let any logged-in user read other borrowers’ KYC documents.',
    severity: { critical: 1, high: 3, medium: 5, low: 4 },
    outcome: 'Fixed and retested within 9 days of the readout',
  },
  {
    slug: 'aws-ci-token-to-admin',
    title: 'From a leaked CI token to AWS admin',
    industry: 'Cloud / SaaS',
    service: 'Cloud pentest',
    summary:
      'A long-lived CI credential and over-permissive IAM roles allowed escalation to full account admin.',
    severity: { critical: 2, high: 2, medium: 4, low: 3 },
    outcome: 'Least-privilege IAM and short-lived OIDC credentials',
  },
]
