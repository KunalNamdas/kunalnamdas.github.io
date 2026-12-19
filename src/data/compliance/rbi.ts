import type { ComplianceContent } from '../landing-types'
import { cases, industries, posts } from '../link-index'
import { svc } from './_links'

export const rbi: ComplianceContent = {
  path: '/compliance/rbi',
  keyword: 'RBI cyber security audit',
  shortName: 'RBI',
  category: 'Indian regulation',
  serviceType: 'RBI IT governance and cyber security audit readiness',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'RBI', path: '/compliance/rbi' },
  ],
  meta: {
    title: 'RBI Cyber Security Audit | Banks & NBFCs | Zenforce',
    description: 'RBI cyber security audit readiness for banks and NBFCs: 6-monthly VA, annual PT, IT governance evidence and the 2026 commercial bank directions explained.',
  },
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'RBI · IT governance and cyber resilience',
    title: 'RBI cyber security audit readiness for banks and NBFCs',
    highlight: 'banks and NBFCs',
    intro:
      'RBI expects regulated entities to test critical, customer-facing systems on a fixed cadence: vulnerability assessment at least every six months and penetration testing at least every year. For an RBI cyber security audit to go smoothly, you also need governance, logging, incident reporting and third-party evidence. We help NBFCs, banks and other regulated entities prepare, test and close gaps, including under RBI’s new 2026 directions for commercial banks.',
    facts: [
      { label: 'VA', value: 'At least every 6 months' },
      { label: 'PT', value: 'At least every 12 months' },
      { label: 'NBFC MD', value: 'Effective 1 Apr 2024' },
      { label: 'Bank directions', value: '31 July 2026' },
    ],
  },
  heroControls: ['IT strategy & governance', 'VA every 6 months', 'PT every 12 months', 'Incident reporting to RBI & CERT-In', 'Outsourcing risk'],
  issuer: 'Reserve Bank of India',
  overview: {
    title: 'Which RBI rules apply to you',
    body: [
      'For many entities the core document is the Master Direction on Information Technology Governance, Risk, Controls and Assurance Practices (RBI/2023-24/107), issued on 7 November 2023 and effective from 1 April 2024. It applies to NBFCs in the Top, Middle and Upper Layers, credit information companies and all-India financial institutions such as EXIM Bank, NABARD, NaBFID, NHB and SIDBI, among others listed in the direction. It sets expectations for IT governance, a board-level IT strategy committee, IT and information security risk management, business continuity, and information systems audit.',
      'Testing is explicit. Regulated entities must conduct vulnerability assessment at least once every six months and penetration testing at least once every 12 months for critical information systems and those in the DMZ that have customer interfaces, carried out by appropriately trained and independent experts. Findings must be tracked to closure, and cyber incidents must be reported to RBI and to CERT-In.',
      'For commercial banks the picture changed in 2026. On 31 July 2026 RBI issued the Reserve Bank of India (Commercial Banks – Cybersecurity, Technology: Risk, Resilience and Assurance Framework) Directions, 2026, effective immediately. They consolidate and replace earlier cybersecurity and IT governance instructions for commercial banks, excluding small finance banks, payments banks and local area banks, while keeping the six-monthly VA and annual PT cadence for critical systems. If you are a commercial bank, map your existing controls to the new directions now.',
      'Other entities, such as co-operative banks, payment system operators and payment aggregators, have their own RBI frameworks. We confirm which instruments apply before we scope anything, because testing to the wrong framework wastes time and leaves real gaps.',
    ],
    glance: [
      { label: 'NBFCs and AIFIs', value: 'Master Direction RBI/2023-24/107' },
      { label: 'Commercial banks', value: '2026 Cybersecurity, Technology directions' },
      { label: 'VA cadence', value: 'At least every 6 months (critical/DMZ)' },
      { label: 'PT cadence', value: 'At least every 12 months (critical/DMZ)' },
      { label: 'Testers', value: 'Trained and independent experts' },
    ],
  },
  whoNeeds: {
    title: 'Who needs RBI cyber audit readiness',
    intro: 'Each category has its own instruments. We start by confirming which apply.',
    items: [
      { title: 'NBFCs (Middle, Upper, Top Layers)', body: 'Lenders, digital lending platforms and housing finance companies under the 2023 Master Direction.' },
      { title: 'Commercial banks', body: 'Now under the 2026 Cybersecurity, Technology directions.' },
      { title: 'All-India financial institutions', body: 'EXIM Bank, NABARD, NaBFID, NHB and SIDBI.' },
      { title: 'Credit information companies', body: 'Holding sensitive credit data at national scale.' },
      { title: 'Fintech partners of REs', body: 'Lending service providers and tech partners whose systems REs must oversee.' },
      { title: 'Payment entities', body: 'Payment aggregators and system operators with their own RBI security requirements.' },
    ],
  },
  auditor: {
    title: 'What RBI inspectors and IS auditors look for',
    intro: 'Expect evidence of governance and testing, not just a report.',
    items: [
      { title: 'Board oversight', body: 'IT strategy committee minutes, approved policies and risk appetite.' },
      { title: 'Testing on cadence', body: 'VA every six months and PT every year for critical and DMZ systems.' },
      { title: 'Independent testers', body: 'Evidence that testers are trained and independent of the systems tested.' },
      { title: 'Findings closure', body: 'Tracked remediation with risk acceptance where justified.' },
      { title: 'Incident reporting', body: 'Reporting to RBI and CERT-In within prescribed timelines.' },
      { title: 'Third-party risk', body: 'Oversight of outsourced IT, cloud and fintech partners.' },
    ],
  },
  readiness: {
    title: 'A 12-week plan for your next RBI cyber security audit',
    intro: 'For an NBFC preparing for IS audit or inspection.',
    unit: 'Week',
    total: 12,
    phases: [
      { start: 0, end: 2, title: 'Applicability & inventory', body: 'Instruments that apply; critical and DMZ systems listed.' },
      { start: 1, end: 5, title: 'Governance gap review', body: 'Policies, committees and risk processes against the direction.' },
      { start: 3, end: 7, title: 'VA and PT', body: 'Customer apps, APIs, LOS/LMS, core platforms and network.' },
      { start: 6, end: 10, title: 'Remediation', body: 'Fixes, compensating controls and risk acceptances.' },
      { start: 9, end: 12, title: 'Retest & audit pack', body: 'Closure evidence and audit-ready documentation.' },
    ],
  },
  vaptMap: {
    title: 'RBI testing requirements and how we meet them',
    intro: 'Our cadence and reporting follow the direction’s language so auditors can trace each requirement.',
    refLabel: 'RBI requirement',
    rows: [
      { ref: 'MD 2023, VA', requirement: 'Vulnerability assessment at least once every six months for critical systems and DMZ systems with customer interfaces.', evidence: 'Six-monthly VA calendar with authenticated scanning and validated results.' },
      { ref: 'MD 2023, PT', requirement: 'Penetration testing at least once every 12 months for the same systems.', evidence: 'Annual manual PT of apps, APIs, network and cloud.' },
      { ref: 'MD 2023, testers', requirement: 'Testing by appropriately trained and independent experts.', evidence: 'Tester credentials and independence statement in every report.' },
      { ref: 'MD 2023, incidents', requirement: 'Report cyber incidents to RBI and CERT-In.', evidence: 'Detection review and incident runbook aligned to both reporting routes.' },
      { ref: '2026 Bank Directions', requirement: 'Commercial banks: consolidated framework retaining VA every 6 months and PT every 12 months.', evidence: 'Gap mapping from earlier instructions to the 2026 directions.' },
    ],
    note: 'Based on RBI Master Direction RBI/2023-24/107 (7 Nov 2023) and RBI/DoS/2026-27/410 (31 July 2026). Paragraph numbers differ between instruments; we cite the instrument that applies to you in your report.',
  },
  deliverables: {
    title: 'What you get',
    intro: 'Evidence that maps to the RBI instrument you are regulated under.',
    items: [
      { title: 'Applicability memo', body: 'Which RBI instruments apply and to which systems.' },
      { title: 'VA reports (six-monthly)', body: 'Validated vulnerabilities with risk ratings.' },
      { title: 'PT report (annual)', body: 'Manual testing with attack narratives and fixes.' },
      { title: 'Governance gap report', body: 'Policies, committees and processes against the direction.' },
      { title: 'Closure evidence', body: 'Retest results and remediation tracker.' },
      { title: 'Third-party risk summary', body: 'Key outsourced and fintech partner risks.' },
    ],
  },
  failures: {
    title: 'Common RBI audit observations',
    intro: 'Weak points IS auditors commonly look for.',
    items: [
      { title: 'Missed six-month VA', body: 'Annual testing only, missing the VA cadence.' },
      { title: 'Incomplete inventory', body: 'Critical or DMZ systems missing from scope.' },
      { title: 'Repeat findings', body: 'The same vulnerabilities across consecutive cycles.' },
      { title: 'Fintech partner blind spots', body: 'Lending partner apps holding customer data never tested.' },
      { title: 'Committee on paper', body: 'IT strategy committee without meaningful oversight records.' },
      { title: 'Old instruments', body: 'Commercial banks still mapping to repealed circulars after the 2026 directions.' },
    ],
  },
  honesty:
    'Zenforce provides VA/PT, IT governance gap assessments and audit readiness. We do not issue RBI compliance certificates; compliance is assessed by RBI and your appointed IS auditors. Legal interpretation of RBI directions should be confirmed with your compliance function.',
  faqs: [
    { question: 'How often does RBI require VAPT?', answer: 'For critical information systems and DMZ systems with customer interfaces: vulnerability assessment at least once every six months and penetration testing at least once every 12 months, by trained and independent experts.' },
    { question: 'Does the 2023 IT governance Master Direction apply to all NBFCs?', answer: 'It applies to NBFCs in the Top, Upper and Middle Layers, among other entities. Base Layer NBFCs are outside its scope but are still expected to manage IT risk sensibly.' },
    { question: 'What changed for banks in 2026?', answer: 'RBI issued the Commercial Banks – Cybersecurity, Technology: Risk, Resilience and Assurance Framework Directions on 31 July 2026, effective immediately, consolidating earlier instructions for commercial banks (excluding SFBs, payments banks and LABs).' },
    { question: 'Must the tester be CERT-In empanelled?', answer: 'RBI asks for trained and independent experts. Many REs choose CERT-In empanelled firms by policy; check your board-approved policy and auditor expectations.' },
    { question: 'Do we need to test our fintech partners?', answer: 'Regulated entities remain responsible for outsourced activities. Testing partner integrations and reviewing partner security is expected.' },
  ],
  related: {
    services: [svc.vapt, svc.web, svc.api, svc.network],
    compliance: ['/compliance/cert-in', '/compliance/sebi-cscrf', '/compliance/pci-dss', '/compliance/vendor-risk-assessment'],
    industries: [industries.banking, industries.fintech, industries.insurance],
    posts: [posts.whatIsVapt, posts.vaptCost, posts.internalVsExternal],
  },
  caseStudy: cases.lendingBola,
  references: [
    { name: 'RBI — Master Direction on IT Governance, Risk, Controls and Assurance Practices', href: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562' },
    { name: 'RBI — Commercial Banks Cybersecurity, Technology Directions, 2026', href: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13643&Mode=0' },
  ],
  cta: {
    title: 'Pass your next RBI audit without',
    highlight: 'repeat findings',
    suffix: '.',
    description: 'Tell us your entity type and critical systems. You get a VA/PT calendar and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - RBI Master Direction RBI/2023-24/107 (DoS.CO.CSITEG/SEC.7/31.01.015/2023-24), 7 Nov 2023, effective 1 Apr 2024:
 *   applicability (NBFC Top/Upper/Middle Layers, CICs, AIFIs incl. EXIM, NABARD, NaBFID, NHB, SIDBI, plus commercial
 *   banks at the time); VA at least every 6 months and PT at least every 12 months for critical/DMZ customer-facing
 *   systems by trained independent experts; incident reporting to RBI and CERT-In.
 *   https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562
 * - RBI (Commercial Banks – Cybersecurity, Technology: Risk, Resilience and Assurance Framework) Directions, 2026,
 *   RBI/DoS/2026-27/410, 31 July 2026, effective immediately; excludes SFBs, Payments Banks, LABs; retains VA 6-monthly
 *   and PT annually (summary verified from RBI notification page).
 *   https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13643&Mode=0
 */
