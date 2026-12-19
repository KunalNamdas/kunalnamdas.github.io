import type { ComplianceContent } from '../landing-types'
import { industries, posts } from '../link-index'
import { svc } from './_links'

export const gdpr: ComplianceContent = {
  path: '/compliance/gdpr',
  keyword: 'GDPR compliance consultant',
  shortName: 'GDPR',
  category: 'Privacy law',
  serviceType: 'GDPR security readiness (Article 32)',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'GDPR', path: '/compliance/gdpr' },
  ],
  meta: {
    title: 'GDPR Compliance Consultant | Article 32 Security | Zenforce',
    description: 'GDPR compliance consultant for Indian companies serving the EU: Article 32 security testing, breach readiness for the 72-hour rule, and processor obligations.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'GDPR · Regulation (EU) 2016/679',
    title: 'A GDPR compliance consultant for the security half of the law',
    highlight: 'the security half of the law',
    intro:
      'Most GDPR advice stops at consent banners and privacy notices. As a GDPR compliance consultant with a testing team, we focus on the part regulators fine for after a breach: Article 32 security of processing, the 72-hour breach notification duty, and the technical obligations processors take on when they serve EU customers from India.',
    facts: [
      { label: 'Key articles', value: '32, 33, 34' },
      { label: 'Breach notice', value: '72 hours (Art. 33)' },
      { label: 'Applies from India?', value: 'Often, via Art. 3(2)' },
      { label: 'Pentest', value: 'Included' },
    ],
  },
  heroControls: ['Art. 32 security measures', 'Art. 32(1)(d) regular testing', 'Art. 28 processor terms', 'Art. 33 breach process', 'Records of processing'],
  issuer: 'EU data protection supervisory authorities',
  overview: {
    title: 'Why GDPR reaches Indian companies, and what security it demands',
    body: [
      'The General Data Protection Regulation applies to organisations established in the EU and, under Article 3(2), to organisations outside the EU that offer goods or services to people in the EU or monitor their behaviour. Indian SaaS companies, IT service providers and BPOs processing EU customers’ data as processors are bound by contract terms under Article 28, and often directly as well.',
      'Article 32 requires controllers and processors to implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk. It names examples: pseudonymisation and encryption, the ability to ensure ongoing confidentiality, integrity, availability and resilience, the ability to restore access after an incident, and a process for regularly testing, assessing and evaluating the effectiveness of those measures. That last point is where penetration testing becomes direct evidence.',
      'When a personal data breach happens, Article 33 requires the controller to notify the supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware of it, unless the breach is unlikely to result in a risk to individuals. Processors must notify the controller without undue delay. Article 34 adds notice to individuals when the risk is high.',
      'Fines under Article 83 are tiered. Infringements of controller and processor obligations, including Article 32 security, can reach EUR 10 million or 2% of worldwide annual turnover, whichever is higher. Infringements of core principles and data subject rights can reach EUR 20 million or 4%. In practice, enforcement after breaches almost always examines whether security was appropriate and tested.',
    ],
    glance: [
      { label: 'Territorial reach', value: 'Art. 3(2): non-EU firms targeting/monitoring EU' },
      { label: 'Security duty', value: 'Art. 32, incl. regular testing' },
      { label: 'Breach notice', value: 'Art. 33: within 72h where feasible' },
      { label: 'Security fines tier', value: 'Up to EUR 10m or 2% (Art. 83(4))' },
      { label: 'Our role', value: 'Security testing, breach readiness, processor evidence' },
    ],
  },
  whoNeeds: {
    title: 'Who in India needs GDPR security readiness',
    intro: 'If EU personal data flows to you, your customers will ask how you protect it.',
    items: [
      { title: 'SaaS with EU customers', body: 'Products sold to EU businesses or consumers, often acting as both controller and processor.' },
      { title: 'IT services and GCC suppliers', body: 'Teams building or operating systems that contain EU personal data.' },
      { title: 'BPO and customer support', body: 'Contact centres and back-office teams handling EU customer records.' },
      { title: 'Travel, hospitality and e-commerce', body: 'Businesses selling directly to EU residents online.' },
      { title: 'Health and HR platforms', body: 'Processing special-category data that raises the security bar further.' },
      { title: 'AI and data companies', body: 'Training or running models on data that includes EU individuals.' },
    ],
  },
  auditor: {
    title: 'What EU customers and regulators look for',
    intro: 'Processor due diligence questionnaires mirror what supervisory authorities examine after a breach.',
    items: [
      { title: 'Risk-appropriate measures', body: 'Security controls justified by the sensitivity and volume of the data processed.' },
      { title: 'Regular testing', body: 'Evidence of periodic penetration testing and vulnerability management, not one-off checks.' },
      { title: 'Encryption and pseudonymisation', body: 'Where appropriate, in transit, at rest and in backups.' },
      { title: 'Breach detection and response', body: 'Logging, alerting and a process that can meet the 72-hour window.' },
      { title: 'Processor contracts', body: 'Article 28 terms, sub-processor lists and audit rights honoured.' },
      { title: 'Transfer safeguards', body: 'A lawful transfer mechanism and supplementary measures for data processed in India.' },
    ],
  },
  readiness: {
    title: 'A 60-day GDPR security readiness plan',
    intro: 'Focused on Article 32 and breach readiness. Legal work on lawful bases and transfers runs alongside with your counsel.',
    unit: 'Day',
    total: 60,
    phases: [
      { start: 0, end: 10, title: 'Data mapping', body: 'Where EU personal data is processed, by whom and in which systems.' },
      { start: 8, end: 25, title: 'Risk & control review', body: 'Article 32 measures assessed against data sensitivity.' },
      { start: 20, end: 40, title: 'Penetration testing', body: 'Testing of systems processing EU personal data.' },
      { start: 35, end: 50, title: 'Remediation & retest', body: 'Fixes verified; evidence prepared for customers.' },
      { start: 45, end: 60, title: 'Breach readiness', body: '72-hour notification playbook and tabletop exercise.' },
    ],
  },
  vaptMap: {
    title: 'How testing maps to GDPR security obligations',
    intro: 'GDPR is technology-neutral, so testing evidence must be framed around risk and effectiveness.',
    refLabel: 'Article',
    rows: [
      { ref: 'Art. 32(1)(d)', requirement: 'A process for regularly testing, assessing and evaluating the effectiveness of technical and organisational measures.', evidence: 'Scheduled penetration testing and vulnerability assessment with documented results and retests.' },
      { ref: 'Art. 32(1)(b)', requirement: 'Ability to ensure ongoing confidentiality, integrity, availability and resilience.', evidence: 'Authorisation, data-exposure and resilience testing of processing systems.' },
      { ref: 'Art. 32(1)(a)', requirement: 'Pseudonymisation and encryption of personal data where appropriate.', evidence: 'Verification of encryption in transit and at rest, and of exposure through APIs and exports.' },
      { ref: 'Art. 25', requirement: 'Data protection by design and by default.', evidence: 'Pre-release testing and secure code review of features that process personal data.' },
      { ref: 'Art. 28(3)(c), (h)', requirement: 'Processors take Article 32 measures and make information available to demonstrate compliance.', evidence: 'Shareable test summaries and retest letters for controller due diligence.' },
      { ref: 'Art. 33', requirement: 'Breach notification within 72 hours where feasible.', evidence: 'Detection checks during testing, plus a tested breach response playbook.' },
    ],
    note: 'Article references are to Regulation (EU) 2016/679. Legal analysis of lawful bases and international transfers should be confirmed with qualified counsel.',
  },
  deliverables: {
    title: 'What you get from a GDPR compliance consultant',
    intro: 'Evidence for EU customers’ processor reviews and for your own accountability.',
    items: [
      { title: 'Personal data map', body: 'Systems and flows handling EU personal data.' },
      { title: 'Article 32 assessment', body: 'Measures reviewed against risk, with gaps prioritised.' },
      { title: 'Penetration test report', body: 'Findings, fixes and retest for systems in scope.' },
      { title: 'Breach response playbook', body: 'Roles, decision tree and templates for the 72-hour window.' },
      { title: 'Processor evidence pack', body: 'Summary material for customer due diligence.' },
      { title: 'Tabletop report', body: 'Lessons from a simulated breach exercise.' },
    ],
  },
  failures: {
    title: 'Common GDPR security mistakes',
    intro: 'These turn an incident into an enforcement action.',
    items: [
      { title: 'Testing once, years ago', body: 'Article 32 asks for regular testing; a single old report does not show a process.' },
      { title: 'Personal data in non-production', body: 'Real EU customer data copied into test environments without equivalent controls.' },
      { title: 'No breach clock discipline', body: 'Nobody knows who decides whether a breach is notifiable, so 72 hours pass.' },
      { title: 'Over-broad internal access', body: 'Support and engineering staff able to browse all customer records.' },
      { title: 'Sub-processors not tracked', body: 'New tools adopted without updating customers or checking their security.' },
      { title: 'Assuming GDPR stops at the EU border', body: 'Indian processors without security evidence lose EU deals or breach contracts.' },
    ],
  },
  honesty:
    'GDPR has no official certification that guarantees compliance, and Zenforce does not sell one. We provide security testing, Article 32 assessments and breach readiness. Questions of lawful basis, transfers and whether GDPR applies to you directly should be confirmed with qualified data protection counsel.',
  faqs: [
    { question: 'Does GDPR apply to an Indian company?', answer: 'It can. Article 3(2) applies GDPR to organisations outside the EU that offer goods or services to people in the EU or monitor their behaviour. Indian processors are also bound by Article 28 terms in their contracts with EU controllers.' },
    { question: 'Does GDPR require penetration testing?', answer: 'Article 32(1)(d) requires a process for regularly testing, assessing and evaluating the effectiveness of security measures. GDPR does not name penetration testing, but it is the most common way to meet this requirement for technical controls.' },
    { question: 'How fast must a GDPR breach be reported?', answer: 'The controller must notify the supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware of a breach, unless it is unlikely to result in a risk to individuals. Processors must notify the controller without undue delay.' },
    { question: 'What are the GDPR fines for poor security?', answer: 'Breaches of Article 32 fall under Article 83(4): up to EUR 10 million or 2% of worldwide annual turnover, whichever is higher. The higher EUR 20 million or 4% tier applies to infringements such as core principles and data subject rights.' },
    { question: 'How is GDPR different from India’s DPDP Act?', answer: 'Both require reasonable security safeguards and breach notification, but they differ in scope, lawful bases, timelines and enforcement. Companies serving both markets can build one security programme that satisfies both.' },
    { question: 'Is UK GDPR the same?', answer: 'The UK retained GDPR as UK GDPR, amended by the Data (Use and Access) Act 2025, most of whose data protection changes took effect on 5 February 2026. Security and breach duties remain broadly similar.' },
  ],
  related: {
    services: [svc.web, svc.api, svc.cloudAssess, svc.vciso],
    compliance: ['/compliance/dpdp-act', '/compliance/iso-27001', '/compliance/soc-2', '/compliance/vendor-risk-assessment'],
    industries: [industries.saas, industries.ecommerce, industries.healthcare],
    posts: [posts.dpdpChecklist, posts.socVsIso, posts.iso27001India],
  },
  references: [
    { name: 'EUR-Lex — Regulation (EU) 2016/679 (GDPR)', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679' },
    { name: 'EDPB — Guidelines 9/2022 on breach notification', href: 'https://www.edpb.europa.eu/system/files/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf' },
    { name: 'EDPB — Guidelines 04/2022 on calculation of fines', href: 'https://edpb.europa.eu/system/files/2023-06/edpb_guidelines_042022_calculationofadministrativefines_en.pdf' },
    { name: 'ICO — Statement on DUAA commencement', href: 'https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/02/statement-on-the-commencement-of-the-data-use-and-access-act-duaa' },
  ],
  cta: {
    title: 'Prove your security to EU customers before a',
    highlight: 'breach',
    suffix: ' does.',
    description: 'Tell us which EU data you process and for whom. You get a testing plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - GDPR text (EUR-Lex CELEX 32016R0679): Art. 3(2), 25, 28, 32(1)(a)-(d), 33, 34, 83.
 *   https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32016R0679
 * - EDPB Guidelines 9/2022: 72-hour notification "without undue delay and, where feasible".
 * - EDPB Guidelines 04/2022: Art. 32 infringements fall under Art. 83(4) (EUR 10m / 2%); Art. 83(5) EUR 20m / 4%.
 * - ICO statement (Feb 2026): most DUAA data protection provisions commenced 5 February 2026.
 *   https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/02/statement-on-the-commencement-of-the-data-use-and-access-act-duaa
 */
