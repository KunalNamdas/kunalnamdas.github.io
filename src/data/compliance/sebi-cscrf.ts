import type { ComplianceContent } from '../landing-types'
import { industries, posts } from '../link-index'
import { svc } from './_links'

export const sebiCscrf: ComplianceContent = {
  path: '/compliance/sebi-cscrf',
  keyword: 'SEBI CSCRF compliance',
  shortName: 'SEBI CSCRF',
  category: 'Indian regulation',
  serviceType: 'SEBI Cybersecurity and Cyber Resilience Framework readiness',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'SEBI CSCRF', path: '/compliance/sebi-cscrf' },
  ],
  meta: {
    title: 'SEBI CSCRF Compliance | VAPT & Cyber Audit | Zenforce',
    description: 'SEBI CSCRF compliance for brokers, AMCs, DPs and other regulated entities: VAPT cadence, 3-month closure, cyber audit readiness and reporting evidence.',
  },
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'SEBI · Cybersecurity and Cyber Resilience Framework',
    title: 'SEBI CSCRF compliance with VAPT that fits the cadence',
    highlight: 'fits the cadence',
    intro:
      'SEBI’s Cybersecurity and Cyber Resilience Framework, issued in August 2024, replaced a patchwork of older circulars with one graded framework for regulated entities. SEBI CSCRF compliance hinges on doing VAPT at the right frequency, closing findings within three months, passing cyber audits and reporting correctly. We help stockbrokers, AMCs, depository participants and other entities prepare, test and evidence each step.',
    facts: [
      { label: 'Circular dated', value: '20 Aug 2024' },
      { label: 'Fix findings within', value: '3 months' },
      { label: 'VAPT frequency', value: 'Annual / half-yearly' },
      { label: 'Approach', value: 'Graded by entity category' },
    ],
  },
  heroControls: ['Entity categorisation', 'VAPT at required frequency', 'Findings closed in 3 months', 'Cyber audit', 'MD/CEO declaration'],
  issuer: 'SEBI, with exchanges and depositories for brokers and DPs',
  overview: {
    title: 'How SEBI CSCRF compliance works',
    body: [
      'The Securities and Exchange Board of India issued the Cybersecurity and Cyber Resilience Framework through circular SEBI/HO/ITD-1/ITD_CSC_EXT/P/CIR/2024/113 on 20 August 2024. It covers SEBI regulated entities including stock exchanges, depositories, clearing corporations, mutual funds and AMCs, stockbrokers, depository participants, portfolio managers, KYC registration agencies, registrars and transfer agents and others. It uses a graded approach: obligations scale with the entity’s category, from Market Infrastructure Institutions down to small-size regulated entities.',
      'The framework is organised around cyber resilience goals: anticipate, withstand, contain, recover and evolve. It expects governance with board-approved policy, an IT committee, a designated CISO for larger entities, asset inventories, risk assessment, security operations, incident response and business continuity, plus specific requirements for cloud and outsourcing.',
      'Vulnerability assessment and penetration testing are central. Entities whose systems are identified as protected systems by NCIIPC must perform VAPT twice a year; other entities at least once a year; and qualified stockbrokers on a half-yearly basis. VAPT is also expected after major releases or infrastructure changes. Vulnerabilities found must be closed, and revalidated, within three months of the final report. Reports go to SEBI, or for brokers and depository participants to the exchange or depository, with a declaration from the MD or CEO.',
      'Audits must be carried out by CERT-In empanelled IS auditing organisations. SEBI followed the circular with FAQs in 2025 and has since folded CSCRF into its master circulars, so you should always check the latest consolidated version on sebi.gov.in for your entity type.',
    ],
    glance: [
      { label: 'Circular', value: 'SEBI/HO/ITD-1/ITD_CSC_EXT/P/CIR/2024/113' },
      { label: 'Approach', value: 'Graded by category of regulated entity' },
      { label: 'VAPT', value: 'Annual; half-yearly for protected systems and QSBs' },
      { label: 'Closure', value: 'Within 3 months of the final VAPT report' },
      { label: 'Auditors', value: 'CERT-In empanelled IS auditing organisations' },
    ],
  },
  whoNeeds: {
    title: 'Who CSCRF applies to',
    intro: 'Almost every SEBI-regulated intermediary, with requirements graded by size and criticality.',
    items: [
      { title: 'Stockbrokers', body: 'Including qualified stockbrokers with stricter cadence and online trading platforms.' },
      { title: 'Depository participants', body: 'Reporting through depositories with MD/CEO declarations.' },
      { title: 'Mutual funds and AMCs', body: 'Investor-facing platforms, fund accounting and distributor integrations.' },
      { title: 'Portfolio managers and AIFs', body: 'Smaller entities with lighter, but real, obligations.' },
      { title: 'RTAs and KRAs', body: 'Holding large volumes of investor personal and financial data.' },
      { title: 'Market infrastructure', body: 'Exchanges, depositories and clearing corporations with the strictest requirements.' },
    ],
  },
  auditor: {
    title: 'What exchanges, depositories and SEBI check',
    intro: 'Expect evidence requests aligned to your category and reporting route.',
    items: [
      { title: 'Correct categorisation', body: 'Your entity category and the obligations that follow from it.' },
      { title: 'VAPT scope and frequency', body: 'All critical systems tested on schedule, including after major changes.' },
      { title: 'Timely closure', body: 'Findings fixed and revalidated within three months, with evidence.' },
      { title: 'Empanelled auditors', body: 'Audits by CERT-In empanelled organisations.' },
      { title: 'Governance', body: 'Board-approved policy, IT committee oversight and CISO accountability.' },
      { title: 'Incident readiness', body: 'Reporting to SEBI and CERT-In, plus tested recovery.' },
    ],
  },
  readiness: {
    title: 'A 12-week CSCRF VAPT cycle',
    intro: 'One cycle from scoping to closure evidence. Repeat at your required frequency.',
    unit: 'Week',
    total: 12,
    phases: [
      { start: 0, end: 2, title: 'Category & scope', body: 'Confirm category, critical systems and reporting route.' },
      { start: 1, end: 5, title: 'VAPT', body: 'Trading apps, APIs, back office, network and cloud tested.' },
      { start: 4, end: 6, title: 'Report & declaration pack', body: 'Final report and draft submission materials.' },
      { start: 5, end: 10, title: 'Remediation', body: 'Fixes prioritised to land well inside the 3-month window.' },
      { start: 9, end: 12, title: 'Revalidation', body: 'Retest and closure evidence for submission.' },
    ],
  },
  vaptMap: {
    title: 'CSCRF VAPT requirements and how we meet them',
    intro: 'Each requirement maps to a specific testing activity and piece of evidence.',
    refLabel: 'CSCRF requirement',
    rows: [
      { ref: 'VAPT frequency', requirement: 'Twice a year for NCIIPC protected systems; at least annually for others; half-yearly for QSBs.', evidence: 'Engagement calendar matched to your category, with reminders.' },
      { ref: 'Scope', requirement: 'VAPT of critical systems and infrastructure, including after major releases.', evidence: 'Scope covering apps, APIs, network and cloud, plus change-triggered tests.' },
      { ref: 'Closure', requirement: 'Close and revalidate findings within 3 months of the final report.', evidence: 'Remediation tracker and revalidation report dated inside the window.' },
      { ref: 'Reporting', requirement: 'Submit reports with MD/CEO declaration to SEBI or the exchange/depository.', evidence: 'Report formats and summaries ready for your submission route.' },
      { ref: 'Auditor eligibility', requirement: 'Audits by CERT-In empanelled IS auditing organisations.', evidence: 'Coordination with your empanelled auditor, or testing that feeds their audit.' },
    ],
    note: 'Based on SEBI circular SEBI/HO/ITD-1/ITD_CSC_EXT/P/CIR/2024/113 (20 Aug 2024) and SEBI FAQs (June 2025). Requirements vary by entity category; confirm against the latest master circular.',
  },
  deliverables: {
    title: 'What you get',
    intro: 'Evidence in the shape your reporting route expects.',
    items: [
      { title: 'Category & applicability note', body: 'Your category and the obligations that apply.' },
      { title: 'VAPT report', body: 'Executive summary and technical findings.' },
      { title: 'Remediation tracker', body: 'Owners and dates inside the 3-month window.' },
      { title: 'Revalidation report', body: 'Closure evidence for submission.' },
      { title: 'Submission pack', body: 'Summaries for SEBI or exchange/depository reporting.' },
      { title: 'Annual calendar', body: 'VAPT and audit dates for the year.' },
    ],
  },
  failures: {
    title: 'Where CSCRF compliance slips',
    intro: 'Common observations in exchange and depository reviews.',
    items: [
      { title: 'Wrong category', body: 'Under-estimating category and missing stricter obligations.' },
      { title: 'Late closure', body: 'Fixes landing after the three-month window.' },
      { title: 'Narrow scope', body: 'Testing only the website while trading APIs and back office go untested.' },
      { title: 'No change-triggered tests', body: 'Major releases going live without VAPT.' },
      { title: 'Vendor platforms ignored', body: 'Outsourced trading or back-office platforms not covered.' },
      { title: 'Non-empanelled auditor', body: 'Reports rejected because the auditor was not CERT-In empanelled.' },
    ],
  },
  honesty:
    'Zenforce does not claim CERT-In empanelment unless it is listed on our credentials page. Where CSCRF requires a CERT-In empanelled auditor, we coordinate with yours or prepare you for their audit. We provide VAPT, readiness and remediation support. SEBI, exchanges and depositories decide compliance.',
  faqs: [
    { question: 'What is SEBI CSCRF?', answer: 'The Cybersecurity and Cyber Resilience Framework issued by SEBI on 20 August 2024. It sets graded cybersecurity requirements for SEBI regulated entities and replaced earlier cybersecurity circulars.' },
    { question: 'How often is VAPT required under CSCRF?', answer: 'Twice a year for entities whose systems NCIIPC has identified as protected systems, at least once a year for others, and half-yearly for qualified stockbrokers. VAPT is also expected after major releases.' },
    { question: 'How quickly must VAPT findings be fixed?', answer: 'Vulnerabilities must be closed and revalidated within three months of the final VAPT report.' },
    { question: 'Who receives the VAPT report?', answer: 'SEBI, or for stockbrokers and depository participants, the exchange or depository, along with a declaration from the MD or CEO.' },
    { question: 'Must the auditor be CERT-In empanelled?', answer: 'Yes, CSCRF requires audits by CERT-In empanelled IS auditing organisations. Check the latest master circular for your entity type.' },
    { question: 'Does CSCRF apply to small brokers?', answer: 'Yes, but with a graded approach. Small-size and self-certification categories have lighter obligations than qualified or larger entities.' },
  ],
  related: {
    services: [svc.vapt, svc.web, svc.api, svc.mobile],
    compliance: ['/compliance/cert-in', '/compliance/rbi', '/compliance/iso-27001', '/compliance/dpdp-act'],
    industries: [industries.brokers, industries.fintech, industries.banking],
    posts: [posts.whatIsVapt, posts.vaptCost, posts.apiChecklist],
  },
  references: [
    { name: 'SEBI — CSCRF circular, 20 Aug 2024', href: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724326790365.pdf' },
    { name: 'SEBI — FAQs on CSCRF (June 2025)', href: 'https://www.sebi.gov.in/sebi_data/faqfiles/jun-2025/1749647139924.pdf' },
    { name: 'SEBI — Master circulars', href: 'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=1&ssid=6&smid=0' },
  ],
  cta: {
    title: 'Stay inside every CSCRF',
    highlight: 'deadline',
    suffix: '.',
    description: 'Tell us your entity category and platforms. You get a VAPT calendar and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - SEBI circular SEBI/HO/ITD-1/ITD_CSC_EXT/P/CIR/2024/113 dated 20 Aug 2024 (CSCRF): graded approach; VAPT twice
 *   a year for NCIIPC protected systems, at least annually for others; closure within 3 months; reports with MD/CEO
 *   declaration to SEBI or to exchanges/depositories for brokers/DPs; CERT-In empanelled auditors.
 *   https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724326790365.pdf
 * - SEBI FAQs on CSCRF (June 2025): QSB half-yearly VAPT; VAPT after major releases.
 *   https://www.sebi.gov.in/sebi_data/faqfiles/jun-2025/1749647139924.pdf
 * - CSCRF later consolidated into SEBI master circulars (2026) — stated generically; check sebi.gov.in.
 * - Resilience goals (anticipate, withstand, contain, recover, evolve) from the CSCRF circular.
 */
