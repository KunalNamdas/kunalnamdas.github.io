import type { ComplianceContent } from '../landing-types'
import { industries, posts } from '../link-index'
import { svc } from './_links'

export const soc1: ComplianceContent = {
  path: '/compliance/soc-1',
  keyword: 'SOC 1 readiness',
  shortName: 'SOC 1',
  category: 'Assurance report',
  serviceType: 'SOC 1 (ICFR) readiness',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'SOC 1', path: '/compliance/soc-1' },
  ],
  meta: {
    title: 'SOC 1 Readiness | ICFR Controls for Service Firms | Zenforce',
    description: 'SOC 1 readiness for service organisations whose systems affect client financial reporting: control objectives, ITGCs, testing and evidence for your CPA audit.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'SOC 1 · Controls relevant to financial reporting',
    title: 'SOC 1 readiness for services your clients’ auditors depend on',
    highlight: 'your clients’ auditors depend on',
    intro:
      'SOC 1 readiness matters when your platform processes transactions, payroll, billing or financial data that flow into your clients’ financial statements. Their auditors need assurance over your controls. We help you define control objectives, strengthen IT general controls, test the security around them and prepare the evidence a CPA firm will examine.',
    facts: [
      { label: 'Focus', value: 'Client ICFR' },
      { label: 'Standard', value: 'AICPA SSAE 18 (AT-C 320)' },
      { label: 'Report issued by', value: 'Licensed CPA firm' },
      { label: 'Report types', value: 'Type 1 · Type 2' },
    ],
  },
  heroControls: ['Control objectives defined', 'Logical access ITGCs', 'Change management ITGCs', 'Job scheduling & interfaces', 'Complementary user entity controls'],
  issuer: 'Licensed CPA firms (AICPA attestation standards)',
  overview: {
    title: 'What a SOC 1 report covers, and how it differs from SOC 2',
    body: [
      'The AICPA describes SOC 1 as an examination of controls at a service organisation that are likely to be relevant to user entities’ internal control over financial reporting. In plain terms, if your service changes numbers that end up in a client’s books, such as payroll, payments, invoicing, fund administration, loan servicing or claims processing, your client’s external auditor needs to know your controls work.',
      'A SOC 1 engagement is performed by a CPA firm under the AICPA attestation standards (SSAE 18, AT-C section 320). Instead of the fixed Trust Services Criteria used in SOC 2, you define control objectives tailored to your service, such as "transactions are processed completely and accurately" or "logical access to financial applications is restricted to authorised users", and the controls that achieve them. A Type 1 report addresses design at a point in time; a Type 2 report adds operating effectiveness over a period.',
      'SOC 1 and SOC 2 answer different questions. SOC 1 is read by your client’s financial auditors and controllers. SOC 2 is read by security, risk and procurement teams. Some service organisations need both; many need only one. Deciding correctly saves months of work, and we will tell you plainly if SOC 2 is the report your customers really want.',
      'IT general controls, meaning access, change management, operations and backups, sit underneath almost every SOC 1 control objective. That is where security testing helps: weak authentication, broken authorisation or uncontrolled production access undermine the processing controls that the report is about.',
    ],
    glance: [
      { label: 'Read by', value: 'Client controllers and external auditors' },
      { label: 'Built on', value: 'Your control objectives (not fixed criteria)' },
      { label: 'Engagement standard', value: 'SSAE 18, AT-C 320' },
      { label: 'Issued by', value: 'Licensed CPA firm' },
      { label: 'Our role', value: 'Readiness, ITGC design, security testing' },
    ],
  },
  whoNeeds: {
    title: 'Who typically needs SOC 1',
    intro: 'Service organisations whose processing directly affects clients’ financial statements.',
    items: [
      { title: 'Payroll and HR platforms', body: 'Salary, tax and benefit calculations flow straight into client ledgers.' },
      { title: 'Payment processors and PSPs', body: 'Settlement, reconciliation and fee calculation affect client revenue and cash.' },
      { title: 'Billing and revenue platforms', body: 'Subscription billing and revenue recognition engines used by finance teams.' },
      { title: 'Fund and asset administrators', body: 'NAV calculation, transfer agency and investor accounting services.' },
      { title: 'Lending and loan servicing', body: 'Loan management systems that compute interest, schedules and collections.' },
      { title: 'Finance and accounting outsourcing', body: 'F&A BPOs in India performing transaction processing for global clients.' },
    ],
  },
  auditor: {
    title: 'What the service auditor examines',
    intro: 'The report must give user auditors enough to rely on your controls.',
    items: [
      { title: 'Relevant control objectives', body: 'Objectives that cover the transaction flows and IT processes your clients rely on.' },
      { title: 'Complete system description', body: 'Classes of transactions, reports, interfaces, subservice organisations and complementary user entity controls.' },
      { title: 'Application controls', body: 'Validation, reconciliation and calculation controls that ensure accurate processing.' },
      { title: 'IT general controls', body: 'Access provisioning and reviews, change management, job scheduling, backup and incident handling.' },
      { title: 'Segregation of duties', body: 'No single person able to initiate, approve and post financial transactions or code changes.' },
      { title: 'Evidence across the period', body: 'For Type 2, samples spread over the full period showing controls operated consistently.' },
    ],
  },
  readiness: {
    title: 'A 12-week path to Type 1 readiness',
    intro: 'For a single service line with defined transaction flows. Type 2 follows with an operating period.',
    unit: 'Week',
    total: 12,
    phases: [
      { start: 0, end: 2, title: 'Scope & objectives', body: 'Identify services, transaction classes and the control objectives clients’ auditors need.' },
      { start: 2, end: 5, title: 'Process walkthroughs', body: 'Map processing and ITGCs; identify control gaps and segregation-of-duties conflicts.' },
      { start: 4, end: 8, title: 'Control remediation', body: 'Design missing controls, document procedures and start producing evidence.' },
      { start: 6, end: 9, title: 'Security testing', body: 'Test access control and change paths around financial applications.' },
      { start: 8, end: 11, title: 'Mock testing', body: 'Sample-based testing of every control the way the auditor will.' },
      { start: 11, end: 12, title: 'Auditor hand-off', body: 'System description, control matrix and evidence ready for the CPA firm.' },
    ],
  },
  vaptMap: {
    title: 'Where security testing supports SOC 1 control objectives',
    intro: 'SOC 1 is about financial processing, but most of its IT control objectives depend on security controls holding.',
    refLabel: 'Typical objective',
    rows: [
      { ref: 'Logical access', requirement: 'Access to financial applications and data is restricted to authorised users.', evidence: 'Authentication and authorisation testing across roles, including privilege escalation attempts.' },
      { ref: 'Privileged access', requirement: 'Administrative and database access is restricted and monitored.', evidence: 'Internal network and cloud testing of admin paths, with findings on excessive privilege.' },
      { ref: 'Change management', requirement: 'Changes to financial systems are authorised, tested and approved.', evidence: 'Review of CI/CD paths that could bypass approvals; secure code review of calculation logic.' },
      { ref: 'Data integrity', requirement: 'Transactions are processed completely and accurately.', evidence: 'Business-logic testing for tampering with amounts, quantities, rates or status fields.' },
      { ref: 'Interfaces', requirement: 'Data exchanged with clients and third parties is complete and protected.', evidence: 'API testing of file and data exchange interfaces, including replay and injection.' },
      { ref: 'Operations', requirement: 'Systems are monitored and incidents are resolved.', evidence: 'Findings that test logging and alerting coverage of attack activity.' },
    ],
    note: 'Control objectives are defined by your organisation with your CPA firm; the examples above are typical, not prescribed.',
  },
  deliverables: {
    title: 'What you get from SOC 1 readiness',
    intro: 'Material your controller, your engineers and your service auditor can all use.',
    items: [
      { title: 'Control objective set', body: 'Objectives and controls aligned to what client auditors rely on.' },
      { title: 'Process and ITGC narratives', body: 'Walkthrough documentation for each transaction flow.' },
      { title: 'Gap and SoD analysis', body: 'Missing controls and segregation-of-duties conflicts with fixes.' },
      { title: 'Security test report', body: 'Evidence that access and change controls hold under attack.' },
      { title: 'Mock-test results', body: 'Sample testing of every control before the auditor does it.' },
      { title: 'CUEC list', body: 'Complementary user entity controls clearly stated for your clients.' },
    ],
  },
  failures: {
    title: 'Common SOC 1 pitfalls',
    intro: 'These cause qualified opinions or painful exceptions.',
    items: [
      { title: 'Objectives that miss the point', body: 'Generic objectives that do not cover the transaction flows clients actually rely on.' },
      { title: 'Shared admin accounts', body: 'Developers with production database write access and no logging.' },
      { title: 'Manual reconciliations without evidence', body: 'Checks done in spreadsheets with no reviewer sign-off retained.' },
      { title: 'Ignoring subservice organisations', body: 'Cloud hosting or payment partners not addressed via carve-out or inclusive method.' },
      { title: 'Choosing SOC 1 when SOC 2 is needed', body: 'Producing a financial-controls report for a security questionnaire, or the reverse.' },
      { title: 'No CUECs defined', body: 'Clients unaware of controls they must operate themselves, weakening reliance.' },
    ],
  },
  honesty:
    'SOC 1 reports are issued only by licensed CPA firms under AICPA attestation standards. Zenforce provides readiness, IT general control design and security testing, and supports you during the examination. We do not issue SOC reports.',
  faqs: [
    { question: 'What is a SOC 1 report?', answer: 'A SOC 1 report is a CPA firm’s examination of controls at a service organisation that are likely to be relevant to its clients’ internal control over financial reporting.' },
    { question: 'Do we need SOC 1 or SOC 2?', answer: 'If your service affects clients’ financial statements, such as payroll, payments or billing, their auditors may need SOC 1. If customers are asking about security, availability or confidentiality of their data, they want SOC 2. Some organisations need both.' },
    { question: 'What is the difference between Type 1 and Type 2?', answer: 'Type 1 addresses whether controls are suitably designed at a point in time. Type 2 adds testing of whether they operated effectively over a defined period.' },
    { question: 'Who can issue a SOC 1 report?', answer: 'Only licensed CPA firms. Zenforce prepares you and supports the engagement but does not issue reports.' },
    { question: 'Why does a security firm help with SOC 1?', answer: 'Most SOC 1 IT control objectives depend on access control and change management. Testing those controls under realistic attack conditions finds weaknesses before the auditor or an attacker does.' },
    { question: 'Can an Indian F&A or payroll provider get SOC 1?', answer: 'Yes. Service organisations anywhere can undergo a SOC 1 examination by a CPA firm licensed to issue it; this is common for Indian delivery centres serving US clients.' },
  ],
  related: {
    services: [svc.web, svc.internal, svc.code, svc.vciso],
    compliance: ['/compliance/soc-2', '/compliance/iso-27001', '/compliance/pci-dss', '/compliance/gap-assessment'],
    industries: [industries.fintech, industries.banking, industries.saas],
    posts: [posts.socVsIso, posts.iso27001India, posts.whatIsVapt],
  },
  references: [
    { name: 'AICPA — SOC 1 overview', href: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-1' },
    { name: 'AICPA — SOC 1 guide (ICFR)', href: 'https://www.aicpa-cima.com/cpe-learning/publication/reporting-on-an-examination-of-controls-at-a-service-organization-relevant-to-user-entities-internal-control-over-financial-reporting-soc-1-guide-OPL' },
    { name: 'AICPA — SSAE No. 18', href: 'https://www.aicpa-cima.com/resources/download/aicpa-statement-on-standards-for-attestation-engagements-no-18' },
  ],
  cta: {
    title: 'Give your clients’ auditors what they',
    highlight: 'need',
    suffix: '.',
    description: 'Tell us what your service processes for clients. We will confirm whether SOC 1, SOC 2 or both fit, and send a fixed quote.',
  },
}

/*
 * Sources (verified December 2026):
 * - AICPA SOC 1 page (verbatim): "SOC 1 is an examination of controls at a service organization that are likely to
 *   be relevant to user entities' internal control over financial reporting."
 *   https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-1
 * - AICPA currently effective SSAEs: SOC 1 engagements under AT-C section 320.
 *   https://www.aicpa-cima.com/resources/download/aicpa-ssaes-currently-effective
 * - AICPA SOC 1 guide references type 1 and type 2 reports used by user auditors.
 * - Example control objectives are illustrative; objectives are set by the service organisation.
 */
