import type { SolutionContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'

export const complianceReadiness: SolutionContent = {
  path: '/solutions/compliance-readiness',
  keyword: 'compliance readiness consulting',
  name: 'Getting audit-ready',
  meta: {
    title: 'Compliance Readiness Consulting: ISO 27001, SOC 2 | Zenforce',
    description: 'Compliance readiness consulting for ISO 27001, SOC 2, DPDP and PCI DSS: choose the right framework, close gaps and collect evidence before the auditor arrives.',
  },
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'Solutions · Getting audit-ready',
    title: 'Compliance readiness consulting that gets you to audit day prepared',
    highlight: 'audit day prepared',
    intro:
      'Compliance readiness consulting is the work between “we need ISO 27001” and an auditor finding nothing surprising. We help you pick the framework that matches your buyers and regulators, find the gaps, build controls your team will actually run, and produce the testing evidence auditors ask for. The certificate or report itself always comes from an accredited body or licensed CPA firm.',
    facts: [
      { label: 'Frameworks', value: 'ISO 27001, SOC 2, DPDP, PCI DSS' },
      { label: 'First step', value: 'Gap assessment' },
      { label: 'Includes', value: 'VAPT evidence' },
      { label: 'Typical', value: '12–16 weeks' },
    ],
  },
  visual: {
    today: ['Three frameworks asked for, none started', 'Policies copied from a template', 'No idea what the auditor will sample'],
    after: ['One framework, scoped and justified', 'Controls running with dated evidence', 'Mock audit passed before the real one'],
    span: '12–16 weeks',
  },
  situation: {
    title: 'What compliance readiness consulting covers',
    body: [
      'Most teams arrive with a deadline, not a plan: a customer wants SOC 2, a regulator expects ISO 27001-style controls, or the DPDP Act has made privacy a board topic. The first risk is choosing the wrong framework, or trying to do three at once. We start by mapping who is asking for what, and which single framework covers most of it.',
      'The second risk is paper compliance. Policies copied from a template pass a first read and fail the audit, because the auditor samples evidence that the controls actually ran: access reviews with dates, tickets for changes, logs of incident drills, retests of pentest findings. Readiness means building controls that fit how your team works, so the evidence exists without a scramble.',
      'Security testing sits inside almost every framework. ISO 27001 expects technical vulnerabilities to be managed, SOC 2 auditors look for monitoring and testing of controls, and PCI DSS requires penetration testing at least annually. We run that testing as part of readiness, so the same work serves the audit and your actual security.',
    ],
    glance: [
      { label: 'Starts with', value: 'Gap assessment against the chosen framework' },
      { label: 'Builds', value: 'Policies, controls, evidence and owners' },
      { label: 'Tests', value: 'VAPT with retest for audit evidence' },
      { label: 'Ends with', value: 'Mock audit and auditor handover' },
    ],
  },
  signs: {
    title: 'Signs you need help getting audit-ready',
    intro: 'Common situations when teams call us.',
    items: [
      { title: 'A deadline from a customer or regulator', body: 'An enterprise deal or a regulatory date sets the clock, and nobody owns the project yet.' },
      { title: 'More than one framework on the table', body: 'SOC 2 for US buyers, ISO 27001 for others, DPDP at home. Overlaps are large if you plan for them.' },
      { title: 'Template policies nobody follows', body: 'Documents exist, but the team could not show an auditor that the controls run.' },
      { title: 'No recent security testing', body: 'Most frameworks expect vulnerability management and testing evidence that is current.' },
      { title: 'A failed or painful previous audit', body: 'Non-conformities or qualified opinions that need a structured fix before the next cycle.' },
      { title: 'Compliance owned by whoever has time', body: 'Readiness slips when it is a side task. A plan with owners and dates keeps it moving.' },
    ],
  },
  plan: {
    title: 'A compliance readiness consulting plan in five phases',
    intro: 'A typical 16-week path to a first ISO 27001 or SOC 2 audit. Smaller scopes and existing controls shorten it.',
    unit: 'Week',
    total: 16,
    phases: [
      { start: 0, end: 2, title: 'Framework choice and gap assessment', body: 'Confirm what buyers and regulators need, set the scope and measure the gaps.' },
      { start: 2, end: 6, title: 'Policies and control design', body: 'Write policies that match how you work and assign an owner to every control.' },
      { start: 4, end: 11, title: 'Implement and collect evidence', body: 'Run access reviews, change management, training and logging so dated evidence builds up.' },
      { start: 6, end: 10, title: 'VAPT and retest', body: 'Penetration testing of in-scope systems, fixes and a retest letter for the evidence pack.' },
      { start: 11, end: 14, title: 'Internal audit', body: 'A mock audit that samples evidence the way the real auditor will.' },
      { start: 14, end: 16, title: 'Auditor handover', body: 'Evidence organised by control, and support during fieldwork.' },
    ],
  },
  deliverables: {
    title: 'What you have when the auditor arrives',
    intro: 'Organised the way auditors sample, so fieldwork is about confirming, not searching.',
    items: [
      { title: 'Gap assessment report', body: 'Where you stand against the framework, prioritised by effort and audit risk.' },
      { title: 'Policy and control set', body: 'Written for your team, with owners, frequencies and evidence for each control.' },
      { title: 'VAPT report and retest letter', body: 'Testing evidence mapped to the controls that require it.' },
      { title: 'Evidence index', body: 'Every control linked to its evidence, ready for the auditor’s sample.' },
    ],
  },
  services: {
    title: 'Readiness services by framework',
    intro: 'Each framework page covers timelines, controls and how testing maps to them.',
    items: [
      card(svc.gap, 'Measure where you stand before committing to a timeline.'),
      card({ href: '/compliance/iso-27001', label: 'ISO 27001 certification readiness' }, 'ISMS build, Annex A controls and certification audit support.'),
      card({ href: '/compliance/soc-2', label: 'SOC 2 readiness' }, 'Trust Services Criteria, evidence and support for your CPA firm’s audit.'),
      card({ href: '/compliance/dpdp-act', label: 'DPDP Act compliance' }, 'Data mapping, consent, notices and breach readiness for Indian personal data.'),
      card({ href: '/compliance/pci-dss', label: 'PCI DSS readiness' }, 'Scope reduction, Requirement 11 testing and QSA support.'),
      card(svc.vapt, 'The testing evidence almost every framework asks for.'),
    ],
  },
  honesty:
    'We are a readiness and testing partner, not a certification body or audit firm. ISO 27001 certificates are issued by accredited certification bodies, SOC reports by licensed CPA firms, and PCI DSS compliance is validated by a QSA or a self-assessment as your acquirer requires. A framework adopted only on paper will not survive the auditor’s sample, and a pentest alone does not make you compliant.',
  caseStudy: cases.edtechDpdp,
  faqs: [
    { question: 'What does compliance readiness consulting include?', answer: 'Choosing the framework, a gap assessment, policies and controls, evidence collection, security testing and a mock audit, followed by support while the auditor does fieldwork.' },
    { question: 'How long does it take to get audit-ready?', answer: 'Around 12 to 16 weeks for a first ISO 27001 or SOC 2 audit, depending on scope and how much already exists. SOC 2 Type II also needs an observation period after readiness.' },
    { question: 'Should we do ISO 27001 or SOC 2 first?', answer: 'Follow your buyers. US enterprise customers usually ask for SOC 2; buyers in India, Europe and the Middle East often prefer ISO 27001. Controls overlap heavily, so the second is much faster.' },
    { question: 'Do you issue the certificate?', answer: 'No. Certificates come from accredited certification bodies and SOC reports from licensed CPA firms. We prepare you and support you through their audit.' },
    { question: 'Is a penetration test required for compliance?', answer: 'PCI DSS requires one. ISO 27001 and SOC 2 do not name it explicitly, but auditors expect evidence of technical vulnerability management and testing, and a pentest with retest is the usual way to show it.' },
  ],
  posts: [posts.iso27001India, posts.socVsIso, posts.dpdpChecklist],
  references: [
    { name: 'ISO — ISO/IEC 27001', href: 'https://www.iso.org/standard/27001' },
    { name: 'AICPA — SOC 2 overview', href: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2' },
    { name: 'PIB — DPDP Rules 2025 notified', href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1' },
    { name: 'PCI SSC — Document Library (PCI DSS v4.0.1)', href: 'https://www.pcisecuritystandards.org/document_library/' },
  ],
  cta: {
    title: 'Get to audit day',
    highlight: 'prepared',
    suffix: '.',
    description: 'Tell us which framework is being asked for and by when. You get a readiness plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/iso-27001.ts, soc-2.ts, dpdp-act.ts and pci-dss.ts.
 */
