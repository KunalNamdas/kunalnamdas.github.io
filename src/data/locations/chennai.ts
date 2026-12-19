import type { LocationContent } from '../landing-types'
import { cases } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from '../industries/_regs'
import { indiaCities, without } from './_common'

export const chennai: LocationContent = {
  path: '/locations/chennai',
  keyword: 'cybersecurity company for Chennai',
  kind: 'india-city',
  place: 'Chennai',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Chennai', path: '/locations/chennai' },
  ],
  meta: {
    title: 'Cybersecurity Company for Chennai | IT/OT & VAPT | Zenforce',
    description: 'A cybersecurity company for Chennai, working remotely: automotive and plant IT/OT testing, SaaS pentests along OMR, and BFSI VAPT with regulator evidence.',
  },
  locale: 'en_IN',
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Chennai · Served remotely',
    title: 'A cybersecurity company for Chennai’s plants, products and banks',
    highlight: 'plants, products and banks',
    intro:
      'Chennai is an automotive and manufacturing hub, a home for SaaS companies along OMR, and a base for BFSI operations and insurers. As a cybersecurity company for Chennai working remotely from Pune, we bring the same IT/OT experience we use in Pune’s Chakan belt, plus SaaS and regulated-finance testing.',
    facts: [
      { label: 'Focus', value: 'Manufacturing, SaaS, BFSI' },
      { label: 'OT', value: 'IEC 62443-aligned' },
      { label: 'Delivery', value: 'Remote; on-site on request' },
      { label: 'Base', value: 'Pune' },
    ],
  },
  sections: [
    {
      id: 'chennai-mfg',
      eyebrow: 'Manufacturing',
      title: 'A cybersecurity company for Chennai’s manufacturing corridor',
      body: [
        'The Sriperumbudur, Oragadam and Ambattur belts host automotive, electronics and engineering plants, many supplying global OEMs. Their risk profile is familiar to us from Pune: flat IT/OT networks, vendor remote access and ransomware that crosses from office systems to production. We assess the boundary safely, starting with architecture and passive methods.',
        'OEM customers increasingly send suppliers security questionnaires. We help answer them honestly and close the gaps they reveal.',
      ],
      glance: [
        { label: 'Industrial belts', value: 'Sriperumbudur, Oragadam, Ambattur' },
        { label: 'Tech corridor', value: 'OMR, Guindy, Tidel Park' },
        { label: 'Common asks', value: 'IT/OT segmentation, OEM questionnaires, SaaS pentests' },
        { label: 'On-site', value: 'Plant visits on request' },
      ],
    },
    {
      id: 'chennai-tech',
      eyebrow: 'SaaS & BFSI',
      title: 'SaaS and financial services testing',
      body: [
        'Chennai’s SaaS companies sell to global customers and need SOC 2 and ISO 27001 evidence. BFSI operations centres and insurers need testing aligned to RBI and IRDAI requirements. We run both remotely, with reports structured for the right audience.',
      ],
    },
  ],
  regulations: {
    title: 'Frameworks Chennai clients face',
    intro: 'Depends on sector.',
    items: [
      reg.iec62443('Structure for industrial control system security.', 'Voluntary'),
      reg.iso27001('Required by OEMs and global SaaS buyers.', 'Customer-driven'),
      reg.soc2('For SaaS selling to US enterprises.', 'Customer-driven'),
      reg.irdai('For insurers and intermediaries.', 'Sector rule'),
      reg.certIn('Six-hour incident reporting and 180-day logs.', 'Mandatory'),
    ],
  },
  industries: {
    title: 'Chennai sectors we serve',
    intro: 'Manufacturing to SaaS.',
    items: [
      { title: 'Automotive and auto components', body: 'IT/OT boundary and supplier requirements.' },
      { title: 'Electronics manufacturing', body: 'Plant networks and remote access.' },
      { title: 'SaaS', body: 'Global products from OMR.' },
      { title: 'Insurance', body: 'IRDAI 2026 readiness.' },
      { title: 'BFSI operations', body: 'Back-office and technology centres.' },
      { title: 'Logistics and ports', body: 'Operational technology and tracking platforms.' },
    ],
  },
  services: {
    title: 'Services for Chennai',
    intro: 'Remote, with plant visits on request.',
    items: [
      card({ href: '/industries/manufacturing-ot', label: 'OT security assessment' }, 'IT/OT boundary and ransomware paths.'),
      card(svc.internal, 'Plant and office networks.'),
      card(svc.web, 'SaaS application testing.'),
      card({ href: '/compliance/iso-27001', label: 'ISO 27001 readiness' }, 'For OEM and customer demands.'),
      card(svc.vapt, 'Regulated VAPT for BFSI and insurance.'),
      card(svc.external, 'Perimeter and remote access.'),
    ],
  },
  caseStudy: cases.puneOt,
  faqs: [
    { question: 'Do you have an office in Chennai?', answer: 'No. We are based in Pune and serve Chennai remotely, with plant and office visits on request.' },
    { question: 'Can you assess our plant without disrupting production?', answer: 'Yes. We start with architecture review and passive methods; active testing is agreed with engineering and scheduled in maintenance windows.' },
    { question: 'Can you help with an OEM security questionnaire?', answer: 'Yes. We help answer accurately and close the gaps it exposes.' },
    { question: 'Do you serve insurers in Chennai?', answer: 'Yes, with IRDAI 2026 guideline readiness and VAPT.' },
  ],
  related: [
    { label: 'Other cities', links: without(indiaCities, '/locations/chennai') },
    { label: 'For Chennai', links: [{ href: '/industries/manufacturing-ot', label: 'Manufacturing & OT' }, { href: '/industries/saas', label: 'SaaS' }, { href: '/industries/insurance', label: 'Insurance' }] },
  ],
  references: [
    { name: 'ISA — ISA/IEC 62443 series', href: 'https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards' },
    { name: 'IRDAI — Guidelines', href: 'https://irdai.gov.in/guidelines' },
  ],
  cta: {
    title: 'Keep the line running and the data',
    highlight: 'safe',
    suffix: '.',
    description: 'Tell us about your plants, products or platforms. You get a scoped plan and fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/industries/manufacturing-ot.ts (ISA/IEC 62443), compliance/irdai.ts,
 * iso-27001.ts, soc-2.ts, cert-in.ts. Place names only; no statistics; no office claimed.
 */
