import type { ComplianceContent } from '../landing-types'
import { cases, industries, posts } from '../link-index'
import { svc } from './_links'

export const iso27001: ComplianceContent = {
  path: '/compliance/iso-27001',
  keyword: 'ISO 27001 certification in India',
  shortName: 'ISO 27001',
  category: 'International standard',
  serviceType: 'ISO/IEC 27001:2022 readiness and implementation support',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'ISO 27001', path: '/compliance/iso-27001' },
  ],
  meta: {
    title: 'ISO 27001 Certification in India | 2022 Readiness | Zenforce',
    description: 'ISO 27001 certification in India, made practical: gap assessment, risk treatment, Statement of Applicability, VAPT evidence and audit support. Get a quote.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'ISO/IEC 27001:2022 · Information security management',
    title: 'ISO 27001 certification in India, without the paperwork maze',
    highlight: 'without the paperwork maze',
    intro:
      'The fastest route to ISO 27001 certification in India is an ISMS your team can actually run. As your ISO 27001 consultant, we build that information security management system (ISMS): scope, risk assessment, Statement of Applicability, policies, technical controls and the evidence an auditor will sample. Because we are also penetration testers, the technical controls are tested for real, not just documented.',
    facts: [
      { label: 'Edition', value: 'ISO/IEC 27001:2022' },
      { label: 'Typical readiness', value: '12–16 weeks' },
      { label: 'Certificate from', value: 'Accredited body' },
      { label: 'VAPT evidence', value: 'Included' },
    ],
  },
  heroControls: ['Scope & context (Cl. 4)', 'Risk assessment (Cl. 6.1.2)', 'Statement of Applicability', 'A.8.8 Technical vulnerabilities', 'Internal audit (Cl. 9.2)'],
  issuer: 'Accredited certification bodies',
  overview: {
    title: 'What ISO 27001 certification in India actually requires',
    body: [
      'ISO/IEC 27001 is the international standard for an information security management system. It does not prescribe a fixed checklist of technologies. Instead it requires you to understand your context, identify information security risks, choose controls to treat them, run those controls, and prove through monitoring, internal audit and management review that the system works and improves.',
      'The current edition is ISO/IEC 27001:2022. Its Annex A lists 93 reference controls grouped into four themes: organisational, people, physical and technological. They are the same controls described in more detail in ISO/IEC 27002:2022. You are not required to implement every control, but you must justify every inclusion and exclusion in a Statement of Applicability (SoA). The transition period from the 2013 edition ended in October 2025, so any valid certificate today references the 2022 edition. A 2024 amendment also added climate change as a consideration when determining the organisation’s context.',
      'For most Indian companies the trigger is commercial: an enterprise or international customer asks for an ISO 27001 certificate in a security questionnaire or contract. Certification is issued by an accredited certification body after a two-stage audit. Stage 1 reviews your documentation and readiness, and Stage 2 tests whether the controls actually operate. Surveillance audits follow in each of the next two years, then recertification.',
      'Our role is everything before and around that audit: gap assessment, risk methodology, implementation support, technical testing, internal audit and staying with you through the certification audit. We are not a certification body, and that independence matters. The organisation that helps you implement an ISMS should never be the one that certifies it.',
    ],
    glance: [
      { label: 'Standard', value: 'ISO/IEC 27001:2022 (+ Amd 1:2024)' },
      { label: 'Annex A', value: '93 controls in 4 themes' },
      { label: 'Audit', value: 'Stage 1 + Stage 2, then annual surveillance' },
      { label: 'Certificate', value: '3-year cycle, issued by an accredited body' },
      { label: 'Our role', value: 'Readiness, implementation, VAPT, internal audit' },
    ],
  },
  whoNeeds: {
    title: 'Who usually needs ISO 27001',
    intro: 'Certification is voluntary, but in many sales cycles it is effectively mandatory.',
    items: [
      { title: 'B2B SaaS and IT services', body: 'Enterprise and international buyers ask for ISO 27001 before onboarding a vendor that will handle their data.' },
      { title: 'Fintech and payments partners', body: 'Banks and NBFCs increasingly expect partners to show a certified ISMS alongside regulator-driven controls.' },
      { title: 'Healthcare and health-tech', body: 'Hospitals, insurers and international clients use ISO 27001 as baseline assurance for patient-data processors.' },
      { title: 'BPO, KPO and GCC suppliers', body: 'Global customers outsourcing to India expect a certified ISMS covering the delivery centre.' },
      { title: 'Government and PSU vendors', body: 'Many tenders list ISO 27001 as an eligibility criterion for IT and data-processing work.' },
      { title: 'Companies preparing for SOC 2 or DPDP', body: 'An ISMS gives you the risk, policy and evidence backbone that other frameworks reuse.' },
    ],
  },
  auditor: {
    title: 'What certification auditors look for',
    intro: 'Auditors sample evidence. They want to see that the system is designed sensibly and that people follow it.',
    items: [
      { title: 'A defensible scope', body: 'Clear boundaries (entities, locations, products, cloud accounts) and interfaces with what is out of scope.' },
      { title: 'A real risk assessment', body: 'A repeatable method, risk owners, and a treatment plan that explains why each control was chosen.' },
      { title: 'A consistent SoA', body: 'Every Annex A control marked included or excluded with justification that matches the risk register.' },
      { title: 'Operating evidence', body: 'Access reviews, change tickets, backup tests, training records and vulnerability management results over time.' },
      { title: 'Technical vulnerability management', body: 'Control A.8.8: evidence that vulnerabilities are identified, evaluated and fixed, which is where VAPT reports and retests come in.' },
      { title: 'Internal audit and management review', body: 'A completed internal audit cycle, corrective actions and minutes showing leadership reviewed the ISMS.' },
    ],
  },
  readiness: {
    title: 'A 16-week path to the Stage 1 audit',
    intro: 'For a 30–200 person company with one main product and cloud hosting. Smaller scopes move faster; multi-site scopes take longer.',
    unit: 'Week',
    total: 16,
    phases: [
      { start: 0, end: 2, title: 'Gap assessment & scope', body: 'Interviews, document review and a gap report against every clause and Annex A control.' },
      { start: 2, end: 5, title: 'Risk assessment & SoA', body: 'Asset inventory, risk methodology, risk register, treatment plan and draft Statement of Applicability.' },
      { start: 4, end: 10, title: 'Policies & controls', body: 'Right-sized policies, access reviews, supplier controls, logging, backup and incident processes put into practice.' },
      { start: 8, end: 12, title: 'VAPT & fixes', body: 'Penetration test of in-scope apps, APIs, cloud and network; remediation support and retest for A.8.8 evidence.' },
      { start: 11, end: 14, title: 'Internal audit', body: 'Independent internal audit, nonconformities logged and corrected, management review held.' },
      { start: 14, end: 16, title: 'Stage 1 ready', body: 'Evidence pack organised, certification body briefed, team prepared for interviews.' },
    ],
  },
  vaptMap: {
    title: 'How VAPT maps to ISO 27001:2022 Annex A',
    intro: 'Penetration testing is not a single clause. It produces evidence for several controls at once when it is scoped and reported correctly.',
    refLabel: 'Annex A control',
    rows: [
      { ref: 'A.8.8', requirement: 'Management of technical vulnerabilities: obtain information about vulnerabilities, evaluate exposure, take appropriate measures.', evidence: 'VAPT report with risk-rated findings, remediation tracking and a retest letter proving closure.' },
      { ref: 'A.8.29', requirement: 'Security testing in development and acceptance.', evidence: 'Pre-release application and API testing tied to your SDLC, with results recorded per release.' },
      { ref: 'A.8.25 / A.8.28', requirement: 'Secure development life cycle and secure coding.', evidence: 'Secure code review findings and developer guidance mapped to coding standards.' },
      { ref: 'A.8.20 / A.8.22', requirement: 'Network security and segregation of networks.', evidence: 'Internal and external network tests, including segmentation checks between environments.' },
      { ref: 'A.5.23', requirement: 'Information security for use of cloud services.', evidence: 'Cloud configuration review and cloud penetration test of in-scope accounts.' },
      { ref: 'A.8.5 / A.5.15', requirement: 'Secure authentication and access control.', evidence: 'Authentication, session and authorisation testing across user roles.' },
      { ref: 'A.5.7', requirement: 'Threat intelligence.', evidence: 'Findings framed against current attack techniques, feeding your risk assessment.' },
      { ref: 'Cl. 9.1', requirement: 'Monitoring, measurement, analysis and evaluation.', evidence: 'Trend of findings across test cycles as a measurable security metric.' },
    ],
    note: 'Control numbering follows ISO/IEC 27001:2022 Annex A. Your Statement of Applicability decides which controls apply; we map the report to it.',
  },
  deliverables: {
    title: 'What you get from an ISO 27001 engagement',
    intro: 'Documents and evidence sized for your company, not a 400-page template pack.',
    items: [
      { title: 'Gap assessment report', body: 'Clause-by-clause and control-by-control status with a prioritised roadmap.' },
      { title: 'Risk register & treatment plan', body: 'A method your team can repeat every year, with owners and due dates.' },
      { title: 'Statement of Applicability', body: 'All 93 controls with justification consistent with your risks.' },
      { title: 'Policy and procedure set', body: 'Concise, approved documents that match how your company actually works.' },
      { title: 'VAPT report and retest letter', body: 'Technical evidence for A.8.8 and related controls.' },
      { title: 'Internal audit report', body: 'Independent audit, nonconformities and corrective-action records.' },
    ],
  },
  failures: {
    title: 'Where ISO 27001 projects go wrong',
    intro: 'Most failed or delayed certifications share the same causes.',
    items: [
      { title: 'Template-driven documents', body: 'Policies copied from the internet describe processes nobody runs. Auditors find the mismatch in interviews.' },
      { title: 'Scope that is too big or too vague', body: 'Including everything delays the project; vague boundaries create audit findings.' },
      { title: 'A SoA disconnected from risk', body: 'Controls excluded without justification, or included without any evidence of operation.' },
      { title: 'No operating history', body: 'Controls switched on a week before Stage 2 rarely produce enough evidence to sample.' },
      { title: 'Scanner output as "VAPT"', body: 'An unverified scan export does not show that vulnerabilities were evaluated and treated.' },
      { title: 'Skipping internal audit', body: 'Certification bodies expect at least one full internal audit and management review cycle.' },
    ],
  },
  honesty:
    'ISO/IEC 27001 certificates are issued only by accredited certification bodies. Zenforce provides readiness, implementation support, VAPT evidence and internal audit, and stays with you through the certification audit. We do not issue certificates, and we will recommend independent certification bodies for you to choose from.',
  faqs: [
    { question: 'How long does ISO 27001 certification take in India?', answer: 'For a focused scope, readiness typically takes 12 to 16 weeks, followed by the certification body’s Stage 1 and Stage 2 audits. Timelines depend on scope, existing maturity and how quickly your team can produce operating evidence.' },
    { question: 'Can Zenforce certify us for ISO 27001?', answer: 'No. Certificates are issued by accredited certification bodies. We prepare you, test your technical controls, run your internal audit and support you during the certification audit.' },
    { question: 'Is a penetration test mandatory for ISO 27001?', answer: 'The standard does not name penetration testing explicitly, but control A.8.8 requires you to identify and treat technical vulnerabilities, and A.8.29 covers security testing. A VAPT report with a retest is the most common way to evidence both.' },
    { question: 'What changed in ISO 27001:2022?', answer: 'Annex A was restructured into 93 controls in four themes, with new controls such as threat intelligence, information security for cloud services, data masking, web filtering and secure coding. Certificates against the 2013 edition expired at the end of the transition period in October 2025.' },
    { question: 'Do we need all 93 Annex A controls?', answer: 'No. You must consider all of them and justify inclusions and exclusions in your Statement of Applicability based on your risk assessment and obligations.' },
    { question: 'Can ISO 27001 help with SOC 2 and the DPDP Act?', answer: 'Yes. Risk management, access control, logging, supplier management and incident response built for ISO 27001 are reused heavily in SOC 2 and in demonstrating reasonable security safeguards under the DPDP Act.' },
    { question: 'What does ISO 27001 readiness cost?', answer: 'It depends on scope, number of locations and how much already exists. We give a fixed quote after a scoping call, with VAPT priced separately so you can see both components.' },
  ],
  related: {
    services: [svc.vapt, svc.web, svc.cloudAssess, svc.vciso],
    compliance: ['/compliance/soc-2', '/compliance/dpdp-act', '/compliance/iso-42001', '/compliance/gap-assessment'],
    industries: [industries.saas, industries.fintech, industries.healthcare, industries.government],
    posts: [posts.iso27001India, posts.socVsIso, posts.whatIsVapt],
  },
  caseStudy: cases.soc2,
  references: [
    { name: 'ISO/IEC 27001 — ISO', href: 'https://www.iso.org/standard/27001' },
    { name: 'ISO/IEC 27002:2022 — ISO', href: 'https://www.iso.org/standard/75652.html' },
    { name: 'ISO/IEC JTC 1/SC 27 Journal', href: 'https://committee.iso.org/home/jtc1sc27' },
  ],
  cta: {
    title: 'Get ISO 27001-ready without the',
    highlight: 'template theatre',
    suffix: '.',
    description: 'Tell us your scope and deadline. You get a gap-assessment plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - ISO/IEC 27002:2022 standard page and OBP preview: controls cover organizational, people, physical and
 *   technological themes. https://www.iso.org/standard/75652.html
 * - ISO/IEC JTC 1/SC 27 Journal (committee.iso.org): 93 controls in four themes; Annex A of 27001:2022 matches
 *   27002:2022 control identifiers. https://committee.iso.org/files/live/sites/jtc1sc27/files/resources/Journal%202025.pdf
 * - SC 27 Journal 2026 Issue 1: after October 2025 all valid certifications reference the 2022 edition.
 *   https://committee.iso.org/files/live/sites/jtc1sc27/files/resources/Journal%202026%20Issue%201.pdf
 * - Amendment 1:2024 (climate action changes) noted on the ISO 27001 standard page. iso.org returned HTTP 403 to
 *   automated fetches; confirmed via ISO search snippets and certification-body notices (BSI).
 * - Annex A control numbers (A.5.7, A.5.15, A.5.23, A.8.5, A.8.8, A.8.20, A.8.22, A.8.25, A.8.28, A.8.29) follow the
 *   2022 edition numbering.
 */
