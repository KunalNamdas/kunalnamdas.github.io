import type { ComplianceContent } from '../landing-types'
import { industries, posts } from '../link-index'
import { svc } from './_links'

export const nistCsf: ComplianceContent = {
  path: '/compliance/nist-csf',
  keyword: 'NIST CSF 2.0 assessment',
  shortName: 'NIST CSF 2.0',
  category: 'International standard',
  serviceType: 'NIST Cybersecurity Framework 2.0 assessment',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'NIST CSF 2.0', path: '/compliance/nist-csf' },
  ],
  meta: {
    title: 'NIST CSF 2.0 Assessment | Target Profiles | Zenforce',
    description: 'NIST CSF 2.0 assessment across Govern, Identify, Protect, Detect, Respond and Recover: current and target profiles, tested evidence and a prioritised roadmap.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'NIST Cybersecurity Framework 2.0',
    title: 'A NIST CSF 2.0 assessment that tests, not just scores',
    highlight: 'tests, not just scores',
    intro:
      'NIST CSF 2.0 gives boards and security teams a common language for cyber risk across six functions. A useful NIST CSF 2.0 assessment does more than assign maturity scores: it builds a current profile from evidence, agrees a target profile with leadership, and uses testing to check that Protect, Detect and Respond outcomes hold under attack.',
    facts: [
      { label: 'Released', value: '26 Feb 2024' },
      { label: 'Functions', value: '6 incl. Govern' },
      { label: 'Applies to', value: 'Any organisation' },
      { label: 'Certification', value: 'None; voluntary' },
    ],
  },
  heroControls: ['Govern', 'Identify', 'Protect', 'Detect', 'Respond & Recover'],
  issuer: 'NIST (voluntary framework, no certification)',
  overview: {
    title: 'What changed in NIST CSF 2.0',
    body: [
      'The US National Institute of Standards and Technology released version 2.0 of the Cybersecurity Framework on 26 February 2024, the first major update since 2014. The name and scope changed: it is no longer aimed only at critical infrastructure but at all organisations, of any size and sector, anywhere in the world.',
      'The biggest structural change is a new sixth function, Govern, alongside Identify, Protect, Detect, Respond and Recover. Govern covers organisational context, risk management strategy, roles and responsibilities, policy, oversight and cybersecurity supply chain risk management. It puts cybersecurity firmly in front of leadership as an enterprise risk, not just an IT topic.',
      'CSF 2.0 is outcome-based. It describes what good looks like, through categories and subcategories, but not how to achieve it. Organisations use profiles: a current profile describing outcomes they achieve today, and a target profile describing where they want to be. The gap between them becomes a roadmap. Informative references link CSF outcomes to standards such as ISO 27001 and NIST SP 800-53.',
      'There is no CSF certification. Its value is as a shared way to communicate risk to boards, regulators and customers, especially US customers who ask vendors to describe their programme against CSF. Testing makes that description credible.',
    ],
    glance: [
      { label: 'Publication', value: 'NIST CSWP 29' },
      { label: 'New function', value: 'Govern' },
      { label: 'Approach', value: 'Outcomes, profiles and tiers' },
      { label: 'Certification', value: 'None' },
      { label: 'Our role', value: 'Profiles, testing and roadmap' },
    ],
  },
  whoNeeds: {
    title: 'Who benefits from a CSF 2.0 assessment',
    intro: 'Useful for any organisation that needs to explain its security programme clearly.',
    items: [
      { title: 'Vendors to US enterprises', body: 'Answering security reviews framed around CSF.' },
      { title: 'Boards and leadership', body: 'Needing a plain view of cyber risk and priorities.' },
      { title: 'Global capability centres', body: 'Aligning India teams with US parent frameworks.' },
      { title: 'Manufacturing and OT', body: 'Covering IT and OT with one outcome model.' },
      { title: 'Growing security teams', body: 'Prioritising investments with a target profile.' },
      { title: 'Multi-framework organisations', body: 'Using CSF as an umbrella over ISO, SOC 2 and regulation.' },
    ],
  },
  auditor: {
    title: 'What reviewers expect to see',
    intro: 'Customers and boards look for credible profiles, not inflated scores.',
    items: [
      { title: 'Evidence-based current profile', body: 'Outcomes supported by artefacts and testing.' },
      { title: 'Agreed target profile', body: 'Set by leadership based on risk appetite.' },
      { title: 'Governance outcomes', body: 'Roles, policy, oversight and supply chain risk.' },
      { title: 'Detection and response that work', body: 'Proven through testing and exercises.' },
      { title: 'Prioritised roadmap', body: 'Actions sequenced by risk and effort.' },
      { title: 'Repeatable measurement', body: 'A way to track progress over time.' },
    ],
  },
  readiness: {
    title: 'An 8-week NIST CSF 2.0 assessment',
    intro: 'From interviews to board-ready roadmap.',
    unit: 'Week',
    total: 8,
    phases: [
      { start: 0, end: 2, title: 'Scope & interviews', body: 'Business context, risk appetite and stakeholders.' },
      { start: 1, end: 4, title: 'Current profile', body: 'Evidence collected across all six functions.' },
      { start: 2, end: 6, title: 'Testing', body: 'Pentest and detection checks for Protect, Detect, Respond.' },
      { start: 5, end: 7, title: 'Target profile', body: 'Agreed with leadership.' },
      { start: 6, end: 8, title: 'Roadmap & board brief', body: 'Prioritised plan and summary.' },
    ],
  },
  vaptMap: {
    title: 'Where testing evidences CSF 2.0 outcomes',
    intro: 'Testing gives the Protect, Detect and Respond functions hard evidence.',
    refLabel: 'CSF 2.0 category',
    rows: [
      { ref: 'ID.RA', requirement: 'Risk assessment: vulnerabilities in assets are identified, validated and recorded.', evidence: 'Vulnerability assessment and pentest findings feed the risk register.' },
      { ref: 'ID.IM', requirement: 'Improvement: improvements identified from tests and exercises.', evidence: 'Retest and lessons-learned reports.' },
      { ref: 'PR.AA', requirement: 'Identity management, authentication and access control.', evidence: 'Authentication and authorisation testing across apps and cloud.' },
      { ref: 'PR.PS / PR.IR', requirement: 'Platform security and technology infrastructure resilience.', evidence: 'Configuration review, network and cloud testing.' },
      { ref: 'DE.CM / DE.AE', requirement: 'Continuous monitoring and adverse event analysis.', evidence: 'Detection review: which test actions were alerted on.' },
      { ref: 'RS.MA', requirement: 'Incident management.', evidence: 'Tabletop or purple-team exercise.' },
    ],
    note: 'Category identifiers from NIST CSWP 29 (CSF 2.0).',
  },
  deliverables: {
    title: 'What you get',
    intro: 'A clear picture for leadership and a plan for the team.',
    items: [
      { title: 'Current profile', body: 'Evidence-based, across six functions.' },
      { title: 'Target profile', body: 'Agreed with leadership.' },
      { title: 'Test report', body: 'Pentest and detection findings.' },
      { title: 'Gap analysis', body: 'Current versus target, prioritised.' },
      { title: '12-month roadmap', body: 'Sequenced actions with owners.' },
      { title: 'Board brief', body: 'Two-page summary.' },
    ],
  },
  failures: {
    title: 'CSF assessment pitfalls',
    intro: 'What makes a CSF profile unconvincing.',
    items: [
      { title: 'Self-scored maturity', body: 'High scores without evidence.' },
      { title: 'Ignoring Govern', body: 'Treating 2.0 like 1.1 and skipping governance.' },
      { title: 'No target profile', body: 'Gaps without a destination.' },
      { title: 'Untested detection', body: 'Detect outcomes claimed but never exercised.' },
      { title: 'Supply chain skipped', body: 'GV.SC outcomes left blank.' },
      { title: 'One-time exercise', body: 'No re-measurement.' },
    ],
  },
  honesty:
    'NIST does not certify organisations against CSF, and neither does Zenforce. We provide CSF 2.0 assessments, testing and roadmaps.',
  faqs: [
    { question: 'What is NIST CSF 2.0?', answer: 'Version 2.0 of NIST’s Cybersecurity Framework, released on 26 February 2024. It organises cybersecurity outcomes into six functions, Govern, Identify, Protect, Detect, Respond and Recover, and applies to all organisations.' },
    { question: 'Is there a NIST CSF certification?', answer: 'No. CSF is voluntary and NIST does not certify against it. Organisations describe their programme using current and target profiles.' },
    { question: 'What is new in CSF 2.0?', answer: 'Mainly the new Govern function, a broader scope beyond critical infrastructure, and expanded guidance on supply chain risk and profiles.' },
    { question: 'Should an Indian company use NIST CSF?', answer: 'It is useful when serving US customers, or as an umbrella framework over ISO 27001 and Indian regulation.' },
    { question: 'How does CSF relate to ISO 27001?', answer: 'They complement each other. ISO 27001 is a certifiable management system; CSF is an outcome framework. NIST publishes informative references linking them.' },
  ],
  related: {
    services: [svc.pentest, svc.redteam, svc.vciso, svc.cloudAssess],
    compliance: ['/compliance/iso-27001', '/compliance/soc-2', '/compliance/gap-assessment', '/compliance/iso-42001'],
    industries: [industries.manufacturing, industries.saas, industries.government],
    posts: [posts.socVsIso, posts.internalVsExternal, posts.iso27001India],
  },
  references: [
    { name: 'NIST — CSF 2.0 release announcement', href: 'https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework' },
    { name: 'NIST — CSWP 29, The NIST Cybersecurity Framework 2.0', href: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf' },
  ],
  cta: {
    title: 'Turn CSF into a plan your board',
    highlight: 'understands',
    suffix: '.',
    description: 'Tell us your scope and who the profile is for. You get an assessment plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - NIST news (26 Feb 2024): CSF 2.0 released; applies to all organisations; new Govern function.
 *   https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework
 * - NIST CSWP 29: six functions; profiles and tiers; category IDs (ID.RA, ID.IM, PR.AA, PR.PS, PR.IR, DE.CM,
 *   DE.AE, RS.MA, GV.SC). https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
 */
