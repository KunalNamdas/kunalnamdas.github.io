import type { ComplianceContent } from '../landing-types'
import { cases, industries, posts } from '../link-index'
import { svc } from './_links'

export const dpdpAct: ComplianceContent = {
  path: '/compliance/dpdp-act',
  keyword: 'DPDP Act compliance consultant',
  shortName: 'DPDP Act',
  category: 'Indian regulation',
  serviceType: 'DPDP Act 2023 and DPDP Rules 2025 readiness',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'DPDP Act', path: '/compliance/dpdp-act' },
  ],
  meta: {
    title: 'DPDP Act Compliance Consultant | DPDP Rules 2025 | Zenforce',
    description: 'DPDP Act compliance consultant for the 2025 Rules: data mapping, consent, security safeguards, breach readiness and VAPT evidence within the 18-month window.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'Digital Personal Data Protection Act 2023 · DPDP Rules 2025',
    title: 'A DPDP Act compliance consultant for the 18-month countdown',
    highlight: 'the 18-month countdown',
    intro:
      'The DPDP Rules were notified in November 2025, starting an 18-month phased compliance window for most obligations. As your DPDP Act compliance consultant, we map the personal data you hold, fix consent and notice flows, put reasonable security safeguards in place, test them, and prepare you to notify the Data Protection Board and affected people when something goes wrong.',
    facts: [
      { label: 'Law', value: 'DPDP Act 2023' },
      { label: 'Rules notified', value: 'November 2025' },
      { label: 'Max penalty', value: '₹250 crore' },
      { label: 'Phased window', value: '18 months' },
    ],
  },
  heroControls: ['Personal data inventory', 'Notice & consent flows', 'Reasonable security safeguards', 'Breach intimation process', 'Data principal rights'],
  issuer: 'Data Protection Board of India (MeitY framework)',
  overview: {
    title: 'What the DPDP Act and Rules require',
    body: [
      'The Digital Personal Data Protection Act, 2023 is India’s horizontal data protection law. It applies to digital personal data processed in India, and to processing outside India connected with offering goods or services to people in India. Organisations that decide why and how personal data is processed are Data Fiduciaries; vendors that process on their behalf are Data Processors. The Act is enforced by the Data Protection Board of India, a digital-first body whose decisions can be appealed to TDSAT.',
      'The Digital Personal Data Protection Rules, 2025, notified by MeitY in November 2025, operationalise the Act. A small set of provisions, including those establishing the Board, took effect immediately, while most obligations on Data Fiduciaries follow an 18-month phased compliance period. That window is the time to build data inventories, consent and notice flows, security safeguards and breach processes, not to start them at the deadline.',
      'Security sits at the heart of the law. Data Fiduciaries must protect personal data with reasonable security safeguards to prevent breaches. MeitY’s explanatory material describes measures such as encryption, access control, monitoring for unauthorised access, data backups, breach detection and maintenance of logs. If a breach occurs, the Board and each affected Data Principal must be informed, with detailed information to the Board within the period the Rules set. The penalty schedule makes the priorities clear: up to ₹250 crore for failing to take reasonable security safeguards, and up to ₹200 crore for failing to notify a breach.',
      'Significant Data Fiduciaries, notified by the government based on volume and sensitivity of data and other factors, take on extra duties such as data protection impact assessments, periodic audits and appointing a Data Protection Officer based in India. Children’s data requires verifiable parental consent. And Data Principals gain rights to access, correction, erasure and grievance redressal, which the Rules expect Data Fiduciaries to respond to within set timeframes.',
    ],
    glance: [
      { label: 'Regulator', value: 'Data Protection Board of India' },
      { label: 'Rules', value: 'DPDP Rules 2025, notified Nov 2025' },
      { label: 'Security penalty', value: 'Up to ₹250 crore' },
      { label: 'Breach-notice penalty', value: 'Up to ₹200 crore' },
      { label: 'Our role', value: 'Data mapping, safeguards, VAPT, breach readiness' },
    ],
  },
  whoNeeds: {
    title: 'Who needs DPDP readiness',
    intro: 'Almost every Indian business that collects personal data digitally, and foreign businesses serving Indian users.',
    items: [
      { title: 'Consumer apps and platforms', body: 'Fintech, e-commerce, edtech, health and social apps with large Indian user bases.' },
      { title: 'BFSI', body: 'Banks, NBFCs, insurers and brokers, alongside their sector regulators’ data rules.' },
      { title: 'Children-facing services', body: 'Edtech and gaming platforms that need verifiable parental consent.' },
      { title: 'B2B SaaS as processors', body: 'Vendors whose customers will push DPDP obligations down by contract.' },
      { title: 'Employers with large workforces', body: 'Employee personal data is in scope too, from hiring to exit.' },
      { title: 'Foreign companies serving India', body: 'Processing outside India connected with offering goods or services to people in India.' },
    ],
  },
  auditor: {
    title: 'What the Board and your customers will expect',
    intro: 'Enforcement will follow complaints and breaches. Customers will start asking now.',
    items: [
      { title: 'Know your data', body: 'An inventory of personal data, purposes, systems, processors and retention periods.' },
      { title: 'Valid notice and consent', body: 'Clear, itemised notices and consent that is free, specific and withdrawable as easily as it was given.' },
      { title: 'Reasonable security safeguards', body: 'Encryption, access control, monitoring, logging and backups appropriate to the data.' },
      { title: 'Breach intimation readiness', body: 'A process to inform the Board and affected individuals, with detailed reporting within the prescribed time.' },
      { title: 'Rights handling', body: 'Working channels for access, correction, erasure and grievances, with response tracking.' },
      { title: 'Processor contracts', body: 'Agreements requiring processors to protect data and support your obligations.' },
    ],
  },
  readiness: {
    title: 'A 90-day DPDP foundation plan',
    intro: 'Build the foundations early in the phased window, then use the remaining months to mature and test.',
    unit: 'Day',
    total: 90,
    phases: [
      { start: 0, end: 20, title: 'Data discovery', body: 'Personal data inventory across apps, databases, SaaS tools and vendors.' },
      { start: 15, end: 40, title: 'Notice & consent', body: 'Notices, consent capture, withdrawal and children’s consent flows redesigned.' },
      { start: 30, end: 60, title: 'Security safeguards', body: 'Encryption, access control, logging, monitoring and backup gaps closed.' },
      { start: 45, end: 72, title: 'VAPT & fixes', body: 'Application, API and cloud testing of systems holding personal data; retest.' },
      { start: 65, end: 82, title: 'Breach process', body: 'Detection, decision-making and notification templates for Board and individuals.' },
      { start: 80, end: 90, title: 'Rights & contracts', body: 'Rights-request workflow and processor agreements updated.' },
    ],
  },
  vaptMap: {
    title: 'How VAPT evidences DPDP security obligations',
    intro: 'The Act asks for "reasonable security safeguards" without listing tools. Testing shows yours actually work.',
    refLabel: 'Obligation',
    rows: [
      { ref: 'Sec. 8(5)', requirement: 'Protect personal data by taking reasonable security safeguards to prevent personal data breach.', evidence: 'VAPT of systems holding personal data, with findings fixed and retested.' },
      { ref: 'Rules: safeguards', requirement: 'Measures such as encryption, access control, monitoring for unauthorised access and backups.', evidence: 'Testing of encryption, authorisation, logging coverage and exposure of backups and exports.' },
      { ref: 'Sec. 8(6)', requirement: 'Intimate the Board and each affected Data Principal of a personal data breach.', evidence: 'Detection checks during testing and a tested breach decision process.' },
      { ref: 'Sec. 8(2)', requirement: 'Data Fiduciaries remain responsible for processing by their Data Processors.', evidence: 'Vendor risk assessment and testing of integrations with processors.' },
      { ref: 'Sec. 10', requirement: 'Significant Data Fiduciaries: DPIA and periodic audit.', evidence: 'Independent technical assessment as input to DPIAs and audits.' },
      { ref: 'Sec. 9', requirement: 'Verifiable consent for processing children’s data.', evidence: 'Testing of age-gating and consent flows for bypass.' },
    ],
    note: 'Section numbers refer to the DPDP Act, 2023. Detailed safeguards and timelines are set by the DPDP Rules, 2025; confirm current text on MeitY’s website.',
  },
  deliverables: {
    title: 'What you get from a DPDP Act compliance consultant',
    intro: 'A defensible DPDP posture with evidence, not just a policy document.',
    items: [
      { title: 'Personal data inventory', body: 'Data, purposes, systems, processors and retention mapped.' },
      { title: 'Gap assessment', body: 'Act and Rules obligations versus current practice.' },
      { title: 'Notice & consent redesign', body: 'Copy and flow recommendations, including children’s data.' },
      { title: 'VAPT report & retest', body: 'Evidence of reasonable security safeguards.' },
      { title: 'Breach playbook', body: 'Roles, decision tree and templates for Board and individual notices.' },
      { title: 'Roadmap to the deadline', body: 'Month-by-month plan through the phased window.' },
    ],
  },
  failures: {
    title: 'DPDP mistakes to avoid',
    intro: 'Early adopters are already making these.',
    items: [
      { title: 'Treating it as a legal-only project', body: 'Privacy notices change, but systems still leak data through insecure APIs.' },
      { title: 'Waiting for the deadline', body: 'Eighteen months is short for data discovery, redesign and testing at scale.' },
      { title: 'Bundled consent', body: 'One checkbox for everything, which the Act’s itemised, specific consent model does not support.' },
      { title: 'Personal data everywhere', body: 'Copies in analytics tools, logs, spreadsheets and test databases nobody inventoried.' },
      { title: 'No breach decision owner', body: 'Incidents discussed for days with no one accountable for notification.' },
      { title: 'Ignoring processors', body: 'Vendors with weak security handling your customers’ data under your responsibility.' },
    ],
  },
  honesty:
    'There is no DPDP certification, and Zenforce does not sell one. We provide readiness, security safeguard implementation support, VAPT evidence and breach readiness. Legal interpretation of the Act and Rules for your specific case should be confirmed with qualified Indian counsel.',
  faqs: [
    { question: 'When do DPDP Rules obligations apply?', answer: 'The DPDP Rules were notified in November 2025. Provisions establishing the Data Protection Board took effect immediately, and most Data Fiduciary obligations follow an 18-month phased compliance period. Check MeitY for the exact commencement of each rule.' },
    { question: 'What is the maximum penalty under the DPDP Act?', answer: 'Up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach. Failing to notify the Board and affected individuals of a breach can attract up to ₹200 crore.' },
    { question: 'Does the DPDP Act require VAPT?', answer: 'The Act requires reasonable security safeguards and does not name VAPT. Regular VAPT with retesting is the most practical way to show those safeguards work, and many sector regulators require it independently.' },
    { question: 'Do we need to report breaches to CERT-In as well?', answer: 'Possibly. CERT-In’s 2022 Directions require reporting of specified cyber incidents within six hours. A personal data breach may trigger both CERT-In reporting and DPDP intimation to the Board and individuals.' },
    { question: 'Who is a Significant Data Fiduciary?', answer: 'An entity notified by the central government based on factors such as volume and sensitivity of personal data and risk to individuals. Significant Data Fiduciaries must conduct DPIAs, periodic audits and appoint an India-based DPO.' },
    { question: 'Is there a simplified regime for startups?', answer: 'The government has indicated a simplified compliance framework for startups and certain Data Fiduciaries. Check the latest MeitY notifications to see whether you qualify.' },
    { question: 'Does the DPDP Act apply to foreign companies?', answer: 'Yes, where processing outside India is connected with offering goods or services to Data Principals in India.' },
  ],
  related: {
    services: [svc.web, svc.api, svc.mobile, svc.cloudAssess],
    compliance: ['/compliance/cert-in', '/compliance/gdpr', '/compliance/iso-27001', '/compliance/vendor-risk-assessment'],
    industries: [industries.fintech, industries.edtech, industries.ecommerce, industries.healthcare],
    posts: [posts.dpdpChecklist, posts.iso27001India, posts.apiChecklist],
  },
  caseStudy: cases.edtechDpdp,
  references: [
    { name: 'PIB — DPDP Rules, 2025 notified (backgrounder)', href: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf' },
    { name: 'PIB — Government notifies DPDP Rules', href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1' },
    { name: 'PIB — Simplified compliance framework for start-ups', href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2198217&reg=3&lang=1' },
    { name: 'MeitY — DPDP Rules explanatory material', href: 'https://www.meity.gov.in/static/uploads/2026/01/a49c50414777afc2af0b8d59dafacd60.pdf' },
  ],
  cta: {
    title: 'Use the 18 months to build, not to',
    highlight: 'panic',
    suffix: '.',
    description: 'Tell us what personal data you collect and where it lives. You get a DPDP readiness plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - PIB (17 Nov 2025 backgrounder): DPDP Rules notified 14 Nov 2025 (some later PIB pages say 13 Nov; we say
 *   "November 2025"); 18-month phased compliance; max penalty ₹250 crore for failing security safeguards; ₹200 crore
 *   for breach non-notification; Board is digital; appeals to TDSAT; consent managers must be Indian companies.
 *   https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf
 *   https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1
 * - PIB (3 Dec 2025): simplified compliance framework for start-ups. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2198217
 * - MeitY explanatory material: safeguards incl. encryption, access control, monitoring, backups, breach detection,
 *   logs; Board informed without delay with detailed information within 72 hours (stated generically on the page as
 *   "within the period the Rules set" because draft/final wording could not be confirmed on the Gazette text).
 * - DPDP Act 2023 sections 8(2), 8(5), 8(6), 9, 10 (Act text). meity.gov.in returned HTTP 403 to automated fetches.
 */
