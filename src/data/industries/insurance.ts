import type { IndustryContent } from '../landing-types'
import { posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const insurance: IndustryContent = {
  path: '/industries/insurance',
  keyword: 'insurance cybersecurity',
  name: 'Insurance',
  meta: {
    title: 'Insurance Cybersecurity | IRDAI 2026 Readiness | Zenforce',
    description: 'Insurance cybersecurity for insurers, brokers, TPAs and web aggregators: IRDAI 2026 guideline readiness, VAPT of policy and claims platforms, and partner risk.',
  },
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Industries · Insurance',
    title: 'Insurance cybersecurity for policies, claims and partners',
    highlight: 'policies, claims and partners',
    intro:
      'Insurers and intermediaries hold health records, identity documents, bank details and claims histories, shared across agents, brokers, TPAs, hospitals and aggregators. Insurance cybersecurity means securing that whole chain. We test policy, claims and partner platforms, and help you meet IRDAI’s 2026 information and cybersecurity guidelines with evidence.',
    facts: [
      { label: 'Regulator', value: 'IRDAI' },
      { label: 'Current text', value: '2026 Guidelines' },
      { label: 'Assurance', value: 'Annual audit incl. VAPT' },
      { label: 'Data', value: 'Health, KYC, bank' },
    ],
  },
  overview: {
    title: 'Why insurance cybersecurity starts with the data',
    body: [
      'Insurance data is unusually rich. A single claim can contain medical reports, identity documents, bank details and hospital invoices. Policy and claims platforms connect to agents’ apps, broker portals, bancassurance partners, web aggregators, TPAs and hospitals, which multiplies the number of doors into the same data.',
      'IRDAI revised its information and cybersecurity guidelines in 2026, updating the 2023 framework. They expect governance, risk assessment, secure application and network practices, incident reporting and an annual assurance audit including VAPT. Intermediaries such as brokers, corporate agents, web aggregators and TPAs are covered too, according to industry summaries.',
      'Fraud is a second pressure. Weak claims workflows and document handling enable fraudulent claims, while exposed partner APIs let attackers harvest leads and policy data at scale.',
    ],
    glance: [
      { label: 'Key systems', value: 'Policy admin, claims, agent apps, partner APIs' },
      { label: 'Regulation', value: 'IRDAI 2026 guidelines, DPDP, CERT-In' },
      { label: 'Partners', value: 'Brokers, TPAs, banks, aggregators, hospitals' },
      { label: 'Focus', value: 'Document exposure and partner access' },
    ],
  },
  regulations: {
    title: 'Regulations for insurers and intermediaries',
    intro: 'Confirm applicability against the official 2026 IRDAI text.',
    items: [
      reg.irdai('Revised 2026 guidelines replacing the 2023 text; annual assurance audit including VAPT.', 'Sector rule'),
      reg.dpdp('Health and financial personal data needs reasonable security safeguards and breach intimation.', 'Mandatory'),
      reg.certIn('Six-hour incident reporting and 180-day log retention in India.', 'Mandatory'),
      reg.iso27001('Common ISMS baseline for insurers and large brokers.', 'Voluntary'),
    ],
  },
  attackPaths: {
    title: 'How attackers target insurers',
    intro: 'Paths we test across the insurance chain.',
    paths: [
      { title: 'Claims document exposure', steps: ['Submit a claim with uploads', 'Find predictable document URLs', 'Download other claimants’ medical files'], impact: 'Health data breach' },
      { title: 'Agent app privilege escalation', steps: ['Log in as an agent', 'Call admin APIs the app hides', 'View or edit any policy'], impact: 'Fraud and data exposure' },
      { title: 'TPA integration abuse', steps: ['Obtain shared API credentials', 'Query claim status for any policy', 'Harvest policyholder data'], impact: 'Partner-driven breach' },
    ],
  },
  priorities: {
    title: 'What to test first',
    intro: 'Highest-impact areas for insurers and intermediaries.',
    items: [
      { title: 'Policyholder portals and apps', body: 'Authorisation and document access.' },
      { title: 'Claims workflows', body: 'Upload handling and fraud controls.' },
      { title: 'Agent and broker apps', body: 'Role separation and hidden admin functions.' },
      { title: 'Partner APIs', body: 'TPAs, banks and aggregators.' },
      { title: 'Perimeter and cloud', body: 'Internet-facing systems and storage.' },
      { title: 'Lead data flows', body: 'Aggregator and marketing integrations.' },
    ],
  },
  services: {
    title: 'Recommended services for insurance',
    intro: 'Scoped to feed your IRDAI assurance audit.',
    items: [
      card(svc.vapt, 'VAPT of critical systems for the annual assurance audit.'),
      card(svc.web, 'Policyholder and claims portals.'),
      card(svc.mobile, 'Agent and customer apps.'),
      card(svc.api, 'Partner and TPA integrations.'),
      card({ href: '/compliance/irdai', label: 'IRDAI cyber security guidelines' }, '2023 to 2026 gap review and evidence.'),
      card(svc.vendor, 'TPA, broker and cloud vendor oversight.'),
    ],
  },
  faqs: [
    { question: 'What changed in IRDAI’s 2026 guidelines?', answer: 'IRDAI issued the Information and Cybersecurity Guidelines, 2026 (IRDAI/GA&HR/CIR/MISC/51/4/2026), revising the 2023 guidelines. We map your existing controls to the new text.' },
    { question: 'Do the guidelines apply to brokers and TPAs?', answer: 'Industry summaries describe intermediaries including brokers, corporate agents, web aggregators and TPAs as covered. Confirm against the official text for your entity.' },
    { question: 'Is VAPT required?', answer: 'Yes, as part of the annual comprehensive assurance audit expected by IRDAI’s guidelines.' },
    { question: 'Can you test hospital and TPA integrations?', answer: 'We test your side of integrations and can assess partners where contracts allow.' },
  ],
  posts: [posts.whatIsVapt, posts.apiChecklist, posts.dpdpChecklist],
  references: [
    { name: 'IRDAI — Guidelines', href: 'https://irdai.gov.in/guidelines' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Secure every link in the insurance',
    highlight: 'chain',
    suffix: '.',
    description: 'Tell us your entity type and platforms. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/irdai.ts. Applicability to intermediaries is from
 * secondary industry summaries and is flagged as such on the page.
 */
