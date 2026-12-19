import type { LocationContent } from '../landing-types'
import { card, svc } from '../compliance/_links'
import { reg } from '../industries/_regs'
import { countries, indiaCities } from './_common'

export const india: LocationContent = {
  path: '/in',
  keyword: 'cybersecurity company in India',
  kind: 'india-hub',
  place: 'India',
  crumbs: [{ name: 'India', path: '/in' }],
  meta: {
    title: 'Cybersecurity Company in India | VAPT & Audits | Zenforce',
    description: 'Zenforce is a Pune-based cybersecurity company in India offering VAPT, pentesting and CERT-In, DPDP, RBI, SEBI and IRDAI readiness for clients nationwide.',
  },
  locale: 'en_IN',
  contactService: 'Not sure yet',
  hero: {
    eyebrow: 'India · Nationwide',
    title: 'A cybersecurity company in India, built for Indian regulation',
    highlight: 'built for Indian regulation',
    intro:
      'Zenforce is a cybersecurity company in India, headquartered in Pune. We test applications, APIs, cloud and networks the way attackers do, and turn the results into evidence for CERT-In, the DPDP Act and sector regulators such as RBI, SEBI and IRDAI. We work remotely with clients across the country and travel on-site when a test needs it.',
    facts: [
      { label: 'Head office', value: 'Pune' },
      { label: 'Coverage', value: 'All of India' },
      { label: 'Regulators', value: 'CERT-In, RBI, SEBI, IRDAI' },
      { label: 'Quotes', value: 'INR with GST' },
    ],
  },
  sections: [
    {
      id: 'india-landscape',
      eyebrow: 'The Indian landscape',
      title: 'What a cybersecurity company in India has to cover',
      body: [
        'Indian organisations work under a layered set of rules. CERT-In’s 2022 Directions apply broadly, with six-hour incident reporting and 180-day log retention in India. The DPDP Act and its 2025 Rules apply to almost anyone processing personal data digitally, with an 18-month phased window for most obligations. Sector regulators then add their own requirements: RBI for banks and NBFCs, SEBI’s CSCRF for capital markets and IRDAI’s 2026 guidelines for insurance.',
        'At the same time, many Indian companies sell abroad and face SOC 2, ISO 27001, GDPR or HIPAA expectations from customers. We map these together so one testing programme produces evidence for all of them.',
      ],
      glance: [
        { label: 'Horizontal rules', value: 'CERT-In Directions, DPDP Act' },
        { label: 'Sector rules', value: 'RBI, SEBI CSCRF, IRDAI' },
        { label: 'Customer-driven', value: 'ISO 27001, SOC 2, PCI DSS' },
        { label: 'Delivery', value: 'Remote nationwide, on-site on request' },
      ],
    },
    {
      id: 'delivery',
      eyebrow: 'How we deliver',
      title: 'Remote first, on-site when it matters',
      body: [
        'Application, API, cloud and external network testing is done remotely from Pune over agreed source IP addresses. Internal network, Wi-Fi and OT assessments, and workshops that need people in a room, are done on-site. Within Pune and Pimpri-Chinchwad there is no travel charge; elsewhere in India, travel is agreed in the quote.',
        'All engagements are in IST, invoiced in INR with GST, and governed by an Indian contract and NDA.',
      ],
    },
  ],
  regulations: {
    title: 'Indian regulations we prepare clients for',
    intro: 'Each links to a detailed guide with official sources.',
    items: [
      reg.certIn('Six-hour incident reporting, 180-day log retention, annual audits under the 2025 guidelines.', 'Mandatory'),
      reg.dpdp('Reasonable security safeguards, breach intimation and data principal rights, with an 18-month phased window.', 'Mandatory'),
      reg.rbi('VA every six months and PT every 12 months for banks and NBFCs.', 'Sector rule'),
      reg.sebi('Graded VAPT, three-month closure and reporting for SEBI regulated entities.', 'Sector rule'),
      reg.irdai('2026 information and cybersecurity guidelines for insurers and intermediaries.', 'Sector rule'),
    ],
  },
  industries: {
    title: 'Indian cities and what they need',
    intro: 'Same team, different priorities by region.',
    items: [
      { title: 'Pune', body: 'Head office. IT, BFSI operations and manufacturing; on-site at no travel fee.' },
      { title: 'Mumbai', body: 'BFSI, brokers and AMCs under RBI and SEBI.' },
      { title: 'Bengaluru', body: 'SaaS, GCCs and AI product companies.' },
      { title: 'Delhi NCR', body: 'Government, PSUs, e-commerce and fintech in Gurugram and Noida.' },
      { title: 'Hyderabad', body: 'GCCs, pharma and life sciences.' },
      { title: 'Chennai & Ahmedabad', body: 'Manufacturing, SaaS, BFSI operations and GIFT City.' },
    ],
  },
  services: {
    title: 'Services across India',
    intro: 'Delivered from Pune, remotely or on-site.',
    items: [
      card(svc.vapt, 'VAPT for regulators, auditors and customers.'),
      card(svc.pentest, 'Manual penetration testing of apps, APIs, cloud and networks.'),
      card(svc.ai, 'Testing of chatbots, RAG and AI agents.'),
      card({ href: '/compliance', label: 'Compliance readiness' }, 'ISO 27001, SOC 2, DPDP and sector rules.'),
      card(svc.redteam, 'Adversary simulation for mature teams.'),
      card(svc.vciso, 'Security leadership without a full-time hire.'),
    ],
  },
  faqs: [
    { question: 'Do you work outside Pune?', answer: 'Yes. We work with clients across India, mostly remotely, and travel on-site for internal network, OT and workshop-heavy engagements.' },
    { question: 'Which Indian regulations do you cover?', answer: 'CERT-In Directions and audit guidelines, the DPDP Act and Rules, RBI IT governance and cyber directions, SEBI CSCRF and IRDAI’s cybersecurity guidelines, alongside ISO 27001, SOC 2 and PCI DSS.' },
    { question: 'Are you CERT-In empanelled?', answer: 'We do not claim empanelment unless it is shown on our credentials page. Where an empanelled auditor is required, we prepare you and coordinate with your chosen auditor.' },
    { question: 'Do you invoice in INR?', answer: 'Yes, Indian engagements are quoted and invoiced in INR with GST.' },
  ],
  related: [
    { label: 'Indian cities', links: indiaCities },
    { label: 'International', links: countries },
    { label: 'Start here', links: [{ href: '/tools/framework-finder', label: 'Framework Finder' }, { href: '/compliance', label: 'All compliance frameworks' }] },
  ],
  references: [
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
    { name: 'PIB — DPDP Rules notified', href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1' },
    { name: 'RBI — Master Direction on IT Governance', href: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562' },
    { name: 'SEBI — CSCRF circular', href: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724326790365.pdf' },
    { name: 'IRDAI — Guidelines', href: 'https://irdai.gov.in/guidelines' },
  ],
  cta: {
    title: 'Secure your business across',
    highlight: 'India',
    suffix: '.',
    description: 'Tell us what you need tested and which rules apply. You get a scoped plan and fixed INR quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/cert-in.ts, dpdp-act.ts, rbi.ts, sebi-cscrf.ts, irdai.ts.
 * Business terms (no travel fee in Pune/PCMC, INR + GST invoicing) to be confirmed by Zenforce.
 */
