import type { LocationContent } from '../landing-types'
import { card, svc } from '../compliance/_links'
import { reg } from '../industries/_regs'
import { indiaCities, without } from './_common'

export const ahmedabad: LocationContent = {
  path: '/locations/ahmedabad',
  keyword: 'cybersecurity company for Ahmedabad',
  kind: 'india-city',
  place: 'Ahmedabad',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Ahmedabad', path: '/locations/ahmedabad' },
  ],
  meta: {
    title: 'Cybersecurity Company for Ahmedabad & GIFT City | Zenforce',
    description: 'A cybersecurity company for Ahmedabad and GIFT City, working remotely: VAPT for IFSC units, brokers and fintech, plus pharma and plant IT/OT testing.',
  },
  locale: 'en_IN',
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Ahmedabad & GIFT City · Served remotely',
    title: 'A cybersecurity company for Ahmedabad and GIFT City',
    highlight: 'Ahmedabad and GIFT City',
    intro:
      'Ahmedabad and Gandhinagar combine GIFT City’s international financial services centre with established pharma, chemicals, textile and engineering industries. As a cybersecurity company for Ahmedabad working remotely from Pune, we test the platforms of IFSC units, brokers and fintechs, and the IT/OT environments of manufacturers.',
    facts: [
      { label: 'Focus', value: 'GIFT City, pharma, manufacturing' },
      { label: 'Finance regulator', value: 'IFSCA (GIFT IFSC)' },
      { label: 'Delivery', value: 'Remote; on-site on request' },
      { label: 'Base', value: 'Pune' },
    ],
  },
  sections: [
    {
      id: 'gift-city',
      eyebrow: 'GIFT City',
      title: 'A cybersecurity company for Ahmedabad’s GIFT IFSC entities',
      body: [
        'GIFT City in Gandhinagar hosts India’s international financial services centre, where banks, fund managers, brokers, insurers and fintechs operate under the International Financial Services Centres Authority (IFSCA). Many of these units are branches or subsidiaries of larger groups, which means security evidence must satisfy IFSCA, the parent group and often overseas regulators at once.',
        'We test trading, banking and fund platforms, and their cloud and network environments, and map evidence to the frameworks each stakeholder expects. Specific IFSCA requirements should be confirmed against IFSCA’s current circulars for your entity type.',
      ],
      glance: [
        { label: 'Regulator', value: 'IFSCA for GIFT IFSC entities' },
        { label: 'Entities', value: 'Bank units, fund managers, brokers, fintech' },
        { label: 'Evidence for', value: 'IFSCA, parent group, overseas regulators' },
        { label: 'Also', value: 'CERT-In and DPDP apply in India' },
      ],
    },
    {
      id: 'ahmedabad-industry',
      eyebrow: 'Industry',
      title: 'Pharma and manufacturing across Gujarat',
      body: [
        'Ahmedabad’s pharma and chemicals companies, and the engineering and textile firms across the Sanand, Changodar and Vatva belts, face ransomware, IP theft and growing customer security demands. We assess IT/OT boundaries, remote access and Active Directory paths, and help with ISO 27001 for export customers.',
      ],
    },
  ],
  regulations: {
    title: 'Rules Ahmedabad and GIFT City clients face',
    intro: 'Confirm IFSCA specifics for your licence.',
    items: [
      { name: 'IFSCA', external: 'https://ifsca.gov.in/', note: 'Unified regulator for financial services in GIFT IFSC; check its circulars for cyber requirements applicable to your entity.', tag: 'Sector rule' },
      reg.sebi('For SEBI regulated entities in the domestic market.', 'Sector rule'),
      reg.certIn('Six-hour incident reporting and 180-day logs.', 'Mandatory'),
      reg.dpdp('Personal data safeguards for Indian data.', 'Mandatory'),
      reg.iso27001('For export customers and group requirements.', 'Customer-driven'),
    ],
  },
  industries: {
    title: 'Sectors we serve in the region',
    intro: 'Finance and industry.',
    items: [
      { title: 'IFSC banking units and funds', body: 'Platform and cloud testing.' },
      { title: 'Brokers and fintech', body: 'Trading apps and APIs.' },
      { title: 'Pharma and chemicals', body: 'IP protection and plant networks.' },
      { title: 'Engineering and textiles', body: 'IT/OT and ransomware readiness.' },
      { title: 'Diamonds and jewellery', body: 'Trading platforms and high-value data.' },
      { title: 'Co-operative banking', body: 'Digital channels and core interfaces.' },
    ],
  },
  services: {
    title: 'Services for Ahmedabad',
    intro: 'Delivered remotely from Pune.',
    items: [
      card(svc.vapt, 'VAPT for financial entities and manufacturers.'),
      card(svc.cloud, 'Cloud platforms for IFSC units.'),
      card(svc.mobile, 'Trading and banking apps.'),
      card(svc.internal, 'Plant and office networks.'),
      card({ href: '/compliance/iso-27001', label: 'ISO 27001 readiness' }, 'For export and group requirements.'),
      card(svc.vciso, 'Security leadership for growing firms.'),
    ],
  },
  faqs: [
    { question: 'Do you have an office in Ahmedabad?', answer: 'No. We are based in Pune and serve Ahmedabad and GIFT City remotely, with visits on request.' },
    { question: 'Do you know IFSCA’s cyber requirements?', answer: 'We work from IFSCA’s published circulars for your entity type and confirm current requirements at scoping. We do not assume rules from other regulators apply.' },
    { question: 'Can you test plants in Sanand or Vatva?', answer: 'Yes, with on-site visits on request and agreed testing windows.' },
    { question: 'Do you quote in INR?', answer: 'Yes. Domestic entities are quoted in INR with GST. For IFSC units we can discuss the appropriate currency.' },
  ],
  related: [
    { label: 'Other cities', links: without(indiaCities, '/locations/ahmedabad') },
    { label: 'For Ahmedabad', links: [{ href: '/industries/stockbrokers-amcs', label: 'Stockbrokers & AMCs' }, { href: '/industries/manufacturing-ot', label: 'Manufacturing & OT' }, { href: '/industries/fintech', label: 'Fintech' }] },
  ],
  references: [
    { name: 'IFSCA — International Financial Services Centres Authority', href: 'https://ifsca.gov.in/' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Secure your platforms from',
    highlight: 'GIFT City',
    suffix: ' to the plant floor.',
    description: 'Tell us your entity type and systems. You get a scoped plan and fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - IFSCA is the unified regulator for financial products, services and institutions in IFSCs in India (IFSCA Act
 *   2019; ifsca.gov.in). No specific IFSCA cyber circular is cited because none was verified; the page tells readers
 *   to confirm against IFSCA circulars.
 * - CERT-In / DPDP / SEBI: see src/data/compliance/*.ts. Place names only; no statistics; no office claimed.
 */
