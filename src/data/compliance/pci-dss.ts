import type { ComplianceContent } from '../landing-types'
import { cases, industries, posts } from '../link-index'
import { svc } from './_links'

export const pciDss: ComplianceContent = {
  path: '/compliance/pci-dss',
  keyword: 'PCI DSS compliance in India',
  shortName: 'PCI DSS',
  category: 'International standard',
  serviceType: 'PCI DSS v4.0.1 readiness and penetration testing',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'PCI DSS', path: '/compliance/pci-dss' },
  ],
  meta: {
    title: 'PCI DSS Compliance in India | v4.0.1 Readiness | Zenforce',
    description: 'PCI DSS compliance in India for merchants and service providers: v4.0.1 scoping, segmentation and Requirement 11 penetration testing, plus QSA audit support.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'PCI DSS v4.0.1 · Payment card data security',
    title: 'PCI DSS compliance in India, starting with a smaller scope',
    highlight: 'a smaller scope',
    intro:
      'PCI DSS compliance in India gets expensive when card data touches more systems than it needs to. We help merchants, payment aggregators and service providers reduce the cardholder data environment, close gaps against PCI DSS v4.0.1, and deliver the internal, external and segmentation penetration testing that Requirement 11 demands, with evidence your QSA can use.',
    facts: [
      { label: 'Version', value: 'PCI DSS v4.0.1' },
      { label: 'Pentest', value: 'Req. 11.4, at least annually' },
      { label: 'Assessed by', value: 'QSA or self-assessment' },
      { label: 'Segmentation tests', value: 'Included' },
    ],
  },
  heroControls: ['CDE scoping & segmentation', 'Req. 6.4 public web apps', 'Req. 11.3 vulnerability scans', 'Req. 11.4 penetration testing', 'Req. 12 risk & policies'],
  issuer: 'PCI SSC standard; validated by QSAs, ASVs or self-assessment',
  overview: {
    title: 'What PCI DSS compliance in India means under v4.0.1',
    body: [
      'The Payment Card Industry Data Security Standard applies to every organisation that stores, processes or transmits cardholder data, or that can affect the security of that environment. It is maintained by the PCI Security Standards Council (PCI SSC). Validation requirements, whether an on-site assessment by a Qualified Security Assessor or a Self-Assessment Questionnaire, are set by the card brands and acquirers based on transaction volume and role.',
      'The current version is PCI DSS v4.0.1, a limited revision of v4.0 that clarified wording without adding new requirements. Version 4.0 was retired at the end of 2024, and the requirements that v4.0 introduced as future-dated best practices became mandatory from 31 March 2025. That includes more rigorous authentication, targeted risk analyses for flexible frequencies, script management for payment pages and authenticated internal vulnerability scanning.',
      'Requirement 11 is where testing lives. Requirement 11.3 covers internal and external vulnerability scanning, including quarterly external scans by an Approved Scanning Vendor. Requirement 11.4 covers penetration testing: internal and external tests at least once every 12 months and after significant changes, following a defined methodology, with exploitable vulnerabilities corrected and retested. If you use segmentation to reduce scope, it must be tested too, and service providers face more frequent segmentation testing.',
      'For Indian payment companies, PCI DSS sits alongside RBI expectations on payment security, data localisation of payment system data and card tokenisation. The most valuable early work is scope reduction: tokenisation, hosted payment pages and network segmentation can remove large parts of your estate from assessment entirely.',
    ],
    glance: [
      { label: 'Owner', value: 'PCI Security Standards Council' },
      { label: 'Current version', value: 'v4.0.1 (v4.0 retired 31 Dec 2024)' },
      { label: 'Future-dated reqs', value: 'Mandatory since 31 March 2025' },
      { label: 'Pentest cadence', value: '≥ every 12 months + after significant change' },
      { label: 'Our role', value: 'Scoping, gap remediation, Req. 11 testing' },
    ],
  },
  whoNeeds: {
    title: 'Who must comply with PCI DSS',
    intro: 'If card data passes through your systems, or your systems could affect its security, you are in scope.',
    items: [
      { title: 'Payment aggregators and gateways', body: 'PA/PGs and PSPs processing card payments for merchants are service providers in PCI terms.' },
      { title: 'E-commerce merchants', body: 'Even with a hosted checkout, the pages that redirect or embed payment forms carry obligations.' },
      { title: 'Banks, NBFCs and card issuers', body: 'Issuing, acquiring and card management environments are core PCI scope.' },
      { title: 'Fintech apps with cards', body: 'Wallets, BNPL and prepaid card programmes that handle PAN or tokens.' },
      { title: 'SaaS touching payments', body: 'Platforms embedding payment flows, storing tokens or integrating with processors.' },
      { title: 'Call centres and BPOs', body: 'Teams that take card payments by phone or chat for global clients.' },
    ],
  },
  auditor: {
    title: 'What a QSA looks for',
    intro: 'Assessors start with scope and segmentation, because everything else depends on them.',
    items: [
      { title: 'Accurate scope', body: 'Data-flow diagrams and an inventory showing exactly where cardholder data lives and moves.' },
      { title: 'Proven segmentation', body: 'Penetration test evidence that out-of-scope networks cannot reach the CDE.' },
      { title: 'Requirement 11 evidence', body: 'Passing quarterly ASV scans, internal scans, and an annual penetration test with retest of exploitable findings.' },
      { title: 'Secure software', body: 'Public-facing web applications protected and payment page scripts inventoried and authorised.' },
      { title: 'Strong authentication', body: 'MFA for all access into the CDE and password requirements under v4.0.1.' },
      { title: 'Targeted risk analyses', body: 'Documented analyses justifying any requirement performed at a flexible frequency.' },
    ],
  },
  readiness: {
    title: 'A 90-day PCI DSS readiness plan',
    intro: 'For a payment aggregator or merchant with a cloud-hosted CDE. Larger estates take longer.',
    unit: 'Day',
    total: 90,
    phases: [
      { start: 0, end: 15, title: 'Scope & data flows', body: 'Map cardholder data, identify CDE and connected systems, look for scope reduction.' },
      { start: 10, end: 35, title: 'Gap assessment', body: 'All 12 requirements assessed against v4.0.1, including former future-dated items.' },
      { start: 30, end: 65, title: 'Remediation', body: 'Segmentation, MFA, logging, script management and policies implemented.' },
      { start: 50, end: 75, title: 'Req. 11 testing', body: 'Internal, external, application and segmentation penetration testing.' },
      { start: 70, end: 84, title: 'Fix & retest', body: 'Exploitable findings corrected and retested; scans passing.' },
      { start: 84, end: 90, title: 'QSA / SAQ ready', body: 'Evidence organised for the assessor or self-assessment.' },
    ],
  },
  vaptMap: {
    title: 'How our testing maps to PCI DSS v4.0.1',
    intro: 'Requirement 11 is explicit about testing. We scope and report to match it line by line.',
    refLabel: 'Requirement',
    rows: [
      { ref: '11.4.1', requirement: 'A penetration testing methodology is defined, documented and implemented, covering the CDE perimeter and critical systems from inside and outside.', evidence: 'Documented methodology aligned to industry practice, shared with your QSA before testing.' },
      { ref: '11.4.2', requirement: 'Internal penetration testing at least once every 12 months and after significant changes.', evidence: 'Internal network and application testing of the CDE and connected systems.' },
      { ref: '11.4.3', requirement: 'External penetration testing at least once every 12 months and after significant changes.', evidence: 'External perimeter and internet-facing application testing.' },
      { ref: '11.4.4', requirement: 'Exploitable vulnerabilities and security weaknesses found are corrected and testing is repeated.', evidence: 'Retest included; letter confirming correction of exploitable findings.' },
      { ref: '11.4.5 / 11.4.6', requirement: 'Segmentation controls tested (annually for merchants, more frequently for service providers) and after changes.', evidence: 'Segmentation testing from each out-of-scope segment toward the CDE.' },
      { ref: '11.3.1 / 11.3.2', requirement: 'Internal vulnerability scans and quarterly external scans by an ASV.', evidence: 'Verified internal scanning; we coordinate with your ASV for external scans.' },
      { ref: '6.4.1–6.4.3', requirement: 'Public-facing web applications protected; payment page scripts managed.', evidence: 'Web application testing including payment page script and integrity review.' },
    ],
    note: 'Requirement numbers follow PCI DSS v4.0.1. Your QSA confirms applicability and frequency for your entity type.',
  },
  deliverables: {
    title: 'What you get',
    intro: 'Testing evidence written for your QSA, and remediation guidance written for your engineers.',
    items: [
      { title: 'Scope & data-flow pack', body: 'CDE diagrams, inventory and scope-reduction recommendations.' },
      { title: 'v4.0.1 gap assessment', body: 'Requirement-by-requirement status and remediation plan.' },
      { title: 'Penetration test reports', body: 'Internal, external and application tests mapped to 11.4.' },
      { title: 'Segmentation test report', body: 'Evidence for 11.4.5 / 11.4.6 from every out-of-scope segment.' },
      { title: 'Retest letter', body: 'Confirmation that exploitable findings were corrected (11.4.4).' },
      { title: 'Methodology document', body: 'Your documented pentest methodology for 11.4.1.' },
    ],
  },
  failures: {
    title: 'Where PCI DSS programmes stumble',
    intro: 'The same issues appear in assessment after assessment.',
    items: [
      { title: 'Scope larger than necessary', body: 'Flat networks pull hundreds of systems into scope that tokenisation or segmentation could remove.' },
      { title: 'Segmentation assumed, not tested', body: 'Firewall rules that look right on paper but allow paths into the CDE.' },
      { title: 'Scans mistaken for pentests', body: 'Vulnerability scan output submitted as Requirement 11.4 evidence.' },
      { title: 'Payment page scripts unmanaged', body: 'Third-party scripts on checkout pages with no inventory or integrity checks.' },
      { title: 'No retest', body: 'Exploitable findings fixed but never retested, leaving 11.4.4 unmet.' },
      { title: 'Treating v4.0.1 as v3.2.1', body: 'Former future-dated requirements still unaddressed after 31 March 2025.' },
    ],
  },
  honesty:
    'PCI DSS compliance is validated by Qualified Security Assessors or through Self-Assessment Questionnaires, as required by your acquirer or the card brands. Zenforce provides scoping, gap remediation and Requirement 11 penetration testing, and supports you through validation. We are not a QSA company and do not issue Reports on Compliance.',
  faqs: [
    { question: 'What is the current version of PCI DSS?', answer: 'PCI DSS v4.0.1, published by the PCI Security Standards Council as a limited revision of v4.0. Version 4.0 was retired at the end of 2024.' },
    { question: 'How often is penetration testing required under PCI DSS?', answer: 'Requirement 11.4 calls for internal and external penetration testing at least once every 12 months and after any significant infrastructure or application change, plus segmentation testing if you use segmentation to reduce scope.' },
    { question: 'Is a vulnerability scan enough for PCI DSS?', answer: 'No. Scanning (Requirement 11.3) and penetration testing (Requirement 11.4) are separate requirements. Quarterly external scans must be performed by an Approved Scanning Vendor.' },
    { question: 'Can Zenforce issue our PCI DSS certificate?', answer: 'No. Validation is performed by a QSA or through a self-assessment questionnaire as your acquirer requires. We prepare you and perform the penetration testing your assessor reviews.' },
    { question: 'Does a hosted payment page take us out of scope?', answer: 'It can reduce scope significantly, but the page that hosts or redirects to the payment form still carries requirements, especially under v4.0.1’s payment page script controls.' },
    { question: 'How does PCI DSS relate to RBI rules in India?', answer: 'They are separate. PCI DSS is an industry standard enforced through card brands and acquirers; RBI issues binding directions for regulated entities, including on payment security and data storage. Payment companies in India usually need to satisfy both.' },
  ],
  related: {
    services: [svc.internal, svc.external, svc.web, svc.cloud],
    compliance: ['/compliance/rbi', '/compliance/iso-27001', '/compliance/soc-2', '/compliance/dpdp-act'],
    industries: [industries.fintech, industries.ecommerce, industries.banking],
    posts: [posts.pciV4, posts.internalVsExternal, posts.vaptCost],
  },
  caseStudy: cases.checkout,
  references: [
    { name: 'PCI SSC — Document Library (PCI DSS v4.0.1)', href: 'https://www.pcisecuritystandards.org/document_library/' },
    { name: 'PCI SSC — PCI Perspectives blog', href: 'https://blog.pcisecuritystandards.org/' },
  ],
  cta: {
    title: 'Shrink your PCI scope before you',
    highlight: 'test it',
    suffix: '.',
    description: 'Share your payment flows and assessment deadline. You get a scoping view and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - PCI SSC Document Library features "PCI DSS v4.0.1" and "Summary of Changes v4.0 to v4.0.1"; no newer version
 *   listed as of Dec 2026. https://www.pcisecuritystandards.org/document_library/
 * - PCI SSC blog (latest posts 8–9 Dec 2026) announces no version newer than v4.0.1.
 *   https://blog.pcisecuritystandards.org/
 * - v4.0 retirement (31 Dec 2024), future-dated requirements effective 31 March 2025, and Requirement 11.3 / 11.4
 *   wording (12-month cadence, after significant change, segmentation testing, retest of exploitable findings) are
 *   from the PCI DSS v4.0.1 standard text and PCI SSC publications. The PDF was not machine-readable in our check;
 *   requirement numbers were cross-checked against multiple QSA publications.
 */
