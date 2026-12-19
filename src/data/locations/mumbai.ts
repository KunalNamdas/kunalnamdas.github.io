import type { LocationContent } from '../landing-types'
import { cases } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from '../industries/_regs'
import { indiaCities, without } from './_common'

export const mumbai: LocationContent = {
  path: '/locations/mumbai',
  keyword: 'cybersecurity company for Mumbai',
  kind: 'india-city',
  place: 'Mumbai',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Mumbai', path: '/locations/mumbai' },
  ],
  meta: {
    title: 'Cybersecurity Company for Mumbai BFSI | VAPT | Zenforce',
    description: 'A cybersecurity company for Mumbai banks, NBFCs, brokers and AMCs, working from Pune: RBI and SEBI CSCRF-aligned VAPT and trading app testing.',
  },
  locale: 'en_IN',
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Mumbai · Served from Pune',
    title: 'A cybersecurity company for Mumbai’s financial sector',
    highlight: 'Mumbai’s financial sector',
    intro:
      'Mumbai is home to India’s financial regulators, exchanges and a large share of its banks, NBFCs, brokers and AMCs. As a cybersecurity company for Mumbai based in nearby Pune, we run RBI- and SEBI CSCRF-aligned VAPT, trading and banking app testing, and audit readiness. Testing is remote; we come to BKC, Lower Parel or Andheri for workshops and on-site work on request.',
    facts: [
      { label: 'Focus', value: 'Banks, NBFCs, brokers, AMCs' },
      { label: 'Regulators', value: 'RBI, SEBI, IRDAI' },
      { label: 'Delivery', value: 'Remote; on-site on request' },
      { label: 'Base', value: 'Pune' },
    ],
  },
  sections: [
    {
      id: 'mumbai-bfsi',
      eyebrow: 'Mumbai BFSI',
      title: 'A cybersecurity company for Mumbai’s regulated finance',
      body: [
        'Mumbai concentrates regulated finance like no other Indian city: banks and NBFCs headquartered in BKC, Nariman Point and Lower Parel; stockbrokers, depository participants and AMCs around Dalal Street and Andheri; insurers and their intermediaries across the city. Their security calendars are set by regulators. RBI expects six-monthly VA and annual PT on critical systems. SEBI’s CSCRF sets VAPT frequency by entity category and gives three months to close findings. IRDAI revised its guidelines in 2026.',
        'Our job is to make those cycles painless: testing scoped to your category and systems, reports structured for your reporting route, and remediation tracking that finishes inside the deadline.',
      ],
      glance: [
        { label: 'Districts', value: 'BKC, Nariman Point, Lower Parel, Andheri, Powai' },
        { label: 'Regulated cycles', value: 'RBI VA/PT, SEBI CSCRF, IRDAI audit' },
        { label: 'Key assets', value: 'Trading apps, banking apps, LOS/LMS, partner APIs' },
        { label: 'Delivery', value: 'Remote from Pune; on-site on request' },
      ],
    },
    {
      id: 'mumbai-delivery',
      eyebrow: 'Working with us',
      title: 'Pune is close enough to be practical',
      body: [
        'For Mumbai clients, almost everything is done remotely: applications, APIs, cloud and external networks. When an internal network test, data-centre visit or board-level readout needs us in the room, Pune is close enough to be practical, with travel agreed in the quote.',
        'All work runs on IST with Indian contracts and INR invoicing, which simplifies procurement for regulated entities that prefer domestic vendors.',
      ],
    },
  ],
  regulations: {
    title: 'Rules Mumbai clients ask us about most',
    intro: 'Mostly sector-specific.',
    items: [
      reg.sebi('VAPT frequency by category, three-month closure, reporting to SEBI or exchanges/depositories.', 'Sector rule'),
      reg.rbi('Six-monthly VA and annual PT for banks and NBFCs; 2026 directions for commercial banks.', 'Sector rule'),
      reg.irdai('2026 guidelines for insurers and intermediaries.', 'Sector rule'),
      reg.certIn('Six-hour incident reporting and 180-day logs.', 'Mandatory'),
      reg.dpdp('Investor and customer personal data safeguards.', 'Mandatory'),
    ],
  },
  industries: {
    title: 'Mumbai sectors we serve',
    intro: 'Regulated finance first, but not only.',
    items: [
      { title: 'Stockbrokers and DPs', body: 'CSCRF VAPT, trading apps and order APIs.' },
      { title: 'Mutual funds and AMCs', body: 'Investor portals and distributor integrations.' },
      { title: 'Banks and NBFCs', body: 'Digital banking, lending and partner APIs.' },
      { title: 'Insurance', body: 'Policy, claims and agent platforms.' },
      { title: 'Media and entertainment', body: 'Streaming, ticketing and content platforms.' },
      { title: 'Fintech', body: 'Payments, wealth and lending apps.' },
    ],
  },
  services: {
    title: 'Services for Mumbai',
    intro: 'Delivered remotely from Pune.',
    items: [
      card(svc.vapt, 'Regulator-ready VAPT on your required cadence.'),
      card(svc.mobile, 'Trading, banking and insurance apps.'),
      card(svc.api, 'Order, banking and partner APIs.'),
      card({ href: '/compliance/sebi-cscrf', label: 'SEBI CSCRF compliance' }, 'Category, calendar and closure evidence.'),
      card({ href: '/compliance/rbi', label: 'RBI cyber security audit' }, 'IT governance and VA/PT readiness.'),
      card(svc.redteam, 'Objective-based simulation for large institutions.'),
    ],
  },
  caseStudy: cases.lendingBola,
  faqs: [
    { question: 'Do you have an office in Mumbai?', answer: 'No. Our office is in Pune. We serve Mumbai clients remotely and travel to Mumbai for on-site work and meetings on request.' },
    { question: 'Can you meet SEBI CSCRF deadlines for our brokerage?', answer: 'Yes. We plan VAPT to your category’s frequency and schedule remediation and revalidation inside the three-month window.' },
    { question: 'Are you CERT-In empanelled?', answer: 'We do not claim empanelment unless shown on our credentials page. Where your regulator requires an empanelled auditor, we coordinate with yours.' },
    { question: 'Do you test trading platforms provided by vendors?', answer: 'We test your deployment and integrations, and help you obtain security evidence from the vendor.' },
  ],
  related: [
    { label: 'Other cities', links: without(indiaCities, '/locations/mumbai') },
    { label: 'Mumbai industries', links: [{ href: '/industries/stockbrokers-amcs', label: 'Stockbrokers & AMCs' }, { href: '/industries/banking-nbfc', label: 'Banking & NBFC' }, { href: '/industries/insurance', label: 'Insurance' }] },
  ],
  references: [
    { name: 'SEBI — CSCRF circular', href: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724326790365.pdf' },
    { name: 'RBI — Master Direction on IT Governance', href: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562' },
    { name: 'IRDAI — Guidelines', href: 'https://irdai.gov.in/guidelines' },
  ],
  cta: {
    title: 'Stay ahead of your next regulatory',
    highlight: 'cycle',
    suffix: '.',
    description: 'Tell us your entity type and systems. You get a VAPT calendar and fixed INR quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/sebi-cscrf.ts, rbi.ts, irdai.ts, cert-in.ts, dpdp-act.ts.
 * Mumbai district names are public place names; no market statistics are claimed. No Mumbai office is claimed.
 */
