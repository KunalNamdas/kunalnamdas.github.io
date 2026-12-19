import type { ComplianceContent } from '../landing-types'
import { cases, industries, posts } from '../link-index'
import { svc } from './_links'

export const certIn: ComplianceContent = {
  path: '/compliance/cert-in',
  keyword: 'CERT-In compliance',
  shortName: 'CERT-In',
  category: 'Indian regulation',
  serviceType: 'CERT-In Directions and audit-guideline readiness',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'CERT-In', path: '/compliance/cert-in' },
  ],
  meta: {
    title: 'CERT-In Compliance | 6-Hour Reporting & Audits | Zenforce',
    description: 'CERT-In compliance support: 6-hour incident reporting, 180-day log retention, audit-policy readiness and VAPT evidence for Indian organisations. Get a quote.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'CERT-In · Section 70B Directions',
    title: 'CERT-In compliance that holds up when an incident starts the clock',
    highlight: 'starts the clock',
    intro:
      'CERT-In’s April 2022 Directions apply to service providers, intermediaries, data centres, body corporates and government organisations. CERT-In compliance means reporting specified incidents within six hours, keeping ICT logs for 180 days in India, synchronising clocks and naming a point of contact. We help you build those capabilities, test them, and prepare for audits under CERT-In’s 2025 audit policy guidelines.',
    facts: [
      { label: 'Directions dated', value: '28 April 2022' },
      { label: 'Incident report', value: 'Within 6 hours' },
      { label: 'Log retention', value: '180 days, in India' },
      { label: 'Audit guidelines', value: 'July 2025' },
    ],
  },
  heroControls: ['6-hour incident reporting', '180-day ICT log retention', 'NTP clock sync', 'Point of contact', 'Annual security audit'],
  issuer: 'CERT-In (Indian Computer Emergency Response Team)',
  overview: {
    title: 'What CERT-In compliance actually requires',
    body: [
      'The Indian Computer Emergency Response Team is the national agency for incident response under Section 70B of the Information Technology Act, 2000. On 28 April 2022 it issued Directions under Section 70B(6) relating to information security practices, procedure, prevention, response and reporting of cyber incidents. They apply broadly: service providers, intermediaries, data centres, body corporates and government organisations.',
      'The headline obligation is reporting. Specified types of cyber incidents, including targeted scanning, compromise of critical systems, unauthorised access, website defacement, malicious code attacks, identity theft, data breaches and attacks on servers, applications and cloud, must be reported to CERT-In within six hours of noticing them or being told about them. CERT-In’s FAQs make clear that this is a statutory obligation that applies regardless of contractual terms.',
      'The Directions also require entities to enable logs of all their ICT systems and maintain them securely for a rolling period of 180 days within Indian jurisdiction, to connect to NTP servers of the National Informatics Centre or NPL (or sources traceable to them) for clock synchronisation, and to designate a point of contact to interface with CERT-In. Data centres, VPS, cloud and VPN providers, and virtual asset service providers have additional record-keeping duties.',
      'Separately, CERT-In empanels information security auditing organisations and issued Comprehensive Cyber Security Audit Policy Guidelines in July 2025. They set out how organisations should plan and run audits, with comprehensive audits at least once a year by CERT-In empanelled auditors. Sector regulators such as SEBI, RBI and IRDAI frequently require that audits and VAPT be performed by CERT-In empanelled organisations, which is why the phrase "CERT-In VAPT" is so common in procurement documents.',
    ],
    glance: [
      { label: 'Legal basis', value: 'IT Act s.70B(6)' },
      { label: 'Applies to', value: 'Service providers, intermediaries, data centres, body corporates, government' },
      { label: 'Reporting', value: 'Within 6 hours' },
      { label: 'Logs', value: '180 days rolling, within India' },
      { label: 'Our role', value: 'Readiness, log and IR design, VAPT and audit preparation' },
    ],
  },
  whoNeeds: {
    title: 'Who needs CERT-In readiness',
    intro: 'The Directions are broad. If you run ICT systems in India, assume they apply.',
    items: [
      { title: 'Body corporates of every size', body: 'Any company operating computer resources in India, from startups to listed enterprises.' },
      { title: 'Cloud, data centre and hosting providers', body: 'With additional customer record-keeping duties under the Directions.' },
      { title: 'Regulated entities', body: 'Banks, NBFCs, brokers, insurers and payment companies whose regulators reference CERT-In.' },
      { title: 'Government and PSUs', body: 'Ministries, departments and public sector undertakings with audit requirements.' },
      { title: 'Intermediaries and platforms', body: 'Marketplaces, social and content platforms handling user data at scale.' },
      { title: 'Vendors to the above', body: 'Suppliers asked to support customers’ six-hour reporting and log retention.' },
    ],
  },
  auditor: {
    title: 'What CERT-In and auditors expect',
    intro: 'The question after an incident is simple: did you report on time, and can you show what happened?',
    items: [
      { title: 'A working 6-hour reporting path', body: 'Detection, triage, decision and submission within the window, with templates ready.' },
      { title: 'Complete log coverage', body: 'Logs from all ICT systems, including cloud, retained 180 days and stored in India.' },
      { title: 'Synchronised time', body: 'All systems synced to NIC/NPL NTP or traceable sources so timelines reconcile.' },
      { title: 'Named point of contact', body: 'Designated and communicated to CERT-In, with a deputy.' },
      { title: 'Regular audits and VAPT', body: 'Planned per the 2025 audit policy, by empanelled auditors where your regulator requires it.' },
      { title: 'Closure of findings', body: 'Audit and VAPT findings tracked to remediation with evidence.' },
    ],
  },
  readiness: {
    title: 'A 60-day CERT-In readiness plan',
    intro: 'Most organisations already have parts of this. The plan connects them and proves they work.',
    unit: 'Day',
    total: 60,
    phases: [
      { start: 0, end: 12, title: 'Applicability & inventory', body: 'ICT systems, log sources, cloud accounts and vendors mapped.' },
      { start: 8, end: 28, title: 'Logging & time sync', body: 'Log coverage gaps closed, 180-day India retention and NTP configured.' },
      { start: 20, end: 38, title: 'Incident reporting', body: '6-hour process, decision owners, templates and POC registration.' },
      { start: 30, end: 52, title: 'VAPT', body: 'External, application and cloud testing with remediation and retest.' },
      { start: 48, end: 60, title: 'Simulation', body: 'Tabletop that runs the six-hour clock end to end.' },
    ],
  },
  vaptMap: {
    title: 'How testing supports CERT-In obligations',
    intro: 'Our tests double as a rehearsal: we check whether your monitoring would have caught us in time to report.',
    refLabel: 'Requirement',
    rows: [
      { ref: 'Directions (ii)', requirement: 'Report specified cyber incidents within 6 hours of noticing.', evidence: 'Detection review after testing: which attack steps alerted, and how long triage took.' },
      { ref: 'Directions (iv)', requirement: 'Enable and retain logs of all ICT systems for 180 days within India.', evidence: 'Verification that test activity appears in logs across apps, cloud and network devices.' },
      { ref: 'Directions (i)', requirement: 'Synchronise ICT system clocks to NIC/NPL NTP or traceable sources.', evidence: 'Timestamp consistency checks across systems during testing.' },
      { ref: 'Annex I incident types', requirement: 'Includes targeted scanning, unauthorised access, attacks on applications and cloud.', evidence: 'Testing shows which of these your controls prevent, detect or miss.' },
      { ref: 'Audit Guidelines 2025', requirement: 'Comprehensive audits at least annually by CERT-In empanelled auditors.', evidence: 'VAPT scoped to feed the annual audit, with findings closure evidence.' },
    ],
    note: 'References are to the CERT-In Directions of 28 April 2022 and the Comprehensive Cyber Security Audit Policy Guidelines (CISG-2025-02, July 2025). Check cert-in.org.in for the current text.',
  },
  deliverables: {
    title: 'What you get',
    intro: 'Operational readiness, not just a policy.',
    items: [
      { title: 'Applicability note', body: 'How the Directions apply to your entity type and systems.' },
      { title: 'Log coverage matrix', body: 'Every ICT system, its log source, retention and storage location.' },
      { title: '6-hour reporting runbook', body: 'Roles, decision tree and pre-filled report templates.' },
      { title: 'VAPT report & retest', body: 'Findings with remediation evidence for auditors and regulators.' },
      { title: 'Detection gap report', body: 'Which attack steps went unseen during testing.' },
      { title: 'Tabletop report', body: 'Timed simulation of an incident through to CERT-In submission.' },
    ],
  },
  failures: {
    title: 'Where CERT-In compliance breaks',
    intro: 'Usually discovered during the first real incident.',
    items: [
      { title: 'Cloud logs not retained', body: 'Default cloud log retention far shorter than 180 days, or stored outside India.' },
      { title: 'Nobody owns the clock', body: 'Six hours spent debating severity before anyone considers reporting.' },
      { title: 'SaaS blind spots', body: 'Critical business SaaS without exported logs.' },
      { title: 'Clock drift', body: 'Systems using inconsistent time sources, making timelines unreliable.' },
      { title: 'Stale point of contact', body: 'The registered contact left the company months ago.' },
      { title: 'Audit by a non-empanelled firm', body: 'Regulators requiring empanelled auditors reject the report.' },
    ],
  },
  honesty:
    'Zenforce is not a CERT-In empanelled auditing organisation unless and until that is shown on our credentials page. We provide CERT-In readiness, logging and incident-reporting design, and VAPT. Where your regulator requires an audit by a CERT-In empanelled organisation, we help you prepare and can coordinate with your chosen empanelled auditor.',
  faqs: [
    { question: 'What is the CERT-In 6-hour rule?', answer: 'CERT-In’s Directions of 28 April 2022 require specified cyber incidents to be reported to CERT-In within six hours of noticing them or being brought to notice. CERT-In’s FAQs describe this as a statutory obligation.' },
    { question: 'How long must logs be kept under CERT-In Directions?', answer: 'Logs of all ICT systems must be maintained securely for a rolling period of 180 days within Indian jurisdiction and provided to CERT-In when required.' },
    { question: 'What is CERT-In VAPT?', answer: 'It usually means VAPT or a security audit performed by a CERT-In empanelled auditing organisation, which many regulators and government buyers require. Check whether your regulator or contract actually requires empanelment.' },
    { question: 'Are you CERT-In empanelled?', answer: 'Our current credentials are listed on our about page. We do not claim empanelment we do not hold. We can prepare you for an empanelled audit and work alongside your chosen empanelled auditor.' },
    { question: 'Does the CERT-In Directions apply to small companies?', answer: 'The Directions apply to body corporates generally, without a size threshold. CERT-In has also published simpler baseline controls for MSMEs.' },
    { question: 'How does CERT-In reporting relate to the DPDP Act?', answer: 'They are separate. A personal data breach may need to be reported to CERT-In within six hours and also intimated to the Data Protection Board and affected individuals under the DPDP Rules.' },
  ],
  related: {
    services: [svc.vapt, svc.external, svc.cloud, svc.network],
    compliance: ['/compliance/sebi-cscrf', '/compliance/rbi', '/compliance/irdai', '/compliance/dpdp-act'],
    industries: [industries.banking, industries.brokers, industries.government, industries.fintech],
    posts: [posts.whatIsVapt, posts.vaptCost, posts.internalVsExternal],
  },
  caseStudy: cases.awsCi,
  references: [
    { name: 'CERT-In — Directions under s.70B(6), 28 April 2022', href: 'https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf' },
    { name: 'CERT-In — FAQs on the Cyber Security Directions', href: 'https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf' },
    { name: 'CERT-In — Comprehensive Cyber Security Audit Policy Guidelines', href: 'https://www.cert-in.org.in/PDF/Comprehensive_Cyber_Security_Audit_Policy_Guidelines.pdf' },
    { name: 'CERT-In — Directions page', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Be ready before the six-hour',
    highlight: 'clock',
    suffix: ' starts.',
    description: 'Tell us your entity type, systems and regulator. You get a CERT-In readiness plan and a fixed VAPT quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - CERT-In Directions No. 20(3)/2022-CERT-In dated 28.04.2022 under s.70B(6) IT Act: 6-hour reporting, 180-day
 *   log retention within Indian jurisdiction, NTP sync to NIC/NPL, point of contact, Annex I incident types.
 *   https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
 * - CERT-In FAQs (May 2022): reporting is statutory and applies irrespective of contracts; logs within India.
 *   https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf
 * - CERT-In Comprehensive Cyber Security Audit Policy Guidelines v1.0 (CISG-2025-02, 25 July 2025): audits at least
 *   once a year by CERT-In empanelled auditing organisations.
 *   https://www.cert-in.org.in/PDF/Comprehensive_Cyber_Security_Audit_Policy_Guidelines.pdf
 * - CERT-In Elemental Cyber Defense Controls for MSMEs (Sept 2025) — referenced generically as "baseline controls for MSMEs".
 * - Item numbering "(i)", "(ii)", "(iv)" follows the Directions' paragraph order.
 */
