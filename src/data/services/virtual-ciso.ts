import type { ServiceContent } from './types'
import { cases, industries, posts } from '../link-index'

export const virtualCiso: ServiceContent = {
  path: '/cybersecurity/virtual-ciso',
  keyword: 'virtual CISO services',
  serviceType: 'Virtual CISO (vCISO) services',
  category: 'Security leadership',
  shortName: 'Virtual CISO',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Virtual CISO', path: '/cybersecurity/virtual-ciso' },
  ],
  meta: {
    title: 'Virtual CISO Services in India | vCISO | Zenforce',
    description: 'Virtual CISO services in India: security strategy, risk register, policies, audits, vendor reviews and board reporting from a fractional security leader.',
  },
  ctaLabel: 'Talk to us about a vCISO',
  contactService: 'Virtual CISO',

  hero: {
    eyebrow: 'Virtual CISO services · fractional security leadership',
    title: 'Virtual CISO services: security leadership without a full-time hire',
    highlight: 'without a full-time hire',
    intro:
      'You need someone who owns security: who sets priorities, answers customer questionnaires, prepares for audits, briefs the board and makes sure the money goes to the right controls. Our virtual CISO services give growing companies in India and abroad an experienced security leader for a few days a month, backed by a testing team that can verify what the strategy promises.',
    facts: [
      { label: 'Model', value: 'Monthly retainer' },
      { label: 'Commitment', value: 'Days per month, flexible' },
      { label: 'Covers', value: 'Strategy · risk · audits · board' },
      { label: 'Backed by', value: 'In-house testing team' },
    ],
    illustration: 'vciso',
    illustrationAlt: 'Virtual CISO illustration: a quarterly security roadmap rising towards a goal, with policy, risk register and vendor review documents and a shield',
  },

  overview: {
    title: 'What virtual CISO services include',
    body: [
      'A virtual CISO (vCISO) is a senior security leader who works with your company part-time, on a retainer, instead of as a full-time employee. For a startup or mid-sized business, that usually means the leadership you need at a fraction of the cost of a full-time CISO, and without the months it takes to hire one.',
      'The role is practical. In the first weeks we assess where you stand, build a risk register that leadership understands and agree a 12-month roadmap. After that the work follows your calendar: answering security questionnaires from enterprise customers, preparing for ISO 27001 or SOC 2, running vendor risk reviews, guiding incident preparedness, reviewing architecture decisions and reporting progress to the board or investors.',
      'What makes our vCISO service different is that it sits next to an offensive security team. When the roadmap says "we believe our cloud is hardened", we can test it. When a customer asks for evidence, we can produce it. Strategy and verification come from the same place, so security claims stay honest.',
      'A vCISO is not a substitute for everything. Day-to-day operations such as monitoring alerts or patching still need owners on your team or a managed service. We help you decide what to build in-house, what to outsource and when it is time to hire a full-time CISO, and we help you hire them.',
    ],
    glance: [
      { label: 'Best for', value: 'Startups and mid-sized companies, 20–500 people' },
      { label: 'Engagement', value: 'Monthly retainer, sized in days per month' },
      { label: 'Works with', value: 'Founders, CTO, engineering, compliance and board' },
      { label: 'Typical triggers', value: 'Enterprise deals, audits, funding, incidents' },
      { label: 'Output', value: 'Roadmap, risk register, policies, board reports' },
    ],
  },

  risks: {
    title: 'Why companies bring in a vCISO',
    intro: 'Security leadership gaps usually show up as business problems first.',
    items: [
      { title: 'Stalled enterprise deals', body: 'Security questionnaires and customer audits land on a CTO who has no time and no standard answers.' },
      { title: 'Audit deadlines', body: 'A customer or regulator wants ISO 27001, SOC 2 or a sector audit by a specific date, and nobody owns the programme.' },
      { title: 'Unfocused spending', body: 'Tools are bought in response to vendor pitches rather than a risk-based plan, and gaps remain.' },
      { title: 'Board and investor questions', body: 'Boards and investors ask about cyber risk, and the answers are anecdotal rather than measured.' },
      { title: 'Regulatory change', body: 'The DPDP Act, CERT-In directions and sector rules create obligations that need someone to interpret and track them.' },
      { title: 'Incident readiness', body: 'Without a plan, roles and contacts agreed in advance, the first serious incident is chaotic and expensive.' },
    ],
  },

  checklist: {
    title: 'What your vCISO covers',
    intro: 'The mix changes month to month with your priorities. These are the areas we commonly own or lead.',
    groups: [
      { title: 'Strategy & governance', items: ['Security assessment and maturity baseline', '12-month roadmap and budget', 'Security policies and standards', 'Roles and responsibilities (RACI)', 'Security metrics and KPIs'] },
      { title: 'Risk management', items: ['Risk register in business language', 'Risk acceptance and exception process', 'Threat modelling for new products', 'Cyber insurance preparation', 'Security input into M&A and due diligence'] },
      { title: 'Compliance & audits', items: ['ISO 27001 and SOC 2 programme leadership', 'DPDP Act readiness and privacy alignment', 'RBI, SEBI, CERT-In and sector obligations', 'Audit preparation and auditor liaison', 'Evidence and control ownership'] },
      { title: 'Customer trust', items: ['Security questionnaires and RFP responses', 'Trust page and security documentation', 'Customer security calls', 'Contractual security clauses', 'Pentest scheduling and evidence'] },
      { title: 'Third-party risk', items: ['Vendor inventory and tiering', 'Vendor security assessments', 'SaaS and access reviews', 'Data processing agreements', 'Offboarding of vendors'] },
      { title: 'Incident readiness', items: ['Incident response plan and playbooks', 'Tabletop exercises with leadership', 'CERT-In 6-hour reporting preparedness', 'Communication and legal contacts', 'Post-incident reviews'] },
    ],
  },

  methodology: {
    title: 'How a vCISO engagement works',
    intro: 'Structured first 90 days, then a steady monthly rhythm.',
    steps: [
      { title: 'Discovery (weeks 1–3)', body: 'Interviews with leadership and engineering, review of existing controls, policies and obligations, and a quick technical check of the riskiest areas.' },
      { title: 'Baseline and risk register', body: 'A maturity baseline against a framework such as NIST CSF 2.0 or ISO 27001, and a risk register leadership can act on.' },
      { title: '12-month roadmap', body: 'Prioritised initiatives with owners, budget and milestones, agreed with the CEO or CTO.' },
      { title: 'Quick wins', body: 'High-impact, low-effort fixes in the first 90 days, such as MFA everywhere, admin access cleanup and backups tested.' },
      { title: 'Monthly operating rhythm', body: 'Regular working sessions, roadmap tracking, questionnaires, vendor reviews and decisions as they come up.' },
      { title: 'Quarterly reporting', body: 'Board-ready reports on risk, progress and metrics.' },
      { title: 'Verification', body: 'Penetration tests and reviews from our testing team to confirm the roadmap is delivering real security.' },
    ],
    standards: [
      { name: 'NIST CSF 2.0', note: 'Maturity baseline and reporting structure.', href: 'https://www.nist.gov/cyberframework' },
      { name: 'ISO/IEC 27001:2022', note: 'Management system and control framework.', href: 'https://www.iso.org/standard/27001' },
      { name: 'CIS Critical Security Controls v8.1', note: 'Prioritised technical safeguards.', href: 'https://www.cisecurity.org/controls' },
      { name: 'DPDP Act 2023', note: 'Indian personal data protection obligations.', href: 'https://www.meity.gov.in/data-protection-framework' },
    ],
  },

  tools: {
    intro: 'A vCISO works mostly with documents, people and decisions. We use lightweight tooling that you keep when the engagement ends.',
    items: [
      { name: 'Risk register', use: 'Owned by you, in your workspace' },
      { name: 'Policy library', use: 'Templates adapted to your company' },
      { name: 'Compliance platforms', use: 'We work with Vanta, Drata, Sprinto or similar if you use one' },
      { name: 'Questionnaire library', use: 'Reusable answers for customer reviews' },
      { name: 'Board report template', use: 'Quarterly risk and progress reporting' },
      { name: 'Tabletop scenarios', use: 'Incident exercises for leadership' },
    ],
  },

  deliverables: {
    title: 'Leadership you can see on paper',
    intro: 'A vCISO’s value should be visible. These are the artefacts you can expect, all owned by you.',
    items: [
      { title: 'Security roadmap', body: 'A 12-month plan with initiatives, owners, budget and milestones.' },
      { title: 'Risk register', body: 'Top risks described in business terms, with treatment decisions.' },
      { title: 'Policy set', body: 'Right-sized policies and standards that match how your company really works.' },
      { title: 'Board reports', body: 'Quarterly summaries of risk, progress and metrics.' },
      { title: 'Audit and customer evidence', body: 'Readiness for ISO 27001 or SOC 2 and a reusable questionnaire library.' },
    ],
    mockup: {
      kind: 'tracker',
      title: 'security roadmap · Q2 progress',
      items: [
        { name: 'MFA on all admin and SaaS access', pct: 100 },
        { name: 'ISO 27001 readiness', pct: 70 },
        { name: 'Vendor risk reviews (top 20)', pct: 55 },
        { name: 'Incident response plan + tabletop', pct: 100 },
        { name: 'Annual pentest findings closed', pct: 85 },
      ],
    },
    mockupCaption: 'Example quarterly roadmap tracker from a fictional vCISO engagement.',
  },

  timeline: {
    title: 'Your first 90 days',
    intro: 'The first quarter sets the foundation; the rhythm after that follows your business.',
    phases: [
      { when: 'Weeks 1–3', title: 'Discovery', body: 'Interviews, document review and technical spot checks.' },
      { when: 'Weeks 4–5', title: 'Baseline and risks', body: 'Maturity baseline and risk register presented.' },
      { when: 'Week 6', title: 'Roadmap', body: '12-month roadmap agreed with leadership.' },
      { when: 'Weeks 6–12', title: 'Quick wins', body: 'High-impact fixes and urgent customer or audit needs.' },
      { when: 'Month 3+', title: 'Operating rhythm', body: 'Monthly sessions and quarterly board reports.' },
    ],
  },

  engagement: {
    intro: 'Choose the depth of involvement you need now. You can adjust as you grow.',
    models: [
      { name: 'Advisory', bestFor: 'Early-stage companies', body: 'About two days a month: roadmap, key decisions, questionnaires and investor questions.' },
      { name: 'Programme lead', bestFor: 'Companies preparing for audits', body: 'About four to six days a month: owning ISO 27001 or SOC 2 readiness alongside strategy and customer trust.' },
      { name: 'Interim CISO', bestFor: 'Between hires or after an incident', body: 'Several days a week for a defined period, including team leadership and hiring a permanent CISO.' },
    ],
  },

  compliance: {
    intro: 'Your vCISO leads compliance work; certifications and attestations are issued by independent bodies.',
    items: [
      { name: 'ISO 27001:2022', href: '/compliance/iso-27001', how: 'ISMS design, risk assessment, Statement of Applicability and audit preparation. Certification is issued by an accredited certification body.' },
      { name: 'SOC 2', href: '/compliance/soc-2', how: 'Readiness, control design and evidence. The SOC 2 report is issued by a licensed CPA firm.' },
      { name: 'DPDP Act 2023', href: '/compliance/dpdp-act', how: 'Privacy programme alignment, data mapping and breach-response readiness.' },
      { name: 'CERT-In directions', href: '/compliance/cert-in', how: 'Incident reporting readiness, log retention and points of contact.' },
      { name: 'Vendor risk', href: '/compliance/vendor-risk-assessment', how: 'Third-party risk programme design and assessments.' },
      { name: 'NIST CSF 2.0', href: '/compliance/nist-csf', how: 'Maturity baseline and board reporting structure.' },
    ],
  },

  caseStudy: cases.soc2,

  faqs: [
    { question: 'What is a virtual CISO?', answer: 'A virtual CISO is an experienced security leader who works with your company part-time on a retainer. They set security strategy, manage risk, lead compliance and report to leadership, without the cost of a full-time executive.' },
    { question: 'When does a company need a vCISO?', answer: 'Common triggers are enterprise customers asking for security evidence, an upcoming audit such as ISO 27001 or SOC 2, investor or board questions about cyber risk, new regulatory obligations or a recent incident.' },
    { question: 'How many days a month is typical?', answer: 'Most clients start between two and six days a month, depending on whether an audit programme is running. The level can change as priorities change.' },
    { question: 'Will the vCISO do hands-on technical work?', answer: 'The vCISO focuses on leadership, risk and decisions, with light technical review. Hands-on testing and assessments come from our testing team when needed, scoped separately.' },
    { question: 'Can you help us get ISO 27001 certified?', answer: 'We lead readiness and stay with you through the audit. The certificate itself is issued by an accredited certification body after their independent audit; we help you choose one and prepare.' },
    { question: 'Do you work with companies outside India?', answer: 'Yes. We support companies in the UAE, US, UK, Australia and Singapore, mostly remotely, scheduling sessions across time zones.' },
    { question: 'What happens when we hire a full-time CISO?', answer: 'We help define the role, interview candidates and hand over everything: roadmap, risk register, policies and context. All artefacts are yours from day one.' },
  ],

  related: {
    services: ['/cybersecurity/vapt', '/cybersecurity/cloud-security-assessment', '/ai-security/ai-governance', '/cybersecurity/red-teaming'],
    industries: [industries.saas, industries.fintech, industries.healthcare, industries.edtech],
    posts: [posts.socVsIso, posts.iso27001India, posts.dpdpChecklist],
  },

  cta: {
    title: 'Put someone in charge of security before an',
    highlight: 'incident',
    suffix: ' does.',
    description: 'Tell us where you are and what is driving the need. We will propose a vCISO scope and monthly commitment after a short call.',
  },
}
