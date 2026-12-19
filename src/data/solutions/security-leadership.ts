import type { SolutionContent } from '../landing-types'
import { posts } from '../link-index'
import { card, svc } from '../compliance/_links'

export const securityLeadership: SolutionContent = {
  path: '/solutions/security-leadership',
  keyword: 'startup security program',
  name: 'Building security leadership',
  meta: {
    title: 'Startup Security Program: Build It Without a CISO | Zenforce',
    description: 'Build a startup security program without a full-time CISO: a risk-based roadmap, owners for every control, incident readiness and clear reports for the board.',
  },
  contactService: 'Virtual CISO',
  hero: {
    eyebrow: 'Solutions · Security leadership',
    title: 'A startup security program that someone actually owns',
    highlight: 'someone actually owns',
    intro:
      'A startup security program usually begins as a list of good intentions spread across the CTO, the most careful engineer and whoever answered the last customer questionnaire. Nobody owns it, so it moves only when something goes wrong. We give it an owner: a risk-based roadmap, decisions made at the right level, and reporting the board can follow, until you are ready to hire a full-time security leader.',
    facts: [
      { label: 'Led by', value: 'Virtual CISO' },
      { label: 'First 90 days', value: 'Risks and roadmap' },
      { label: 'Reports to', value: 'Founders and board' },
      { label: 'Hands over to', value: 'Your first security hire' },
    ],
  },
  visual: {
    today: ['Security owned by whoever has time', 'Board asks “are we secure?” with no answer', 'Incident plan exists only in someone’s head'],
    after: ['A named owner and a 12-month roadmap', 'Quarterly risk report for the board', 'Incident plan rehearsed in a tabletop'],
    span: '90 days',
  },
  situation: {
    title: 'Why a startup security program stalls without an owner',
    body: [
      'Security work at a growing company competes with product work for the same engineers, and product usually wins. Without someone accountable for the overall picture, effort goes to whatever was asked most recently: a questionnaire, an auditor’s request, a scary headline. The result is a lot of activity and no clear reduction in risk.',
      'The obligations keep growing anyway. In India, CERT-In’s Directions require reporting specified incidents within six hours and keeping logs for 180 days. The DPDP Act makes you answerable for how personal data is protected. Customers expect a named contact for security, and boards and investors increasingly ask for a risk view they can understand.',
      'A full-time CISO is often premature for a team of 30 to 200 people. A virtual CISO gives you the same structure for a fraction of the time: a risk register, a roadmap tied to business goals, policies people follow, and a practised incident response, built so that your first security hire inherits a programme rather than a pile of tasks.',
    ],
    glance: [
      { label: 'Good fit', value: 'Teams of roughly 30 to 200 people' },
      { label: 'Time', value: 'A few days a month, flexed around audits and incidents' },
      { label: 'Covers', value: 'Risk, roadmap, policy, incidents, vendors, reporting' },
      { label: 'Ends with', value: 'Handover to a full-time hire, when you are ready' },
    ],
  },
  signs: {
    title: 'Signs you need security leadership, not more tools',
    intro: 'If these sound familiar, the gap is ownership rather than technology.',
    items: [
      { title: 'The CTO is the security team', body: 'Every security decision competes with architecture, hiring and delivery for the same person’s time.' },
      { title: 'No one can answer the board', body: '“How secure are we?” gets a list of tools instead of a view of risk and progress.' },
      { title: 'Incident response is improvised', body: 'Nobody has decided who calls whom, who talks to customers, or how you meet CERT-In’s six-hour window.' },
      { title: 'Vendors are added without review', body: 'New SaaS tools receive customer data with no check of their security or contract terms.' },
      { title: 'Audits and questionnaires drive everything', body: 'Work happens in response to requests, so the most important risks never reach the top of the list.' },
      { title: 'Hiring a CISO feels too early', body: 'You need the structure now, and a full-time leader later.' },
    ],
  },
  plan: {
    title: 'The first 90 days of a startup security program',
    intro: 'After the first 90 days the programme runs on a monthly rhythm with quarterly board reporting.',
    unit: 'Day',
    total: 90,
    phases: [
      { start: 0, end: 14, title: 'Discovery and risk register', body: 'Interviews, a look at systems and data, and a risk register in business language.' },
      { start: 14, end: 30, title: 'Roadmap and quick wins', body: 'A 12-month roadmap and the fixes that reduce the most risk right away, such as MFA and admin access.' },
      { start: 30, end: 60, title: 'Policies and processes', body: 'Short policies people follow, access reviews, vendor checks and secure development basics.' },
      { start: 45, end: 75, title: 'Incident readiness', body: 'An incident response plan with CERT-In reporting steps, rehearsed in a tabletop exercise.' },
      { start: 60, end: 90, title: 'Metrics and board report', body: 'A small set of measures, the first board report and the plan for the next quarter.' },
    ],
  },
  deliverables: {
    title: 'What the programme gives you',
    intro: 'Documents are the by-product; decisions and ownership are the point.',
    items: [
      { title: 'Risk register and roadmap', body: 'Top risks in business terms, with owners, and a 12-month plan to reduce them.' },
      { title: 'Policy set', body: 'Short, practical policies mapped to ISO 27001 or SOC 2 if you need them later.' },
      { title: 'Incident response plan', body: 'Roles, contacts, CERT-In reporting steps and a tabletop exercise report.' },
      { title: 'Board report', body: 'A quarterly view of risk, progress and decisions needed, on one or two pages.' },
    ],
  },
  services: {
    title: 'Services behind the programme',
    intro: 'Leadership first, with testing and compliance where the roadmap needs them.',
    items: [
      card(svc.vciso, 'Ongoing security leadership: roadmap, decisions, reporting and incident support.'),
      card(svc.gap, 'A baseline against ISO 27001, SOC 2 or NIST CSF to anchor the roadmap.'),
      card(svc.vapt, 'Annual testing so the roadmap is based on real weaknesses, not guesses.'),
      card(svc.vendor, 'A vendor risk process that scales with the number of tools you adopt.'),
      card(svc.aiGov, 'Policies and controls for teams building or adopting AI.'),
    ],
  },
  honesty:
    'A virtual CISO advises, plans and runs the programme with your team, but accountability for security decisions stays with your leadership. Where a regulator requires a designated officer on your own staff, as some RBI and SEBI rules do for regulated entities, we support that person rather than replace them.',
  faqs: [
    { question: 'What is a startup security program?', answer: 'The set of people, decisions and routines that keep security risk at a level the business accepts: a risk register, a roadmap, policies, access and vendor controls, incident response, testing and reporting.' },
    { question: 'When should we hire a full-time CISO instead?', answer: 'Usually when security work fills a full-time role on its own, when a regulator requires an in-house officer, or when you reach a size where a dedicated team is needed. A vCISO can help you write the role and hand over.' },
    { question: 'How much time does a virtual CISO spend with us?', answer: 'Typically a few days a month, more during the first 90 days, audits or incidents. The rhythm is agreed upfront and reviewed quarterly.' },
    { question: 'Will this get us ISO 27001 or SOC 2?', answer: 'The programme builds most of what those frameworks need, and policies are mapped to them. Certification still needs a readiness project and an audit by an accredited body or CPA firm.' },
    { question: 'Do you help during a security incident?', answer: 'Yes. We coordinate the response, help with CERT-In reporting decisions and customer communication, and bring in forensic specialists where needed.' },
  ],
  posts: [posts.iso27001India, posts.dpdpChecklist],
  references: [
    { name: 'NIST — Cybersecurity Framework 2.0', href: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf' },
    { name: 'CERT-In — Directions under section 70B (2022)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
    { name: 'PIB — DPDP Rules 2025 notified', href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1' },
    { name: 'ISO — ISO/IEC 27001', href: 'https://www.iso.org/standard/27001' },
  ],
  cta: {
    title: 'Give security an',
    highlight: 'owner',
    suffix: '.',
    description: 'Tell us your team size and what is pushing security up the agenda. You get a proposal for the first 90 days, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - CERT-In Directions, 28 April 2022 (six-hour reporting, 180-day log retention): https://www.cert-in.org.in/Directions70B.jsp
 * - NIST CSF 2.0 (CSWP 29), DPDP Rules 2025 press release: links above.
 */
