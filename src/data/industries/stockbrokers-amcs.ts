import type { IndustryContent } from '../landing-types'
import { posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const stockbrokersAmcs: IndustryContent = {
  path: '/industries/stockbrokers-amcs',
  keyword: 'cybersecurity for stockbrokers',
  name: 'Stockbrokers & AMCs',
  meta: {
    title: 'Cybersecurity for Stockbrokers & AMCs | CSCRF | Zenforce',
    description: 'Cybersecurity for stockbrokers, AMCs and DPs: SEBI CSCRF-aligned VAPT, trading app and API testing, 3-month closure tracking and exchange submission evidence.',
  },
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Industries · Capital markets',
    title: 'Cybersecurity for stockbrokers and AMCs under CSCRF',
    highlight: 'under CSCRF',
    intro:
      'SEBI’s Cybersecurity and Cyber Resilience Framework sets VAPT frequency, closure timelines and reporting for brokers, depository participants, AMCs and other regulated entities. Cybersecurity for stockbrokers means hitting those deadlines with testing that covers what attackers actually target: trading apps, order APIs, back-office systems and the vendors that run them.',
    facts: [
      { label: 'Framework', value: 'SEBI CSCRF 2024' },
      { label: 'Closure', value: 'Within 3 months' },
      { label: 'QSBs', value: 'Half-yearly VAPT' },
      { label: 'Report to', value: 'Exchange / depository' },
    ],
  },
  overview: {
    title: 'Cybersecurity for stockbrokers under real-time pressure',
    body: [
      'Brokers and AMCs run high-traffic, real-time platforms where minutes of downtime or a single compromised account have visible financial impact. Trading apps, order and market-data APIs, back-office and RMS systems, mutual fund investor portals and distributor integrations all handle money and identity data.',
      'SEBI’s CSCRF, issued in August 2024, applies a graded approach across regulated entities. It sets VAPT at least annually for most entities, half-yearly for qualified stockbrokers and twice a year for systems NCIIPC has identified as protected, with vulnerabilities closed and revalidated within three months. Brokers and DPs submit reports through exchanges and depositories, with an MD or CEO declaration.',
      'Many brokers and AMCs depend on third-party platforms for trading, back office and fund accounting. Those vendors are part of your risk and, under CSCRF, part of your responsibility. We test your integrations and help you get evidence from vendors.',
    ],
    glance: [
      { label: 'Key systems', value: 'Trading app, order APIs, back office, RMS, investor portal' },
      { label: 'VAPT cadence', value: 'Annual / half-yearly by category' },
      { label: 'Closure', value: '3 months with revalidation' },
      { label: 'Auditors', value: 'CERT-In empanelled' },
    ],
  },
  regulations: {
    title: 'Regulations for brokers, DPs and AMCs',
    intro: 'CSCRF is primary; horizontal laws apply too.',
    items: [
      reg.sebi('Graded framework with VAPT frequency, three-month closure, reporting with MD/CEO declaration and CERT-In empanelled auditors.', 'Sector rule'),
      reg.certIn('Six-hour incident reporting and 180-day log retention in India.', 'Mandatory'),
      reg.dpdp('Investor personal and financial data requires reasonable security safeguards and breach intimation.', 'Mandatory'),
      reg.iso27001('Often used as the ISMS backbone for CSCRF governance requirements.', 'Voluntary'),
    ],
  },
  attackPaths: {
    title: 'Attack paths against trading platforms',
    intro: 'What we test on broker and AMC engagements.',
    paths: [
      { title: 'Account takeover via OTP flaws', steps: ['Request login OTP for a victim', 'Brute-force or bypass the OTP check', 'Place trades or withdraw funds'], impact: 'Financial loss and investor complaints' },
      { title: 'Order API authorisation bypass', steps: ['Capture an order API call', 'Change the client code', 'Modify or cancel another client’s orders'], impact: 'Market-integrity incident' },
      { title: 'Back-office vendor access', steps: ['Compromise a vendor support account', 'Reach the back-office application', 'Export client holdings and KYC'], impact: 'Mass data breach' },
    ],
  },
  priorities: {
    title: 'What brokers and AMCs should test first',
    intro: 'Aligned to CSCRF scope and attacker focus.',
    items: [
      { title: 'Trading and investor apps', body: 'Login, OTP, session and device binding.' },
      { title: 'Order and fund APIs', body: 'Client-code authorisation and rate limits.' },
      { title: 'Back office and RMS', body: 'Admin access and vendor connectivity.' },
      { title: 'Perimeter', body: 'All internet-facing assets, including DR.' },
      { title: 'Release changes', body: 'VAPT after major releases, as CSCRF expects.' },
      { title: 'Vendor platforms', body: 'Integration security and vendor evidence.' },
    ],
  },
  services: {
    title: 'Recommended services',
    intro: 'Scoped to your CSCRF category.',
    items: [
      card(svc.vapt, 'CSCRF-aligned VAPT with revalidation inside three months.'),
      card(svc.mobile, 'Trading and investor app testing.'),
      card(svc.api, 'Order, market-data and fund APIs.'),
      card(svc.external, 'Perimeter and DR site exposure.'),
      card({ href: '/compliance/sebi-cscrf', label: 'SEBI CSCRF compliance' }, 'Categorisation, calendar and submission evidence.'),
      card(svc.vendor, 'Back-office and trading platform vendors.'),
    ],
  },
  faqs: [
    { question: 'How often must stockbrokers do VAPT under CSCRF?', answer: 'At least annually for most entities, half-yearly for qualified stockbrokers, and twice a year for systems identified as protected systems by NCIIPC. VAPT is also expected after major releases.' },
    { question: 'How long do we have to fix VAPT findings?', answer: 'Vulnerabilities must be closed and revalidated within three months of the final VAPT report.' },
    { question: 'Where do brokers submit VAPT reports?', answer: 'To the stock exchange or depository, with a declaration from the MD or CEO.' },
    { question: 'Do small brokers need to comply?', answer: 'Yes, with lighter obligations under CSCRF’s graded approach.' },
  ],
  posts: [posts.whatIsVapt, posts.vaptCost, posts.apiChecklist],
  references: [
    { name: 'SEBI — CSCRF circular (20 Aug 2024)', href: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724326790365.pdf' },
    { name: 'SEBI — CSCRF FAQs (June 2025)', href: 'https://www.sebi.gov.in/sebi_data/faqfiles/jun-2025/1749647139924.pdf' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Meet every CSCRF deadline with',
    highlight: 'room to spare',
    suffix: '.',
    description: 'Tell us your entity category and platforms. You get a VAPT calendar and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/sebi-cscrf.ts.
 * - SEBI CSCRF circular 20 Aug 2024 and FAQs June 2025 (QSB half-yearly, post-release VAPT, 3-month closure).
 */
