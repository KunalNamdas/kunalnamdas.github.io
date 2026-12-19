import type { ComplianceContent } from '../landing-types'
import { cases, industries, posts } from '../link-index'
import { svc } from './_links'

export const gapAssessment: ComplianceContent = {
  path: '/compliance/gap-assessment',
  keyword: 'cybersecurity gap assessment',
  shortName: 'Gap assessment',
  category: 'Advisory service',
  serviceType: 'Cybersecurity and compliance gap assessment',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'Gap assessment', path: '/compliance/gap-assessment' },
  ],
  meta: {
    title: 'Cybersecurity Gap Assessment | Multi-Framework | Zenforce',
    description: 'Cybersecurity gap assessment against ISO 27001, SOC 2, DPDP, CERT-In, SEBI or RBI: evidence review, technical validation and a costed, prioritised roadmap.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'Gap assessment · One review, every framework',
    title: 'A cybersecurity gap assessment that tells you what to fix first',
    highlight: 'what to fix first',
    intro:
      'Before you commit budget to a certification or a regulator’s deadline, you need to know where you actually stand. Our cybersecurity gap assessment reviews your controls against the frameworks that apply to you, validates the technical ones with light testing, and gives you a prioritised, costed roadmap. One review can cover several frameworks at once, because most of them ask for the same underlying controls.',
    facts: [
      { label: 'Duration', value: '2–4 weeks' },
      { label: 'Frameworks', value: 'One or many' },
      { label: 'Technical validation', value: 'Included' },
      { label: 'Output', value: 'Costed roadmap' },
    ],
  },
  heroControls: ['Applicable framework map', 'Control evidence review', 'Technical spot-checks', 'Risk-ranked gaps', 'Costed roadmap'],
  issuer: 'Zenforce (advisory; not a certification)',
  overview: {
    title: 'What a good cybersecurity gap assessment includes',
    body: [
      'A gap assessment compares what you do today with what a framework, regulation or customer requires, and explains the difference in terms leadership can act on. Done badly, it is a spreadsheet of hundreds of "partially compliant" rows. Done well, it is a short list of decisions: what to fix, in what order, at what cost, and what you can safely defer.',
      'We start by confirming which obligations actually apply. Many Indian companies face a mix: CERT-In Directions for everyone, DPDP for personal data, a sector regulator such as SEBI, RBI or IRDAI, and customer demands for ISO 27001 or SOC 2. Mapping these together avoids duplicated work, because one access-review process or one VAPT cycle can satisfy several requirements.',
      'Then we review evidence rather than taking answers at face value. Policies are read, configurations are sampled, and technical controls are spot-checked with lightweight testing: an external attack-surface scan, a cloud configuration review, a sample of access rights. That is what separates our assessment from a questionnaire, and it is often where the biggest surprises appear.',
      'Finally, gaps are ranked by risk and effort and turned into a roadmap with owners, rough costs and timelines. If you then want help closing the gaps, readiness and testing can follow, but the assessment stands on its own as an independent view.',
    ],
    glance: [
      { label: 'Frameworks', value: 'ISO 27001, SOC 2, DPDP, CERT-In, SEBI, RBI, IRDAI, PCI DSS, NIST CSF' },
      { label: 'Method', value: 'Interviews, evidence review, technical spot-checks' },
      { label: 'Duration', value: 'Typically 2–4 weeks' },
      { label: 'Output', value: 'Risk-ranked gaps and costed roadmap' },
      { label: 'Independence', value: 'No obligation to buy remediation' },
    ],
  },
  whoNeeds: {
    title: 'When a gap assessment makes sense',
    intro: 'Most useful at a decision point.',
    items: [
      { title: 'Before a certification', body: 'Sizing the effort for ISO 27001, SOC 2 or ISO 42001.' },
      { title: 'Facing a new regulation', body: 'DPDP Rules, CSCRF, IRDAI 2026 or RBI’s new directions.' },
      { title: 'After a customer questionnaire', body: 'A big deal blocked by security requirements.' },
      { title: 'New security leadership', body: 'A CISO or vCISO establishing a baseline.' },
      { title: 'Before fundraising or M&A', body: 'Investors asking about security posture.' },
      { title: 'After an incident', body: 'Understanding what failed and what else might.' },
    ],
  },
  auditor: {
    title: 'What we examine',
    intro: 'Organisational, technical and third-party controls.',
    items: [
      { title: 'Governance', body: 'Policies, roles, risk management and oversight.' },
      { title: 'Identity and access', body: 'Joiners, movers, leavers, MFA and privileged access.' },
      { title: 'Infrastructure and cloud', body: 'Configuration, hardening, logging and backup.' },
      { title: 'Application security', body: 'SDLC, code review, testing and change control.' },
      { title: 'Detection and response', body: 'Monitoring, incident process and reporting obligations.' },
      { title: 'Third parties', body: 'Vendor due diligence and contracts.' },
    ],
  },
  readiness: {
    title: 'A 4-week gap assessment',
    intro: 'Shorter for a single framework and a small scope.',
    unit: 'Day',
    total: 28,
    phases: [
      { start: 0, end: 4, title: 'Scope & obligations', body: 'Applicable frameworks mapped together.' },
      { start: 3, end: 14, title: 'Interviews & evidence', body: 'Control owners interviewed; evidence sampled.' },
      { start: 8, end: 18, title: 'Technical spot-checks', body: 'Attack surface, cloud and access sampling.' },
      { start: 16, end: 24, title: 'Analysis', body: 'Gaps ranked by risk and effort.' },
      { start: 23, end: 28, title: 'Roadmap & readout', body: 'Costed plan presented to leadership.' },
    ],
  },
  vaptMap: {
    title: 'Technical checks inside the assessment',
    intro: 'Light testing validates claims before you build a roadmap on them.',
    refLabel: 'Check',
    rows: [
      { ref: 'External attack surface', requirement: 'Exposed services, forgotten hosts and weak TLS.', evidence: 'Discovery and validation scan of internet-facing assets.' },
      { ref: 'Cloud configuration', requirement: 'Identity, storage, network and logging settings.', evidence: 'Read-only review against CIS benchmarks.' },
      { ref: 'Access sampling', requirement: 'Leavers, privileged accounts and MFA coverage.', evidence: 'Sample of accounts compared with HR records.' },
      { ref: 'Logging & retention', requirement: 'Coverage and retention against CERT-In and framework needs.', evidence: 'Log-source inventory and retention check.' },
      { ref: 'Vulnerability management', requirement: 'Scanning, patching and closure timelines.', evidence: 'Review of recent scan and patch records.' },
    ],
    note: 'Spot-checks are not a full penetration test. Where the roadmap calls for one, we scope it separately.',
  },
  deliverables: {
    title: 'What you get',
    intro: 'A decision document, not a spreadsheet dump.',
    items: [
      { title: 'Obligations map', body: 'Frameworks that apply and how they overlap.' },
      { title: 'Gap register', body: 'Risk-ranked gaps with evidence.' },
      { title: 'Spot-check findings', body: 'Technical issues found during validation.' },
      { title: 'Costed roadmap', body: 'Actions, owners, effort and sequence.' },
      { title: 'Executive readout', body: 'For leadership and board.' },
      { title: 'Quick wins list', body: 'Fixes you can make this month.' },
    ],
  },
  failures: {
    title: 'Why gap assessments disappoint',
    intro: 'And how we avoid it.',
    items: [
      { title: 'Questionnaire only', body: 'Answers accepted without evidence.' },
      { title: 'One framework at a time', body: 'Paying for overlapping reviews.' },
      { title: 'No prioritisation', body: 'Hundreds of equal-weight gaps.' },
      { title: 'No costs', body: 'Leadership cannot fund an unpriced roadmap.' },
      { title: 'Sales-led', body: 'Assessments designed to sell remediation.' },
      { title: 'Shelfware', body: 'Reports nobody owns after the readout.' },
    ],
  },
  honesty:
    'A gap assessment is an advisory view, not a certification or audit opinion. Certificates come from accredited bodies, SOC reports from licensed CPA firms, and regulatory compliance is determined by regulators.',
  faqs: [
    { question: 'What is a cybersecurity gap assessment?', answer: 'A review comparing your current controls with the requirements of one or more frameworks or regulations, producing a prioritised list of gaps and a roadmap to close them.' },
    { question: 'How long does a gap assessment take?', answer: 'Typically two to four weeks, depending on scope and the number of frameworks.' },
    { question: 'Can one assessment cover several frameworks?', answer: 'Yes. Most frameworks share core controls, so we map them together and show which gaps affect which obligations.' },
    { question: 'Does it include penetration testing?', answer: 'It includes light technical spot-checks. A full penetration test is scoped separately if the roadmap needs one.' },
    { question: 'Do we have to buy remediation from you?', answer: 'No. The assessment stands alone and many clients implement the roadmap themselves.' },
  ],
  related: {
    services: [svc.vciso, svc.vapt, svc.cloudAssess, svc.external],
    compliance: ['/compliance/iso-27001', '/compliance/soc-2', '/compliance/dpdp-act', '/compliance/cert-in'],
    industries: [industries.saas, industries.fintech, industries.manufacturing],
    posts: [posts.iso27001India, posts.socVsIso, posts.dpdpChecklist],
  },
  caseStudy: cases.soc2,
  references: [
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
    { name: 'NIST — CSF 2.0 (CSWP 29)', href: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf' },
    { name: 'CIS — Benchmarks', href: 'https://www.cisecurity.org/cis-benchmarks' },
  ],
  cta: {
    title: 'Know exactly where you',
    highlight: 'stand',
    suffix: '.',
    description: 'Tell us which frameworks or deadlines you face. You get a scoped gap assessment proposal and fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - This page references frameworks verified in their own data files (iso-27001.ts, soc-2.ts, dpdp-act.ts,
 *   cert-in.ts, sebi-cscrf.ts, rbi.ts, irdai.ts, pci-dss.ts, nist-csf.ts); see those files for primary sources.
 * - CERT-In Directions (180-day log retention): https://www.cert-in.org.in/Directions70B.jsp
 * - CIS Benchmarks: https://www.cisecurity.org/cis-benchmarks
 */
