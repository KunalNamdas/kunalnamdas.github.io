import type { ComplianceContent } from '../landing-types'
import { industries, posts } from '../link-index'
import { svc } from './_links'

export const irdai: ComplianceContent = {
  path: '/compliance/irdai',
  keyword: 'IRDAI cyber security guidelines',
  shortName: 'IRDAI',
  category: 'Indian regulation',
  serviceType: 'IRDAI Information and Cybersecurity Guidelines readiness',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'IRDAI', path: '/compliance/irdai' },
  ],
  meta: {
    title: 'IRDAI Cyber Security Guidelines 2026 | Readiness | Zenforce',
    description: 'IRDAI cyber security guidelines readiness for insurers, brokers, TPAs and web aggregators: 2026 guideline gap review, VAPT, assurance audit and evidence.',
  },
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'IRDAI · Information and Cybersecurity Guidelines, 2026',
    title: 'IRDAI cyber security guidelines, mapped to what you run',
    highlight: 'mapped to what you run',
    intro:
      'IRDAI revised its information and cybersecurity guidelines in 2026, updating the 2023 framework that insurers and intermediaries have been working to. Meeting the IRDAI cyber security guidelines means governance, risk assessment, secure operations, incident reporting, regular VAPT and an annual assurance audit. We help insurers, brokers, corporate agents, web aggregators and TPAs close gaps against the new text and evidence their controls.',
    facts: [
      { label: 'Current text', value: '2026 Guidelines' },
      { label: 'Replaces', value: '2023 Guidelines' },
      { label: 'Applies to', value: 'Insurers & intermediaries' },
      { label: 'Assurance', value: 'Annual audit incl. VAPT' },
    ],
  },
  heroControls: ['Board-approved policy', 'CISO & IS committee', 'Annual assurance audit', 'VAPT of critical systems', 'Incident reporting'],
  issuer: 'Insurance Regulatory and Development Authority of India',
  overview: {
    title: 'What the IRDAI cyber security guidelines cover',
    body: [
      'The Insurance Regulatory and Development Authority of India first issued comprehensive Information and Cyber Security Guidelines in April 2023 (IRDAI/GA&HR/GDL/MISC/88/04/2023). They set expectations for governance, asset and risk management, data security, application and network security, cloud, outsourcing, incident management and business continuity across the insurance ecosystem.',
      'In 2026 IRDAI published the Information and Cybersecurity Guidelines, 2026 (reference IRDAI/GA&HR/CIR/MISC/51/4/2026), which revise and replace the 2023 text. They are listed on IRDAI’s guidelines page. Industry summaries describe the scope as covering insurers, foreign reinsurer branches, insurance intermediaries such as brokers, corporate agents, web aggregators and TPAs, insurance repositories and the Insurance Information Bureau, with compliance expected from financial year 2026-27. Read the official text for the exact applicability and timelines for your entity.',
      'Across both versions, assurance is a recurring theme. Regulated entities are expected to commission a comprehensive cybersecurity assurance audit annually, including vulnerability assessment and penetration testing of critical systems, carried out by qualified auditors, often CERT-In empanelled organisations. Findings must be tracked to closure and reported to the board and to IRDAI as required.',
      'Insurance holds some of the most sensitive data in financial services: health records, identity documents, bank details and claims histories. Attackers target policyholder portals, agent and broker apps, claims workflows and TPA integrations. Our testing focuses on those paths, while our readiness work ties each finding back to the guideline control it evidences.',
    ],
    glance: [
      { label: 'Current reference', value: 'IRDAI/GA&HR/CIR/MISC/51/4/2026' },
      { label: 'Previous', value: 'IRDAI/GA&HR/GDL/MISC/88/04/2023' },
      { label: 'Entities', value: 'Insurers, intermediaries, repositories (per summaries)' },
      { label: 'Assurance', value: 'Annual audit including VAPT' },
      { label: 'Our role', value: 'Gap review, VAPT and audit readiness' },
    ],
  },
  whoNeeds: {
    title: 'Who needs IRDAI cyber readiness',
    intro: 'Most of the insurance value chain, with applicability confirmed against the 2026 text.',
    items: [
      { title: 'Life, general and health insurers', body: 'Core policy, claims and customer platforms.' },
      { title: 'Insurance brokers', body: 'Placement platforms and client data repositories.' },
      { title: 'Corporate agents and bancassurance', body: 'Integrations with bank and partner channels.' },
      { title: 'Web aggregators and insurtechs', body: 'Comparison and sales platforms with high traffic and lead data.' },
      { title: 'Third-party administrators', body: 'Health claims processing with hospital and insurer integrations.' },
      { title: 'Foreign reinsurer branches', body: 'Operations in India subject to Indian requirements.' },
    ],
  },
  auditor: {
    title: 'What IRDAI and assurance auditors look for',
    intro: 'Evidence that controls exist, work and are overseen.',
    items: [
      { title: 'Governance', body: 'Board-approved policy, CISO role and an information security committee.' },
      { title: 'Asset and risk register', body: 'Critical systems identified and risk-assessed.' },
      { title: 'VAPT of critical systems', body: 'Regular testing of portals, apps, APIs and infrastructure.' },
      { title: 'Third-party oversight', body: 'Security of TPAs, cloud providers and partners.' },
      { title: 'Incident reporting', body: 'Reporting to IRDAI and CERT-In within prescribed timelines.' },
      { title: 'Closure tracking', body: 'Audit and VAPT findings closed with evidence.' },
    ],
  },
  readiness: {
    title: 'A 12-week IRDAI 2026 readiness plan',
    intro: 'For an entity moving from the 2023 controls to the 2026 guidelines.',
    unit: 'Week',
    total: 12,
    phases: [
      { start: 0, end: 3, title: '2023→2026 delta', body: 'What changed and what it means for your controls.' },
      { start: 2, end: 6, title: 'Gap assessment', body: 'Governance, technical and third-party controls reviewed.' },
      { start: 4, end: 8, title: 'VAPT', body: 'Policyholder portals, agent apps, claims and APIs.' },
      { start: 7, end: 11, title: 'Remediation', body: 'Fixes, policy updates and partner actions.' },
      { start: 10, end: 12, title: 'Audit pack', body: 'Evidence organised for the annual assurance audit.' },
    ],
  },
  vaptMap: {
    title: 'How VAPT supports IRDAI controls',
    intro: 'Mapped to control areas rather than clause numbers, which differ between the 2023 and 2026 texts.',
    refLabel: 'Control area',
    rows: [
      { ref: 'Assurance audit', requirement: 'Annual comprehensive cybersecurity assurance audit including VAPT.', evidence: 'VAPT scoped and reported to feed the annual audit.' },
      { ref: 'Application security', requirement: 'Secure development and testing of customer and partner applications.', evidence: 'Web, mobile and API testing of portals, agent apps and integrations.' },
      { ref: 'Network security', requirement: 'Protection of perimeter and internal networks.', evidence: 'External and internal network testing.' },
      { ref: 'Cloud and outsourcing', requirement: 'Security of cloud services and outsourced operations.', evidence: 'Cloud configuration review and testing of partner integrations.' },
      { ref: 'Incident management', requirement: 'Detection and timely reporting of incidents.', evidence: 'Detection review of test activity and runbook alignment.' },
    ],
    note: 'Control areas reflect the structure common to the 2023 and 2026 IRDAI guidelines. Confirm clause references and timelines against the 2026 text on irdai.gov.in.',
  },
  deliverables: {
    title: 'What you get',
    intro: 'Evidence aligned to the 2026 guidelines.',
    items: [
      { title: '2023→2026 delta note', body: 'Changes that affect your control set.' },
      { title: 'Gap assessment report', body: 'Prioritised gaps with owners.' },
      { title: 'VAPT report & retest', body: 'Findings and closure evidence.' },
      { title: 'Third-party risk summary', body: 'TPA, cloud and partner risks.' },
      { title: 'Policy updates', body: 'Recommendations aligned to the new text.' },
      { title: 'Audit evidence pack', body: 'Organised for your assurance auditor.' },
    ],
  },
  failures: {
    title: 'Where insurance entities fall short',
    intro: 'Common weak points across insurers and intermediaries.',
    items: [
      { title: 'Still mapped to 2023', body: 'Policies and audit plans not updated for the 2026 guidelines.' },
      { title: 'Agent apps untested', body: 'Field and partner apps with weak authorisation.' },
      { title: 'TPA integrations', body: 'Shared credentials and broad API access between TPAs and insurers.' },
      { title: 'Claims document exposure', body: 'Uploaded health and identity documents accessible by URL.' },
      { title: 'Audit as a formality', body: 'Annual audit findings carried forward without closure.' },
      { title: 'Shadow aggregator data', body: 'Lead data copied into marketing tools without controls.' },
    ],
  },
  honesty:
    'Zenforce provides IRDAI readiness, gap assessments and VAPT. We do not issue IRDAI compliance certificates and do not claim CERT-In empanelment unless shown on our credentials page. IRDAI and your appointed auditors assess compliance. Applicability details in industry summaries should be confirmed against the official 2026 text.',
  faqs: [
    { question: 'What are the IRDAI cyber security guidelines?', answer: 'IRDAI’s Information and Cybersecurity Guidelines set security expectations for insurers and intermediaries. The 2026 Guidelines (IRDAI/GA&HR/CIR/MISC/51/4/2026) revise the April 2023 guidelines.' },
    { question: 'Who do the 2026 IRDAI guidelines apply to?', answer: 'Industry summaries describe insurers, foreign reinsurer branches, intermediaries such as brokers, corporate agents, web aggregators and TPAs, insurance repositories and the Insurance Information Bureau. Confirm against the official text.' },
    { question: 'Is VAPT mandatory under IRDAI guidelines?', answer: 'The guidelines expect an annual comprehensive assurance audit that includes VAPT of critical systems, along with ongoing vulnerability management.' },
    { question: 'When must we comply with the 2026 guidelines?', answer: 'Summaries indicate compliance from financial year 2026-27. Check the official circular for your entity’s exact timeline.' },
    { question: 'Do TPAs need separate testing?', answer: 'Yes. TPAs hold sensitive health and claims data and integrate with insurers and hospitals, so their own systems and integrations should be tested.' },
  ],
  related: {
    services: [svc.vapt, svc.web, svc.mobile, svc.api],
    compliance: ['/compliance/cert-in', '/compliance/dpdp-act', '/compliance/iso-27001', '/compliance/vendor-risk-assessment'],
    industries: [industries.insurance, industries.healthcare, industries.fintech],
    posts: [posts.whatIsVapt, posts.vaptCost, posts.apiChecklist],
  },
  references: [
    { name: 'IRDAI — Guidelines (incl. Information and Cybersecurity Guidelines, 2026)', href: 'https://irdai.gov.in/guidelines' },
  ],
  cta: {
    title: 'Move from the 2023 controls to',
    highlight: '2026',
    suffix: ' with evidence.',
    description: 'Tell us your entity type and critical platforms. You get a gap and VAPT plan with a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - IRDAI guidelines page lists "IRDAI Information and Cybersecurity Guidelines, 2026", reference
 *   IRDAI/GA&HR/CIR/MISC/51/4/2026 (page updated 08-04-2026). https://irdai.gov.in/guidelines
 * - IRDAI Information and Cyber Security Guidelines 2023, IRDAI/GA&HR/GDL/MISC/88/04/2023 (24 Apr 2023).
 * - Applicability list and FY 2026-27 timeline: from secondary industry summaries only; flagged on the page
 *   as "industry summaries" and "confirm against the official text". irdai.gov.in PDFs were not machine-readable
 *   to our fetcher.
 * - Annual assurance audit including VAPT: carried in the 2023 guidelines and earlier IRDAI cyber guidelines.
 */
