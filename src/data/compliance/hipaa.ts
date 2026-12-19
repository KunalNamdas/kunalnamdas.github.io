import type { ComplianceContent } from '../landing-types'
import { cases, industries, posts } from '../link-index'
import { svc } from './_links'

export const hipaa: ComplianceContent = {
  path: '/compliance/hipaa',
  keyword: 'HIPAA compliance consultant',
  shortName: 'HIPAA',
  category: 'Privacy law',
  serviceType: 'HIPAA Security Rule readiness and risk analysis',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'HIPAA', path: '/compliance/hipaa' },
  ],
  meta: {
    title: 'HIPAA Compliance Consultant | Security Rule | Zenforce',
    description: 'HIPAA compliance consultant for health-tech and business associates: Security Rule risk analysis, safeguards, penetration testing and breach readiness.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'HIPAA · US health data protection',
    title: 'A HIPAA compliance consultant for teams serving US healthcare',
    highlight: 'serving US healthcare',
    intro:
      'If your product or service creates, receives, stores or transmits protected health information for US healthcare organisations, you are likely a business associate under HIPAA. As your HIPAA compliance consultant, we run the risk analysis the Security Rule requires, close safeguard gaps, test your systems the way attackers would, and prepare you for customer audits and breach scenarios.',
    facts: [
      { label: 'Law', value: 'HIPAA Security Rule' },
      { label: 'Regulation', value: '45 CFR Part 164' },
      { label: 'Enforced by', value: 'HHS Office for Civil Rights' },
      { label: 'Pentest', value: 'Included' },
    ],
  },
  heroControls: ['Risk analysis §164.308(a)(1)', 'Risk management plan', 'Access controls', 'Audit controls & logging', 'Business associate agreements'],
  issuer: 'HHS Office for Civil Rights (no official certification exists)',
  overview: {
    title: 'What HIPAA requires from technology providers',
    body: [
      'The Health Insurance Portability and Accountability Act sets US national standards for protecting health information. For technology companies the key part is the Security Rule, which requires administrative, physical and technical safeguards to protect the confidentiality, integrity and availability of electronic protected health information (ePHI). It applies to covered entities, meaning health plans, clearing houses and most providers, and to their business associates, which includes SaaS vendors, cloud and IT service providers, billing companies and many offshore teams in India.',
      'At the centre of the Security Rule is risk analysis: an accurate and thorough assessment of the potential risks and vulnerabilities to ePHI, followed by risk management to reduce them to a reasonable level. HHS has repeatedly reported that failure to conduct an effective risk analysis is one of the most common findings in its investigations. The Breach Notification Rule then requires notice without unreasonable delay and no later than 60 days after discovery of a breach of unsecured PHI. Business associates must notify the covered entity within the same outer limit.',
      'HIPAA has no official certification. Anyone selling a "HIPAA certificate" is selling their own badge. What customers and HHS look for is evidence: a current risk analysis, implemented safeguards, signed business associate agreements, workforce training, logging and an incident response process.',
      'You may have read about a stronger Security Rule. HHS published a proposed rule in January 2025 that would, among other things, require vulnerability scanning at least every six months and penetration testing at least every 12 months. As of December 2026 no final rule has been published, and HHS states the current rule remains in effect. Building those practices now is sensible, and many US customers already ask for them in vendor reviews.',
    ],
    glance: [
      { label: 'Applies to', value: 'Covered entities and business associates' },
      { label: 'Core duty', value: 'Risk analysis and risk management' },
      { label: 'Breach notice', value: 'No later than 60 days after discovery' },
      { label: 'Certification', value: 'None official; evidence-based' },
      { label: 'Proposed rule', value: 'Jan 2025 NPRM; not final as of Dec 2026' },
    ],
  },
  whoNeeds: {
    title: 'Who needs HIPAA readiness',
    intro: 'If US healthcare data passes through your hands, assume HIPAA applies until a lawyer says otherwise.',
    items: [
      { title: 'Health-tech SaaS', body: 'EHR add-ons, telehealth, patient engagement and care-coordination platforms.' },
      { title: 'Revenue cycle and medical billing', body: 'Coding, billing and claims companies, many with delivery teams in India.' },
      { title: 'Healthcare BPO and KPO', body: 'Transcription, prior authorisation, customer support and data abstraction services.' },
      { title: 'Cloud and managed IT providers', body: 'Hosting or administering systems that hold ePHI for US clients.' },
      { title: 'Digital health and wellness apps', body: 'Apps integrated with providers or health plans that handle PHI.' },
      { title: 'AI and analytics vendors', body: 'Models trained or run on clinical data under a business associate agreement.' },
    ],
  },
  auditor: {
    title: 'What customers and HHS look for',
    intro: 'Expect detailed security questionnaires from US health systems, and OCR scrutiny after any breach.',
    items: [
      { title: 'A current risk analysis', body: 'Covering every system that creates, receives, maintains or transmits ePHI, updated when things change.' },
      { title: 'Risk management actions', body: 'Documented decisions and fixes that follow from the analysis.' },
      { title: 'Access and audit controls', body: 'Unique user IDs, least privilege, automatic logoff and logs of access to ePHI.' },
      { title: 'Transmission and storage security', body: 'Encryption in transit and at rest where reasonable, with justification where not.' },
      { title: 'Business associate agreements', body: 'Signed BAAs upstream with customers and downstream with your own subcontractors.' },
      { title: 'Incident and breach readiness', body: 'A tested process to assess incidents and meet notification timelines.' },
    ],
  },
  readiness: {
    title: 'A 90-day HIPAA readiness plan',
    intro: 'For a business associate with a cloud platform and a delivery team.',
    unit: 'Day',
    total: 90,
    phases: [
      { start: 0, end: 15, title: 'ePHI inventory', body: 'Where PHI enters, lives, moves and leaves, including vendors and offshore teams.' },
      { start: 10, end: 35, title: 'Risk analysis', body: 'Threats and vulnerabilities assessed for every ePHI system, with risk ratings.' },
      { start: 30, end: 60, title: 'Safeguard remediation', body: 'Access, logging, encryption, backup and workforce controls implemented.' },
      { start: 45, end: 70, title: 'Penetration testing', body: 'Application, API and cloud testing focused on paths to ePHI.' },
      { start: 60, end: 82, title: 'Policies, BAAs & training', body: 'Policy set, BAA inventory and workforce training records.' },
      { start: 80, end: 90, title: 'Breach tabletop', body: 'Incident simulation against the 60-day notification rule.' },
    ],
  },
  vaptMap: {
    title: 'How testing supports the HIPAA Security Rule',
    intro: 'The current rule is flexible about methods. Testing gives you concrete evidence for several standards.',
    refLabel: 'Security Rule standard',
    rows: [
      { ref: '§164.308(a)(1)', requirement: 'Security management process: risk analysis and risk management.', evidence: 'Penetration test findings provide real exploitability data for the risk analysis and drive risk management actions.' },
      { ref: '§164.308(a)(8)', requirement: 'Evaluation: periodic technical and non-technical evaluation of safeguards.', evidence: 'Annual penetration testing and vulnerability assessment as the technical evaluation.' },
      { ref: '§164.312(a)', requirement: 'Access control: unique user identification and access only for authorised persons.', evidence: 'Authorisation testing across roles and tenants to confirm PHI is isolated.' },
      { ref: '§164.312(b)', requirement: 'Audit controls that record and examine activity in systems containing ePHI.', evidence: 'Checks that attack activity during testing was logged and could be reconstructed.' },
      { ref: '§164.312(c) / (e)', requirement: 'Integrity and transmission security.', evidence: 'API, TLS and data-tampering tests on PHI flows.' },
      { ref: 'Proposed (2025 NPRM)', requirement: 'Vulnerability scanning at least every six months and penetration testing at least every 12 months (not yet final).', evidence: 'Our standard cadence already matches the proposal, so you are ready if it is finalised.' },
    ],
    note: 'Citations refer to 45 CFR Part 164 Subpart C. The 2025 proposal is shown for planning only; it is not in force as of December 2026.',
  },
  deliverables: {
    title: 'What you get from a HIPAA compliance consultant',
    intro: 'Evidence you can share in US customer security reviews.',
    items: [
      { title: 'ePHI data-flow map', body: 'Systems, vendors and people with access to PHI.' },
      { title: 'Security Rule risk analysis', body: 'Documented, repeatable and tied to real test results.' },
      { title: 'Risk management plan', body: 'Prioritised safeguards with owners and dates.' },
      { title: 'Penetration test report', body: 'Executive and technical findings with retest.' },
      { title: 'Policy and BAA pack', body: 'Security policies and a BAA inventory.' },
      { title: 'Breach response playbook', body: 'Assessment steps and notification timelines.' },
    ],
  },
  failures: {
    title: 'Common HIPAA gaps',
    intro: 'These appear in vendor reviews and enforcement actions alike.',
    items: [
      { title: 'No real risk analysis', body: 'A questionnaire filled once, never tied to systems or updated.' },
      { title: 'PHI in unexpected places', body: 'Logs, analytics tools, support tickets and test databases full of real patient data.' },
      { title: 'Missing downstream BAAs', body: 'Subcontractors and SaaS tools handling PHI without agreements.' },
      { title: 'Shared accounts offshore', body: 'Delivery teams using shared logins, defeating access and audit controls.' },
      { title: 'Broken tenant isolation', body: 'One clinic able to see another clinic’s patients through an API.' },
      { title: 'Buying a "HIPAA certificate"', body: 'Paying for a badge instead of building the evidence customers check.' },
    ],
  },
  honesty:
    'There is no official HIPAA certification, and Zenforce does not sell one. We provide risk analysis, safeguard implementation support, penetration testing and breach readiness. HIPAA is enforced by the HHS Office for Civil Rights; for legal questions about whether you are a business associate, consult qualified US counsel.',
  faqs: [
    { question: 'Does HIPAA apply to Indian companies?', answer: 'HIPAA applies to covered entities and their business associates. An Indian company that handles PHI on behalf of a US covered entity or business associate is typically bound contractually through a business associate agreement, and US customers will expect HIPAA-aligned safeguards.' },
    { question: 'Is there an official HIPAA certification?', answer: 'No. HHS does not certify organisations. Compliance is demonstrated through risk analysis, safeguards, policies and evidence.' },
    { question: 'Does HIPAA require penetration testing?', answer: 'The current Security Rule requires risk analysis and periodic evaluation but does not name penetration testing. A January 2025 proposed rule would require it at least every 12 months; it was not final as of December 2026.' },
    { question: 'How quickly must a HIPAA breach be reported?', answer: 'Without unreasonable delay and no later than 60 days after discovery of a breach of unsecured PHI. Business associates must notify the covered entity within the same outer limit.' },
    { question: 'Can we use AI tools with PHI?', answer: 'Only with appropriate safeguards and business associate agreements in place with the AI provider. We test AI features for data leakage as part of our assessments.' },
    { question: 'How does HIPAA relate to SOC 2 or ISO 27001?', answer: 'They overlap heavily. Many health-tech companies use a SOC 2 report or ISO 27001 certificate plus a HIPAA risk analysis and BAAs to satisfy US customers.' },
  ],
  related: {
    services: [svc.web, svc.api, svc.cloud, svc.llm],
    compliance: ['/compliance/soc-2', '/compliance/iso-27001', '/compliance/gdpr', '/compliance/dpdp-act'],
    industries: [industries.healthcare, industries.saas, industries.insurance],
    posts: [posts.socVsIso, posts.awsPentest, posts.apiChecklist],
  },
  caseStudy: cases.healthS3,
  references: [
    { name: 'HHS — Summary of the HIPAA Security Rule', href: 'https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html' },
    { name: 'HHS — Breach Notification Rule', href: 'https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html' },
    { name: 'eCFR — 45 CFR Part 164 Subpart D', href: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D' },
    { name: 'HHS — 2025 Security Rule NPRM fact sheet', href: 'https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/factsheet/index.html' },
    { name: 'Reginfo — RIN 0945-AA22 (Unified Agenda)', href: 'https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=0945-AA22' },
  ],
  cta: {
    title: 'Build HIPAA evidence US customers',
    highlight: 'accept',
    suffix: '.',
    description: 'Tell us how PHI moves through your product and team. You get a risk-analysis plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - eCFR 45 CFR 164 Subpart D and HHS breach pages: notice without unreasonable delay and no later than 60 days
 *   after discovery; business associates notify covered entities within the same limit.
 *   https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D
 * - HHS breach reports to Congress: risk analysis (164.308(a)(1)(ii)(A)) a frequent area of non-compliance.
 *   https://www.hhs.gov/sites/default/files/breach-report-to-congress-2024.pdf
 * - HHS NPRM fact sheet: proposed vulnerability scanning every six months and penetration testing every 12 months.
 *   https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/factsheet/index.html
 * - Federal Register 90 FR 898 (6 Jan 2025); Unified Agenda RIN 0945-AA22 lists final action target 07/2027;
 *   no final rule found on federalregister.gov as of Dec 2026. HHS states the current Security Rule remains in effect.
 * - §164.308(a)(8) evaluation standard: from the Security Rule text (ecfr.gov); hhs.gov returned 403 to automated fetches.
 */
