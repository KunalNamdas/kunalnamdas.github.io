import type { LocationContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { puneServicePages, without } from './_common'

export const puneIso27001: LocationContent = {
  path: '/locations/pune/iso-27001-consultant',
  keyword: 'ISO 27001 consultant in Pune',
  kind: 'service-city',
  place: 'Pune',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Pune', path: '/locations/pune' },
    { name: 'ISO 27001 consultant', path: '/locations/pune/iso-27001-consultant' },
  ],
  meta: {
    title: 'ISO 27001 Consultant in Pune | 2022 Readiness | Zenforce',
    description: 'ISO 27001 consultant in Pune: ISMS build, risk assessment, Annex A controls, internal audit and VAPT evidence, with on-site workshops up to certification.',
  },
  locale: 'en_IN',
  contactService: 'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  hero: {
    eyebrow: 'Pune · ISO 27001',
    title: 'An ISO 27001 consultant in Pune who sits at your table',
    highlight: 'sits at your table',
    intro:
      'ISO 27001 readiness is a people project: risk workshops, policy sign-offs, access reviews and training. As an ISO 27001 consultant in Pune, we run those sessions in person at your office, build an ISMS your team can actually operate, and back the technical controls with penetration testing, so the certification audit holds no surprises.',
    facts: [
      { label: 'Standard', value: 'ISO/IEC 27001:2022' },
      { label: 'Workshops', value: 'On-site in Pune' },
      { label: 'Typical plan', value: '16 weeks' },
      { label: 'Certificate', value: 'From accredited body' },
    ],
  },
  sections: [
    {
      id: 'why-local',
      eyebrow: 'Local consulting',
      title: 'Why an ISO 27001 consultant in Pune makes the project easier',
      body: [
        'An ISMS touches HR, facilities, IT, engineering and leadership. Getting those people into the same room for a risk workshop or management review is far easier when the consultant can come to Hinjewadi, Kharadi or Magarpatta on a Tuesday morning than when everything runs over video across time zones.',
        'Pune’s IT services firms and GCCs often already follow a parent company’s policies. We map those to ISO 27001:2022 rather than rewriting them, and keep your scope tight around the Pune delivery centre where that makes sense. Product companies starting from scratch get a lean ISMS sized for their team, not a binder of templates.',
      ],
      glance: [
        { label: 'Common scope', value: 'Pune delivery centre or whole company' },
        { label: 'Starting point', value: 'Parent policies or a blank page' },
        { label: 'Workshops', value: 'Risk, SoA, internal audit, management review' },
        { label: 'Evidence', value: 'Annex A, including VAPT for 8.8 and 8.29' },
      ],
    },
    {
      id: 'certification',
      eyebrow: 'Certification',
      title: 'From readiness to certificate',
      body: [
        'Certification is performed by an accredited certification body in two stages: a documentation review and an audit of the ISMS in operation. We help you choose a body, prepare for both stages and attend the audit alongside you. Every certificate issued after October 2025 is to the 2022 edition, with Annex A’s 93 controls in four themes.',
        'Because we are also a testing firm, technical controls come with evidence: vulnerability management, secure development testing and cloud configuration are proven by our own pentests, not just documented.',
      ],
    },
  ],
  process: {
    title: 'Our ISO 27001 approach in Pune',
    intro: 'A typical 16-week path, faster for smaller scopes.',
    items: [
      { title: 'Gap assessment', body: 'Current practices against ISO 27001:2022 clauses and Annex A.' },
      { title: 'Risk workshops', body: 'On-site sessions to build the risk register and SoA.' },
      { title: 'Controls & policies', body: 'Implemented with your team, sized to your company.' },
      { title: 'VAPT evidence', body: 'Pentest of in-scope systems for technical controls.' },
      { title: 'Internal audit & review', body: 'Independent internal audit and management review.' },
      { title: 'Audit support', body: 'With you through Stage 1 and Stage 2.' },
    ],
  },
  services: {
    title: 'Related services',
    intro: 'Often combined with ISO 27001 readiness.',
    items: [
      card({ href: '/compliance/iso-27001', label: 'ISO 27001 certification in India' }, 'Our full guide to ISO 27001:2022 readiness.'),
      card({ href: '/compliance/soc-2', label: 'SOC 2 readiness' }, 'For Pune teams selling to US customers.'),
      card(svc.vapt, 'Technical evidence for Annex A.'),
      card(svc.vciso, 'Ongoing ISMS ownership after certification.'),
      card({ href: '/compliance/iso-42001', label: 'ISO 42001 readiness' }, 'Extend your ISMS to AI.'),
      card({ href: '/compliance/dpdp-act', label: 'DPDP Act readiness' }, 'Privacy controls alongside the ISMS.'),
    ],
  },
  caseStudy: cases.soc2,
  faqs: [
    { question: 'Do you issue ISO 27001 certificates?', answer: 'No. Certificates are issued by accredited certification bodies. We prepare you and support you through the audit.' },
    { question: 'How long does ISO 27001 take for a Pune company?', answer: 'Typically three to five months from kickoff to certification audit, depending on scope, team size and starting point.' },
    { question: 'Can you run workshops at our office?', answer: 'Yes. Risk workshops, internal audits and management reviews can be run on-site anywhere in Pune and Pimpri-Chinchwad.' },
    { question: 'Our parent company already has policies. Do we start over?', answer: 'No. We map existing group policies to ISO 27001:2022 and fill only the gaps.' },
    { question: 'Is a penetration test required for ISO 27001?', answer: 'The standard does not name penetration testing, but Annex A controls on technical vulnerability management and security testing are most convincingly evidenced by one.' },
  ],
  related: [
    { label: 'More from Pune', links: [{ href: '/locations/pune', label: 'Zenforce in Pune' }, ...without(puneServicePages, '/locations/pune/iso-27001-consultant')] },
    { label: 'ISO 27001 in depth', links: [{ href: '/compliance/iso-27001', label: 'ISO 27001 certification in India' }, { href: posts.iso27001India.href, label: posts.iso27001India.title }, { href: posts.socVsIso.href, label: posts.socVsIso.title }] },
  ],
  references: [
    { name: 'ISO — ISO/IEC 27001', href: 'https://www.iso.org/standard/27001' },
    { name: 'ISO/IEC JTC 1/SC 27', href: 'https://committee.iso.org/home/jtc1sc27' },
  ],
  cta: {
    title: 'Get certified without the',
    highlight: 'paperwork maze',
    suffix: '.',
    description: 'Tell us your scope and deadline. You get a readiness plan and fixed INR quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/iso-27001.ts — ISO/IEC 27001:2022 Annex A 93 controls
 * in 4 themes; transition from 2013 edition ended October 2025; certification by accredited bodies in two stages.
 */
