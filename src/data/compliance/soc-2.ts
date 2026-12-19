import type { ComplianceContent } from '../landing-types'
import { cases, industries, posts } from '../link-index'
import { svc } from './_links'

export const soc2: ComplianceContent = {
  path: '/compliance/soc-2',
  keyword: 'SOC 2 readiness consultant',
  shortName: 'SOC 2',
  category: 'Assurance report',
  serviceType: 'SOC 2 Type I and Type II readiness',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'SOC 2', path: '/compliance/soc-2' },
  ],
  meta: {
    title: 'SOC 2 Readiness Consultant | Type I & Type II | Zenforce',
    description: 'SOC 2 readiness consultant for Type I and Type II: scoping the Trust Services Criteria, control design, penetration testing and evidence before your CPA audit.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'SOC 2 · AICPA Trust Services Criteria',
    title: 'A SOC 2 readiness consultant for teams with a deal on the line',
    highlight: 'a deal on the line',
    intro:
      'When a US or enterprise customer asks for your SOC 2 report, the clock starts. As a SOC 2 readiness consultant, we scope the Trust Services Criteria that matter to your customers, design controls that fit how your engineers already work, run the penetration test auditors expect to see, and organise evidence so your CPA firm’s fieldwork is uneventful.',
    facts: [
      { label: 'Framework', value: 'AICPA TSC (2017, rev. 2022)' },
      { label: 'Type I readiness', value: '8–12 weeks' },
      { label: 'Report issued by', value: 'Licensed CPA firm' },
      { label: 'Pentest', value: 'Included' },
    ],
  },
  heroControls: ['CC6 Logical access', 'CC7 System operations', 'CC8 Change management', 'CC9 Vendor risk', 'CC4 Monitoring activities'],
  issuer: 'Licensed CPA firms (AICPA attestation standards)',
  overview: {
    title: 'What SOC 2 is, and what the report proves',
    body: [
      'SOC 2 is an attestation report, not a certificate. An independent CPA firm examines the controls at your service organisation against the AICPA’s Trust Services Criteria for security, availability, processing integrity, confidentiality and privacy, and issues an opinion your customers can rely on. Security, known as the Common Criteria, is always in scope; the other categories are added when your customers need them.',
      'There are two report types. A Type I report gives an opinion on whether your system description is fair and your controls are suitably designed at a point in time. A Type II report adds testing of whether those controls operated effectively over an observation period, often between three and twelve months. Many companies start with Type I to unblock a deal and move to Type II as the next milestone.',
      'The criteria themselves date from 2017. In 2022 the AICPA revised the points of focus, the guidance that illustrates each criterion, adding emphasis on areas such as secure development and privacy by design, without changing the criteria. In November 2026 the AICPA also published exposure drafts of proposed 2027 criteria. Those are proposals, not requirements, so your 2026 audit is still performed against the current criteria.',
      'SOC 2 is principles-based. The same criterion can be met by very different controls in a 15-person startup and a 2,000-person enterprise. Good readiness work finds the lightest set of controls that genuinely meets each criterion, automates evidence where possible, and avoids building a compliance programme your team will abandon after the first audit.',
    ],
    glance: [
      { label: 'Owner of criteria', value: 'AICPA' },
      { label: 'Report types', value: 'Type I (design) · Type II (operation over time)' },
      { label: 'Always in scope', value: 'Security (Common Criteria)' },
      { label: 'Issued by', value: 'Licensed CPA firm' },
      { label: 'Our role', value: 'Readiness, control design, pentest, evidence' },
    ],
  },
  whoNeeds: {
    title: 'Who is asked for a SOC 2 report',
    intro: 'If you sell software or services that touch customer data, especially to North America, expect the question.',
    items: [
      { title: 'B2B SaaS selling to the US', body: 'SOC 2 is the default security evidence in US procurement and vendor-risk reviews.' },
      { title: 'Indian SaaS moving upmarket', body: 'Enterprise customers in India and the Middle East increasingly accept or ask for SOC 2 alongside ISO 27001.' },
      { title: 'Data and analytics platforms', body: 'Anyone processing customer datasets is asked about confidentiality and processing integrity.' },
      { title: 'Managed service providers', body: 'MSPs and IT outsourcers with admin access to client systems face detailed control questions.' },
      { title: 'Fintech infrastructure', body: 'Payments, lending and banking-as-a-service platforms that serve regulated customers.' },
      { title: 'AI product companies', body: 'Customers want assurance over how prompts, training data and outputs are protected.' },
    ],
  },
  auditor: {
    title: 'What the CPA auditor tests',
    intro: 'Auditors work from your system description and control matrix, then sample evidence.',
    items: [
      { title: 'A fair system description', body: 'Infrastructure, software, people, data and procedures described accurately, including subservice organisations.' },
      { title: 'Control design against each criterion', body: 'Every applicable criterion mapped to at least one control that would prevent or detect the risk.' },
      { title: 'Access and change evidence', body: 'Onboarding and offboarding tickets, periodic access reviews and approved, tested production changes.' },
      { title: 'Risk assessment and monitoring', body: 'A documented risk assessment, vulnerability management and follow-up of identified deficiencies.' },
      { title: 'Penetration testing', body: 'Most auditors expect an independent penetration test with tracked remediation as part of CC4 and CC7 evidence.' },
      { title: 'Vendor management', body: 'Due diligence and monitoring of critical vendors, including their own SOC reports.' },
    ],
  },
  readiness: {
    title: 'A 90-day plan to Type I readiness',
    intro: 'For a cloud-native SaaS company of 20–150 people. A Type II observation period follows once controls are running.',
    unit: 'Day',
    total: 90,
    phases: [
      { start: 0, end: 14, title: 'Scope & gap assessment', body: 'Choose criteria, define the system boundary, map existing controls and list gaps.' },
      { start: 10, end: 40, title: 'Control design', body: 'Policies, access reviews, change management, vendor management and incident response designed to fit your tooling.' },
      { start: 30, end: 60, title: 'Penetration test & fixes', body: 'Application, API and cloud testing; critical issues fixed and retested before fieldwork.' },
      { start: 45, end: 75, title: 'Evidence & automation', body: 'Evidence collected, automated where your stack allows, and organised against the control matrix.' },
      { start: 70, end: 84, title: 'Readiness review', body: 'Mock audit of every control; system description finalised.' },
      { start: 84, end: 90, title: 'Hand over to CPA firm', body: 'Auditor briefed, fieldwork scheduled, your team ready for walkthroughs.' },
    ],
  },
  vaptMap: {
    title: 'How penetration testing maps to the Trust Services Criteria',
    intro: 'The criteria do not mandate a pentest by name, but testing evidence supports several Common Criteria directly.',
    refLabel: 'Criterion',
    rows: [
      { ref: 'CC4.1', requirement: 'Ongoing and separate evaluations to ascertain whether controls are present and functioning.', evidence: 'An independent penetration test is a separate evaluation of security controls, with documented results.' },
      { ref: 'CC4.2', requirement: 'Deficiencies are communicated and corrected in a timely manner.', evidence: 'Risk-rated findings, remediation tracking and a retest letter showing closure dates.' },
      { ref: 'CC7.1', requirement: 'Detection and monitoring procedures to identify vulnerabilities and configuration changes.', evidence: 'Vulnerability assessment and cloud configuration review results, repeated on a schedule.' },
      { ref: 'CC6.1 / CC6.6', requirement: 'Logical access security and protection against threats from outside the system boundary.', evidence: 'Authentication, authorisation, API and external perimeter testing.' },
      { ref: 'CC6.8', requirement: 'Controls to prevent or detect unauthorised or malicious software.', evidence: 'Testing of upload handling, dependency exposure and endpoint hardening where in scope.' },
      { ref: 'CC8.1', requirement: 'Changes are authorised, designed, tested and approved.', evidence: 'Pre-release security testing and secure code review tied to your change process.' },
      { ref: 'CC3.2', requirement: 'Risks are identified and analysed.', evidence: 'Findings feed the risk register with likelihood and impact grounded in real exploitation.' },
    ],
    note: 'Criteria references follow the AICPA 2017 Trust Services Criteria (with revised points of focus, 2022). Your auditor decides which evidence they sample.',
  },
  deliverables: {
    title: 'What a SOC 2 readiness consultant delivers before the auditor arrives',
    intro: 'Everything your CPA firm needs to plan fieldwork, plus evidence your engineers can maintain.',
    items: [
      { title: 'Readiness assessment', body: 'Criterion-by-criterion gaps and a prioritised remediation plan.' },
      { title: 'Control matrix', body: 'Controls mapped to criteria with owners, frequency and evidence source.' },
      { title: 'Draft system description', body: 'Section III of the report drafted with you, ready for auditor review.' },
      { title: 'Policy set', body: 'The policies auditors ask for, written to match real practice.' },
      { title: 'Penetration test report', body: 'Independent test with retest letter for CC4 and CC7 evidence.' },
      { title: 'Auditor support', body: 'We join walkthroughs and help answer requests during fieldwork.' },
    ],
  },
  failures: {
    title: 'Why SOC 2 audits produce exceptions',
    intro: 'Exceptions in a Type II report usually come from operational gaps, not missing policies.',
    items: [
      { title: 'Offboarding gaps', body: 'Leavers whose access to production, code or SaaS tools was not removed on time.' },
      { title: 'Unreviewed access', body: 'Quarterly access reviews that were skipped, rubber-stamped or not documented.' },
      { title: 'Changes without approval', body: 'Hotfixes pushed straight to production without peer review or a ticket.' },
      { title: 'Vendor reviews never done', body: 'Critical vendors listed but never assessed, and no review of their SOC reports.' },
      { title: 'Pentest findings left open', body: 'High-severity findings from the last test still open at fieldwork with no risk acceptance.' },
      { title: 'Scope creep', body: 'Including every criterion and every product, multiplying controls and evidence for no customer benefit.' },
    ],
  },
  honesty:
    'SOC 2 reports are issued only by licensed CPA firms under AICPA attestation standards. Zenforce provides readiness, control design, penetration testing and evidence support, and stays with you through fieldwork. We do not issue SOC 2 reports, and we work alongside the CPA firm you choose.',
  faqs: [
    { question: 'What is the difference between SOC 2 Type I and Type II?', answer: 'Type I gives an opinion on the design of your controls at a point in time. Type II also tests whether the controls operated effectively over an observation period, commonly three to twelve months. Customers usually prefer Type II.' },
    { question: 'How long does SOC 2 readiness take?', answer: 'A focused SaaS company can typically be ready for a Type I examination in eight to twelve weeks. A Type II then needs an observation period of operating evidence before the auditor can report.' },
    { question: 'Can Zenforce issue our SOC 2 report?', answer: 'No. Only licensed CPA firms can issue SOC 2 reports. We prepare you for the examination and support you during it; independence between readiness and audit is important.' },
    { question: 'Is a penetration test required for SOC 2?', answer: 'The Trust Services Criteria do not name penetration testing, but most auditors expect independent testing as evidence for monitoring and vulnerability management criteria, and most customers ask for the pentest summary alongside the report.' },
    { question: 'Which Trust Services Criteria should we include?', answer: 'Security is always included. Add availability, confidentiality, processing integrity or privacy only when customer contracts or questionnaires require them, because each adds controls and evidence.' },
    { question: 'Are the SOC 2 criteria changing?', answer: 'The current criteria are the 2017 Trust Services Criteria with points of focus revised in 2022. The AICPA published exposure drafts of proposed 2027 criteria in November 2026; until finalised and effective, audits use the current criteria.' },
    { question: 'Can an Indian company get a SOC 2 report?', answer: 'Yes. SOC 2 applies to service organisations anywhere. The examination is performed by a CPA firm licensed to issue it; many work with Indian companies remotely.' },
  ],
  related: {
    services: [svc.web, svc.api, svc.cloud, svc.vciso],
    compliance: ['/compliance/soc-1', '/compliance/iso-27001', '/compliance/hipaa', '/compliance/vendor-risk-assessment'],
    industries: [industries.saas, industries.fintech, industries.healthcare],
    posts: [posts.socVsIso, posts.iso27001India, posts.apiChecklist],
  },
  caseStudy: cases.soc2,
  references: [
    { name: 'AICPA — SOC suite of services', href: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2' },
    { name: 'AICPA — 2017 Trust Services Criteria (revised points of focus, 2022)', href: 'https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022' },
    { name: 'AICPA — SSAE No. 18 (attestation standards)', href: 'https://www.aicpa-cima.com/resources/download/aicpa-statement-on-standards-for-attestation-engagements-no-18' },
  ],
  cta: {
    title: 'Get your SOC 2 report without stalling the',
    highlight: 'deal',
    suffix: '.',
    description: 'Tell us who is asking for SOC 2 and by when. You get a readiness plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - AICPA SOC suite page: CPAs provide SOC assurance reports; SOC 2 covers security, availability, processing
 *   integrity, confidentiality or privacy; "AICPA Exposure Drafts: Proposed 2027 SOC 2 Trust Services Criteria and
 *   Description Criteria" dated 16 Nov 2026. https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2
 * - AICPA 2017 TSC with revised points of focus (2022): criteria unchanged, points of focus revised.
 *   https://www.aicpa-cima.com/resources/article/2017-trust-services-criteria-with-revised-points-of-focus-2022
 * - AICPA SSAE 18 / currently effective SSAEs: SOC 2 under AT-C 205, SOC 1 under AT-C 320.
 *   https://www.aicpa-cima.com/resources/download/aicpa-ssaes-currently-effective
 * - Type I vs Type II definitions and the 3–12 month observation range are standard AICPA guide concepts; the AICPA
 *   guide itself is paywalled, so the range is stated as "often" rather than as a rule.
 * - CC criteria references (CC3.2, CC4.1, CC4.2, CC6.1, CC6.6, CC6.8, CC7.1, CC8.1) from the 2017 TSC.
 */
