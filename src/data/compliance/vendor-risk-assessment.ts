import type { ComplianceContent } from '../landing-types'
import { industries, posts } from '../link-index'
import { svc } from './_links'

export const vendorRisk: ComplianceContent = {
  path: '/compliance/vendor-risk-assessment',
  keyword: 'vendor risk assessment',
  shortName: 'Vendor risk',
  category: 'Advisory service',
  serviceType: 'Third-party and vendor security risk assessment',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'Vendor risk assessment', path: '/compliance/vendor-risk-assessment' },
  ],
  meta: {
    title: 'Vendor Risk Assessment | Third-Party Security | Zenforce',
    description: 'Vendor risk assessment for regulated companies: tiering, evidence-based due diligence, technical validation of critical vendors and contract clauses that work.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'Third-party risk · Due diligence that checks',
    title: 'A vendor risk assessment that looks past the questionnaire',
    highlight: 'past the questionnaire',
    intro:
      'Regulators and frameworks agree that you stay responsible for what your vendors do with your data and systems. A vendor risk assessment from Zenforce tiers your suppliers by risk, reviews real evidence from the critical ones, validates their exposure technically where you have the right to, and turns findings into contract terms and remediation asks.',
    facts: [
      { label: 'Approach', value: 'Risk-tiered' },
      { label: 'Evidence', value: 'Reviewed, not just collected' },
      { label: 'Technical checks', value: 'For critical vendors' },
      { label: 'Frameworks', value: 'ISO, SOC 2, DPDP, RBI, SEBI' },
    ],
  },
  heroControls: ['Vendor inventory', 'Risk tiering', 'Evidence review', 'Technical validation', 'Contract clauses'],
  issuer: 'Zenforce (advisory; not a certification)',
  overview: {
    title: 'Why a vendor risk assessment needs more than a questionnaire',
    body: [
      'Almost every framework you answer to puts vendor risk on you. ISO 27001 Annex A includes supplier relationship controls. SOC 2 reviewers look at vendor management. The DPDP Act keeps Data Fiduciaries responsible for processing by their Data Processors. RBI expects regulated entities to oversee outsourced IT and fintech partners, and SEBI’s CSCRF covers outsourcing and third-party risk. Customers in the US and EU push the same expectations down to Indian suppliers.',
      'The common response, a spreadsheet questionnaire sent to every vendor, rarely works. Vendors self-attest, nobody reads the answers closely, and the riskiest suppliers get the same treatment as the office caterer. Meanwhile real breaches arrive through a support tool with access to production, an analytics script on the checkout page, or a partner API with excessive permissions.',
      'A better approach starts with an inventory and tiering: which vendors touch sensitive data, critical operations or your production environment. Critical vendors get evidence-based review, reading SOC 2 reports and ISO certificates for scope and exceptions rather than just confirming they exist, and where contracts allow, technical validation of their external attack surface and integrations with you.',
      'Findings become actions: remediation requests, compensating controls on your side, contract clauses for breach notification, audit rights and security testing, and a review cadence matched to tier. That gives auditors and regulators a programme they can follow, and gives you fewer surprises.',
    ],
    glance: [
      { label: 'Scope', value: 'SaaS, cloud, outsourcing, fintech partners, processors' },
      { label: 'Method', value: 'Tiering, evidence review, technical validation' },
      { label: 'Output', value: 'Risk register, remediation asks, contract clauses' },
      { label: 'Cadence', value: 'By tier: annual to continuous' },
      { label: 'Our role', value: 'Programme design and assessments' },
    ],
  },
  whoNeeds: {
    title: 'Who needs a vendor risk programme',
    intro: 'Anyone whose auditors, regulators or customers ask about suppliers.',
    items: [
      { title: 'Banks and NBFCs', body: 'Overseeing IT outsourcing and digital lending partners.' },
      { title: 'Brokers and AMCs', body: 'Covering third-party platforms under CSCRF.' },
      { title: 'SaaS companies', body: 'Managing sub-processors for SOC 2 and customer contracts.' },
      { title: 'Insurers and TPAs', body: 'Managing partner integrations holding health data.' },
      { title: 'Healthcare', body: 'Business associate oversight for HIPAA-bound work.' },
      { title: 'Enterprises with large SaaS estates', body: 'Hundreds of tools, few with security review.' },
    ],
  },
  auditor: {
    title: 'What auditors expect from vendor risk',
    intro: 'A programme, not a pile of questionnaires.',
    items: [
      { title: 'Complete inventory', body: 'All vendors with data or system access.' },
      { title: 'Risk-based tiering', body: 'Due diligence proportionate to risk.' },
      { title: 'Evidence review', body: 'Reports and certificates read for scope and exceptions.' },
      { title: 'Contract controls', body: 'Security, notification and audit clauses.' },
      { title: 'Ongoing monitoring', body: 'Reviews at a cadence matched to tier.' },
      { title: 'Offboarding', body: 'Access removed and data returned or deleted.' },
    ],
  },
  readiness: {
    title: 'A 6-week vendor risk programme build',
    intro: 'Then a repeatable cycle.',
    unit: 'Week',
    total: 6,
    phases: [
      { start: 0, end: 2, title: 'Inventory', body: 'Vendors discovered from finance, SSO and contracts.' },
      { start: 1, end: 3, title: 'Tiering', body: 'Criticality by data, access and operations.' },
      { start: 2, end: 5, title: 'Critical vendor reviews', body: 'Evidence review and technical validation.' },
      { start: 4, end: 6, title: 'Contracts & process', body: 'Clauses, cadence and ownership.' },
    ],
  },
  vaptMap: {
    title: 'Technical validation of vendors',
    intro: 'Where you have the right to test, evidence beats attestation.',
    refLabel: 'Check',
    rows: [
      { ref: 'External exposure', requirement: 'Vendor’s internet-facing services relevant to you.', evidence: 'Passive attack-surface review; active testing only with permission.' },
      { ref: 'Integration security', requirement: 'APIs, SSO and data flows between you and the vendor.', evidence: 'API and authorisation testing from your side.' },
      { ref: 'Third-party scripts', requirement: 'Vendor scripts on payment or login pages.', evidence: 'Script inventory and integrity check (supports PCI DSS 6.4.3).' },
      { ref: 'Access to your systems', requirement: 'Vendor accounts in your environment.', evidence: 'Privilege and MFA review of vendor access.' },
      { ref: 'Assurance reports', requirement: 'SOC 2 / ISO scope and exceptions.', evidence: 'Report review with complementary user entity controls mapped.' },
    ],
    note: 'We only actively test vendor systems with written authorisation from the vendor.',
  },
  deliverables: {
    title: 'What you get',
    intro: 'A programme auditors can follow.',
    items: [
      { title: 'Vendor inventory', body: 'With owners and data classifications.' },
      { title: 'Tiering model', body: 'Criteria and assignments.' },
      { title: 'Critical vendor assessments', body: 'Findings and remediation asks.' },
      { title: 'Contract clause library', body: 'Security, notification and audit terms.' },
      { title: 'Review calendar', body: 'Cadence by tier.' },
      { title: 'Risk register', body: 'Third-party risks with treatment.' },
    ],
  },
  failures: {
    title: 'Vendor risk mistakes',
    intro: 'Common across industries.',
    items: [
      { title: 'Everyone gets the same questionnaire', body: 'Effort wasted on low-risk vendors.' },
      { title: 'Certificates not read', body: 'A SOC 2 report whose scope excludes the service you use.' },
      { title: 'Shadow SaaS', body: 'Tools bought on cards, never reviewed.' },
      { title: 'No breach clause', body: 'Vendors with no duty to tell you quickly.' },
      { title: 'Stale reviews', body: 'Assessed once at onboarding, never again.' },
      { title: 'Access never removed', body: 'Former vendors still with accounts.' },
    ],
  },
  honesty:
    'A vendor risk assessment is an advisory review. It does not certify your vendors or replace their own audits. We only test vendor systems with written authorisation.',
  faqs: [
    { question: 'What is a vendor risk assessment?', answer: 'A review of the security risks posed by suppliers that access your data or systems, leading to treatment decisions such as remediation requests, contract terms or alternative vendors.' },
    { question: 'Which vendors should be assessed first?', answer: 'Those with access to sensitive data, production systems or critical operations, such as cloud providers, core platforms, payment processors and support tools.' },
    { question: 'Is a SOC 2 report enough?', answer: 'It is good evidence if its scope covers the service you use and you review exceptions and complementary user entity controls.' },
    { question: 'Can you test our vendors?', answer: 'We test your side of integrations freely. Active testing of vendor systems requires their written authorisation.' },
    { question: 'Which regulations require vendor risk management?', answer: 'Among others: ISO 27001 supplier controls, the DPDP Act’s accountability for processors, RBI outsourcing and IT governance expectations, and SEBI CSCRF third-party requirements.' },
  ],
  related: {
    services: [svc.api, svc.external, svc.vciso, svc.cloudAssess],
    compliance: ['/compliance/gap-assessment', '/compliance/dpdp-act', '/compliance/rbi', '/compliance/soc-2'],
    industries: [industries.banking, industries.saas, industries.insurance],
    posts: [posts.socVsIso, posts.apiChecklist, posts.pciV4],
  },
  references: [
    { name: 'RBI — IT Governance Master Direction', href: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562' },
    { name: 'SEBI — CSCRF circular', href: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724326790365.pdf' },
    { name: 'NIST — CSF 2.0 (GV.SC supply chain)', href: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf' },
  ],
  cta: {
    title: 'Know which vendors could',
    highlight: 'hurt you',
    suffix: '.',
    description: 'Tell us roughly how many vendors you use and your regulator. You get a programme plan and fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - DPDP Act s.8(2) (Data Fiduciary responsible for processors) — see dpdp-act.ts sources.
 * - RBI Master Direction RBI/2023-24/107 (IT outsourcing/third-party oversight):
 *   https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562
 * - SEBI CSCRF (outsourcing/third-party): https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724326790365.pdf
 * - NIST CSF 2.0 GV.SC category: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
 * - PCI DSS v4.0.1 req. 6.4.3 (payment page scripts) — see pci-dss.ts sources.
 */
