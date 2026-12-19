/**
 * Homepage content (spec section 8). All copy is original.
 * Regulatory statements are kept general and verifiable; full, sourced detail
 * lives on each compliance page (Phase 4).
 */

import type { IconName } from '@/components/ui/Icon'

/* ───────── Services grid (section 8.5) ───────── */
export type ServiceCard = {
  title: string
  href: string
  body: string
  icon: 'radar' | 'api' | 'cloud' | 'network' | 'mobile' | 'web' | 'code' | 'brain'
  tags: string[]
  wide?: boolean
  badge?: string
}

export const services: ServiceCard[] = [
  {
    title: 'AI & LLM penetration testing',
    href: '/ai-security/llm-penetration-testing',
    body: 'Prompt injection, data leakage through RAG, tool and agent abuse, and system-prompt extraction, tested against the OWASP Top 10 for LLM Applications. Your chatbot or copilot gets attacked by people, not just a scanner.',
    icon: 'brain',
    tags: ['OWASP LLM Top 10', 'RAG', 'Agents & MCP'],
    wide: true,
    badge: 'New · Most requested',
  },
  {
    title: 'Web application pentest',
    href: '/cybersecurity/penetration-testing/web-application',
    body: 'Business-logic abuse, broken access control, auth flaws and injection, found by hand. Scanners alone miss these.',
    icon: 'web',
    tags: ['OWASP WSTG', 'Business logic'],
  },
  {
    title: 'API penetration testing',
    href: '/cybersecurity/penetration-testing/api',
    body: 'BOLA/IDOR, mass assignment, broken auth and rate-limit gaps across REST, GraphQL and gRPC.',
    icon: 'api',
    tags: ['OWASP API Top 10'],
  },
  {
    title: 'Mobile app pentest',
    href: '/cybersecurity/penetration-testing/mobile-application',
    body: 'Android and iOS: insecure storage, certificate pinning, deep links and the APIs behind the app.',
    icon: 'mobile',
    tags: ['OWASP MASVS'],
  },
  {
    title: 'Cloud penetration testing',
    href: '/cybersecurity/penetration-testing/cloud',
    body: 'IAM privilege escalation, exposed storage, and misconfigured networking in AWS, Azure and GCP.',
    icon: 'cloud',
    tags: ['AWS', 'Azure', 'GCP'],
  },
  {
    title: 'Network pentest',
    href: '/cybersecurity/penetration-testing/network',
    body: 'External perimeter and internal network: VPN, RDP, Active Directory and lateral movement paths.',
    icon: 'network',
    tags: ['Internal', 'External'],
  },
  {
    title: 'VAPT',
    href: '/cybersecurity/vapt',
    body: 'Broad vulnerability assessment plus manual exploitation of what matters, in one report ready for audits.',
    icon: 'radar',
    tags: ['CVSS v4.0', 'Audit-ready'],
  },
  {
    title: 'Secure code review',
    href: '/cybersecurity/secure-code-review',
    body: 'Manual review of high-risk code paths, so flaws are fixed at the source before release.',
    icon: 'code',
    tags: ['SAST + manual'],
  },
]

/* ───────── Stats fallback: service promises, NOT statistics (8.4) ───────── */
export const promises = [
  { value: 7, suffix: '-step', label: 'Process, from scoping to evidence' },
  { value: 100, suffix: '%', label: 'Findings manually verified' },
  { value: null, display: 'Free', label: 'Retest of reported findings' },
  { value: 24, suffix: 'h', label: 'Quote turnaround' },
] as const

export const standards = ['OWASP', 'NIST', 'PTES', 'CVSS v4.0', 'ISO 27001', 'SOC 2', 'PCI DSS', 'DPDP', 'MITRE ATT&CK', 'OWASP LLM Top 10']

/* ───────── Compliance chips (8.7) ───────── */
export type Framework = {
  id: string
  name: string
  href: string
  who: string
  timeline: { phase: string; weeks: string }[]
  help: string
  note?: string
}

export const frameworks: Framework[] = [
  {
    id: 'iso-27001',
    name: 'ISO 27001',
    href: '/compliance/iso-27001',
    who: 'SaaS and IT services companies selling to enterprises, especially global buyers who ask for an ISMS certificate in security questionnaires.',
    timeline: [
      { phase: 'Gap assessment against ISO/IEC 27001:2022 + Annex A', weeks: 'Wk 1–2' },
      { phase: 'ISMS scope, risk assessment, policies, Statement of Applicability', weeks: 'Wk 3–8' },
      { phase: 'VAPT, internal audit, management review', weeks: 'Wk 9–12' },
      { phase: 'Stage 1 & Stage 2 audit by an accredited certification body', weeks: 'Wk 13+' },
    ],
    help: 'We build the ISMS with you, run the VAPT and internal audit, and support you through both audit stages.',
    note: 'Certificates are issued by accredited certification bodies, not by Zenforce.',
  },
  {
    id: 'soc-1',
    name: 'SOC 1',
    href: '/compliance/soc-1',
    who: 'Service organisations whose systems affect their customers’ financial reporting, such as payroll, payments, billing and fund administration.',
    timeline: [
      { phase: 'Scope systems relevant to customers’ financial reporting', weeks: 'Wk 1–2' },
      { phase: 'Define control objectives and document controls', weeks: 'Wk 3–6' },
      { phase: 'Readiness testing and remediation', weeks: 'Wk 7–10' },
      { phase: 'Type I or Type II examination by a licensed CPA firm', weeks: 'Wk 11+' },
    ],
    help: 'Readiness assessment, control design, evidence collection and IT general controls testing before the CPA firm arrives.',
    note: 'SOC 1 reports are issued only by licensed CPA firms.',
  },
  {
    id: 'soc-2',
    name: 'SOC 2',
    href: '/compliance/soc-2',
    who: 'B2B SaaS companies selling to US and enterprise customers who ask for a SOC 2 report during vendor due diligence.',
    timeline: [
      { phase: 'Choose Trust Services Criteria; gap assessment', weeks: 'Wk 1–2' },
      { phase: 'Policies, controls, tooling and evidence workflows', weeks: 'Wk 3–8' },
      { phase: 'Pentest and readiness review', weeks: 'Wk 9–12' },
      { phase: 'Type I report, then a Type II observation window', weeks: 'Wk 13+' },
    ],
    help: 'We prepare controls and evidence, run the pentest auditors expect, and stay with you through the CPA audit.',
    note: 'SOC 2 reports are issued only by licensed CPA firms.',
  },
  {
    id: 'hipaa',
    name: 'HIPAA',
    href: '/compliance/hipaa',
    who: 'US healthcare providers, health plans and their business associates, including health-tech vendors in India serving US clients, that handle protected health information.',
    timeline: [
      { phase: 'PHI data-flow mapping and Security Rule risk analysis', weeks: 'Wk 1–3' },
      { phase: 'Administrative, physical and technical safeguards', weeks: 'Wk 4–8' },
      { phase: 'Pentest of PHI-handling systems', weeks: 'Wk 9–10' },
      { phase: 'Evidence pack for customers and BAAs', weeks: 'Wk 11+' },
    ],
    help: 'Risk analysis, safeguard implementation support and technical testing of every system that stores or moves PHI.',
    note: 'There is no official HIPAA certification; compliance is demonstrated through documented safeguards and assessments.',
  },
  {
    id: 'pci-dss',
    name: 'PCI DSS',
    href: '/compliance/pci-dss',
    who: 'Merchants, payment gateways, aggregators and service providers that store, process or transmit cardholder data.',
    timeline: [
      { phase: 'Cardholder data environment scoping and segmentation review', weeks: 'Wk 1–2' },
      { phase: 'Gap assessment against PCI DSS v4.0.1', weeks: 'Wk 3–4' },
      { phase: 'Remediation, internal/external pentest, segmentation testing', weeks: 'Wk 5–10' },
      { phase: 'SAQ or QSA assessment (ROC)', weeks: 'Wk 11+' },
    ],
    help: 'Scoping, gap assessment and the penetration and segmentation testing that requirement 11.4 calls for.',
    note: 'Formal assessments are performed by a PCI SSC Qualified Security Assessor (QSA) or by self-assessment, depending on your level.',
  },
  {
    id: 'dpdp',
    name: 'DPDP Act',
    href: '/compliance/dpdp-act',
    who: 'Any organisation processing digital personal data of individuals in India: Data Fiduciaries of every size, with extra duties for Significant Data Fiduciaries.',
    timeline: [
      { phase: 'Personal-data inventory and data-flow mapping', weeks: 'Wk 1–3' },
      { phase: 'Notices, consent flows, retention and rights handling', weeks: 'Wk 4–8' },
      { phase: 'Security safeguards and breach-response readiness', weeks: 'Wk 9–12' },
      { phase: 'Ongoing governance as DPDP Rules obligations phase in', weeks: 'Ongoing' },
    ],
    help: 'Data mapping, consent and notice review, security safeguards testing and breach-readiness drills under the DPDP Act, 2023 and DPDP Rules, 2025.',
  },
  {
    id: 'gdpr',
    name: 'GDPR',
    href: '/compliance/gdpr',
    who: 'Companies in India offering goods or services to people in the EU, or monitoring their behaviour, including SaaS with EU customers.',
    timeline: [
      { phase: 'Records of processing and lawful-basis review', weeks: 'Wk 1–3' },
      { phase: 'DPIAs, processor agreements, transfer mechanisms', weeks: 'Wk 4–8' },
      { phase: 'Article 32 security testing', weeks: 'Wk 9–10' },
      { phase: 'Rights handling and breach procedures', weeks: 'Wk 11+' },
    ],
    help: 'Privacy-programme readiness plus the technical security testing Article 32 expects, documented for regulators and customers.',
  },
  {
    id: 'cert-in',
    name: 'CERT-In',
    href: '/compliance/cert-in',
    who: 'Service providers, intermediaries, data centres, corporates and government bodies covered by the CERT-In Directions of 28 April 2022.',
    timeline: [
      { phase: 'Review against the 2022 Directions', weeks: 'Wk 1' },
      { phase: '6-hour incident reporting process and contacts', weeks: 'Wk 2–3' },
      { phase: '180-day log retention and clock synchronisation', weeks: 'Wk 3–5' },
      { phase: 'Incident-response drill', weeks: 'Wk 6' },
    ],
    help: 'Gap review, logging and time-sync checks, incident-reporting runbooks and response drills.',
    note: 'Where an audit by a CERT-In-empanelled auditor is mandated, that audit must be performed by an empanelled organisation.',
  },
  {
    id: 'sebi-cscrf',
    name: 'SEBI CSCRF',
    href: '/compliance/sebi-cscrf',
    who: 'SEBI-regulated entities (stockbrokers, depositories, AMCs, RTAs, KRAs and others) under the Cybersecurity and Cyber Resilience Framework.',
    timeline: [
      { phase: 'Determine your RE category and applicable standards', weeks: 'Wk 1' },
      { phase: 'Gap assessment against CSCRF controls', weeks: 'Wk 2–4' },
      { phase: 'Remediation, SOC/monitoring and policy updates', weeks: 'Wk 5–10' },
      { phase: 'Pre-audit VAPT and evidence pack', weeks: 'Wk 11+' },
    ],
    help: 'Category mapping, gap assessment, remediation support and pre-audit testing so the formal audit has no surprises.',
    note: 'Audits mandated under CSCRF must be conducted by auditors meeting SEBI’s requirements, including CERT-In empanelment where specified.',
  },
  {
    id: 'rbi',
    name: 'RBI',
    href: '/compliance/rbi',
    who: 'Banks, NBFCs, payment system operators and other RBI-regulated entities subject to RBI IT governance and cybersecurity directions.',
    timeline: [
      { phase: 'Map applicable RBI directions to your entity type', weeks: 'Wk 1–2' },
      { phase: 'IT governance and cyber controls gap assessment', weeks: 'Wk 3–5' },
      { phase: 'VAPT of critical systems and remediation', weeks: 'Wk 6–10' },
      { phase: 'Board reporting and audit evidence', weeks: 'Wk 11+' },
    ],
    help: 'Gap assessments against the applicable RBI directions, VAPT of critical systems and evidence ready for the board.',
  },
]

/* ───────── 7-step process (8.8) ───────── */
export const steps = [
  { n: '01', title: 'Understand', body: 'We learn how your product makes money, who your users are and which data would hurt most if it leaked.', icon: 'search' },
  { n: '02', title: 'Scope', body: 'A written scope covering assets, roles, environments and rules of engagement. NDA signed before anything sensitive is shared.', icon: 'doc' },
  { n: '03', title: 'Test', body: 'Manual-first testing, mapped to OWASP, PTES and NIST SP 800-115, led by business logic rather than scanner output.', icon: 'target' },
  { n: '04', title: 'Explain', body: 'Every finding with proof, business impact and a CVSS v4.0 score, plus a readout call with your engineers.', icon: 'book' },
  { n: '05', title: 'Fix', body: 'Developer-ready fixes with code-level guidance. We answer questions while your team remediates.', icon: 'code' },
  { n: '06', title: 'Retest', body: 'We verify each fix and update the status of every finding. One retest of reported findings is included.', icon: 'check' },
  { n: '07', title: 'Evidence', body: 'A clean final report and retest letter your auditors, customers and board can rely on.', icon: 'shield' },
] satisfies { n: string; title: string; body: string; icon: IconName }[]

/* ───────── Industries (8.11) ───────── */
export const industries = [
  { name: 'Fintech', href: '/industries/fintech', body: 'Lending, payments and wallets: BOLA, KYC exposure and payment logic.', regs: ['RBI', 'PCI DSS', 'DPDP'], span: 'lg:col-span-2' },
  { name: 'Banking & NBFC', href: '/industries/banking-nbfc', body: 'Core and digital channels under RBI directions.', regs: ['RBI', 'CERT-In'] },
  { name: 'SaaS', href: '/industries/saas', body: 'Multi-tenant isolation and the security review that unblocks enterprise deals.', regs: ['SOC 2', 'ISO 27001'] },
  { name: 'Healthcare', href: '/industries/healthcare', body: 'PHI in APIs, cloud storage and integrations.', regs: ['HIPAA', 'DPDP'] },
  { name: 'Stockbrokers & AMCs', href: '/industries/stockbrokers-amcs', body: 'Trading platforms and investor data under SEBI CSCRF.', regs: ['SEBI CSCRF'], span: 'lg:col-span-2' },
  { name: 'E-commerce', href: '/industries/e-commerce', body: 'Checkout logic, account takeover and payment pages.', regs: ['PCI DSS', 'DPDP'] },
  { name: 'Manufacturing & OT', href: '/industries/manufacturing-ot', body: 'Flat networks, remote access and IT/OT boundaries, close to home in Pune.', regs: ['ISO 27001', 'NIST CSF'], span: 'lg:col-span-2' },
]

/* ───────── Comparison table (8.13) ───────── */
export type Cell = 'yes' | 'no' | 'partial' | string
export const comparison: { feature: string; scanner: Cell; vendor: Cell; zenforce: Cell }[] = [
  { feature: 'Manual business-logic testing', scanner: 'no', vendor: 'partial', zenforce: 'yes' },
  { feature: 'Every finding manually verified', scanner: 'no', vendor: 'partial', zenforce: 'yes' },
  { feature: 'Free retest of reported findings', scanner: 'n/a', vendor: 'Often extra', zenforce: 'yes' },
  { feature: 'Findings mapped to compliance controls', scanner: 'no', vendor: 'partial', zenforce: 'yes' },
  { feature: 'Developer-ready fixes with code examples', scanner: 'Generic', vendor: 'partial', zenforce: 'yes' },
  { feature: 'Executive summary for leadership', scanner: 'no', vendor: 'yes', zenforce: 'yes' },
  { feature: 'AI / LLM application testing', scanner: 'no', vendor: 'Rare', zenforce: 'yes' },
  { feature: 'Engineer access during remediation', scanner: 'no', vendor: 'Limited', zenforce: 'yes' },
]

/* ───────── FAQ (8.17): plain strings, reused for FAQPage schema ───────── */
export const faqs = [
  {
    question: 'What is VAPT and how is it different from a penetration test?',
    answer:
      'A vulnerability assessment scans broadly and ranks known weaknesses. A penetration test goes deeper: a tester manually chains weaknesses together to prove what an attacker could actually reach. VAPT combines both, so you get coverage and proof of real impact in one report.',
  },
  {
    question: 'How much does VAPT cost in India?',
    answer:
      'Cost depends on scope: the number of applications, APIs, user roles and IPs, whether testing is black-box or grey-box, the environment, and any compliance deadline. We quote a fixed price after a free scoping call, usually within 24 hours. Our VAPT cost estimator gives you an effort estimate in testing days before you talk to us.',
  },
  {
    question: 'Does a penetration test make us compliant with ISO 27001, SOC 2 or PCI DSS?',
    answer:
      'No. A pentest is important evidence for many frameworks, but compliance also needs policies, controls, monitoring and an audit. ISO 27001 certificates come from accredited certification bodies and SOC reports from licensed CPA firms. We get you audit-ready, provide the VAPT evidence and stay with you through the audit.',
  },
  {
    question: 'How long does a penetration test take?',
    answer:
      'A single web application or API typically takes one to two weeks of testing, including reporting. Larger scopes with multiple apps, cloud accounts or internal networks take longer. You get a timeline in the proposal, and critical issues are reported to you immediately, not saved for the final report.',
  },
  {
    question: 'Do you retest after we fix the vulnerabilities?',
    answer:
      'Yes. One retest of the reported findings is included. We verify each fix, update the status of every finding and issue a retest letter you can share with customers and auditors.',
  },
  {
    question: 'Can you test AI chatbots and LLM-powered features?',
    answer:
      'Yes. We test LLM applications against the OWASP Top 10 for LLM Applications: prompt injection (direct and indirect), sensitive data disclosure, excessive agency through tools and agents, system prompt leakage, RAG and vector-store weaknesses, and unbounded consumption.',
  },
  {
    question: 'Do you sign an NDA, and how do you handle our data?',
    answer:
      'Yes, an NDA is signed before scoping by default. Test data and evidence are stored encrypted, shared only with your named contacts, and deleted after an agreed retention period. Our trust page explains the full process.',
  },
  {
    question: 'Do you work with companies outside Pune and outside India?',
    answer:
      'Yes. We are based in Pune and test remotely for clients across India, the UAE, the US, the UK, Australia and Singapore, with delivery hours that overlap your time zone. Internal network tests can be done on-site on request.',
  },
  {
    question: 'What will our developers receive?',
    answer:
      'Each finding includes a clear description, the affected asset, reproduction steps with evidence, business impact, a CVSS v4.0 score and a specific fix with code-level guidance where relevant. Findings can also be exported to your ticketing system.',
  },
]

/* ───────── Featured illustrative case studies (8.12) ───────── */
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
    slug: 'fintech-lending-api-bola',
    title: 'One ID change exposed every borrower’s KYC',
    industry: 'Fintech',
    service: 'API pentest',
    summary: 'A BOLA/IDOR chain in a lending API let any logged-in user read other borrowers’ KYC documents.',
    severity: { critical: 1, high: 3, medium: 5, low: 4 },
    outcome: 'Fixed and retested within 9 days of the readout',
  },
  {
    slug: 'llm-chatbot-indirect-prompt-injection',
    title: 'A PDF that made the support bot leak data',
    industry: 'SaaS',
    service: 'LLM pentest',
    summary: 'Hidden instructions in an uploaded document hijacked a support chatbot and exfiltrated data through tool calls.',
    severity: { critical: 1, high: 2, medium: 3, low: 2 },
    outcome: 'Tool permissions scoped and output filtering added',
  },
  {
    slug: 'aws-ci-token-to-admin',
    title: 'From a leaked CI token to AWS admin',
    industry: 'Cloud / SaaS',
    service: 'Cloud pentest',
    summary: 'A long-lived CI credential and over-permissive IAM roles allowed escalation to full account admin.',
    severity: { critical: 2, high: 2, medium: 4, low: 3 },
    outcome: 'Least-privilege IAM and short-lived OIDC credentials',
  },
]
