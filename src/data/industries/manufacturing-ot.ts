import type { IndustryContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const manufacturingOt: IndustryContent = {
  path: '/industries/manufacturing-ot',
  keyword: 'OT security assessment',
  name: 'Manufacturing & OT',
  meta: {
    title: 'OT Security Assessment | Manufacturing & ICS | Zenforce',
    description: 'OT security assessment for manufacturers: IT/OT segmentation tests, remote-access review and ransomware paths to the plant floor, aligned to IEC 62443.',
  },
  contactService: 'Network pentest',
  hero: {
    eyebrow: 'Industries · Manufacturing & OT',
    title: 'An OT security assessment that keeps the plant running',
    highlight: 'keeps the plant running',
    intro:
      'Most attacks on manufacturers start in IT and reach the plant floor through flat networks, shared credentials and vendor remote access. Our OT security assessment maps those paths safely, tests the boundary between IT and OT, and gives engineering and IT a shared plan aligned to IEC 62443 and NIST CSF 2.0, without touching live control logic.',
    facts: [
      { label: 'Top risk', value: 'Ransomware via IT' },
      { label: 'Key control', value: 'IT/OT segmentation' },
      { label: 'Standards', value: 'IEC 62443, NIST CSF' },
      { label: 'On-site', value: 'Pune and Chakan belt' },
    ],
  },
  overview: {
    title: 'Why an OT security assessment starts in IT',
    body: [
      'Manufacturing networks were designed for uptime, not security. PLCs, HMIs, SCADA servers and engineering workstations often run legacy software, share credentials and sit on networks that connect directly to corporate IT for reporting and remote support. When ransomware hits the corporate network, it can spread to the plant or force a precautionary shutdown.',
      'Testing OT needs care. Active scanning can crash fragile devices, so our assessments rely on architecture review, passive discovery, configuration analysis and active testing only where agreed with engineering. The focus is on the paths an attacker would use to reach OT from IT, the internet or a vendor connection.',
      'Pune’s Chakan, Talegaon, Ranjangaon and Pimpri-Chinchwad belts host automotive, engineering and process manufacturers, many supplying global OEMs that now ask suppliers for security evidence. Our Pune base lets us work on-site when assessments need physical access.',
    ],
    glance: [
      { label: 'Scope', value: 'IT/OT boundary, remote access, Level 3 systems, AD' },
      { label: 'Method', value: 'Passive first; active testing only by agreement' },
      { label: 'Frameworks', value: 'ISA/IEC 62443, NIST CSF 2.0' },
      { label: 'Delivery', value: 'On-site in Pune region; remote elsewhere' },
    ],
  },
  regulations: {
    title: 'Standards and rules for manufacturers',
    intro: 'Mostly standards and customer requirements, plus Indian law.',
    items: [
      reg.iec62443('Series of standards for industrial automation and control system security; used to structure zones, conduits and security levels.', 'Voluntary'),
      reg.nist('Outcome framework that covers IT and OT; useful for board reporting and global OEM customers.', 'Voluntary'),
      reg.iso27001('Often required by global OEM and enterprise customers in supplier assessments.', 'Customer-driven'),
      reg.certIn('Six-hour incident reporting and 180-day log retention in India.', 'Mandatory'),
      reg.dpdp('Employee and customer personal data needs reasonable security safeguards.', 'Mandatory'),
    ],
  },
  attackPaths: {
    title: 'How attackers reach the plant floor',
    intro: 'The paths we test in manufacturing environments.',
    paths: [
      { title: 'Exposed RDP to domain admin', steps: ['Find internet-facing RDP with a reused password', 'Kerberoast a service account', 'Gain domain admin across IT and OT'], impact: 'Plant-wide ransomware risk' },
      { title: 'Vendor remote access', steps: ['Compromise a vendor’s always-on remote tool', 'Land on an engineering workstation', 'Reach PLC programming software'], impact: 'Process manipulation risk' },
      { title: 'Flat network pivot', steps: ['Phish an office user', 'Scan from IT into OT subnets', 'Reach HMIs with default credentials'], impact: 'Production stoppage' },
    ],
  },
  priorities: {
    title: 'What manufacturers should assess first',
    intro: 'Highest-impact, lowest-risk starting points.',
    items: [
      { title: 'Internet exposure', body: 'RDP, VPN and remote tools on the perimeter.' },
      { title: 'IT/OT boundary', body: 'Firewalls, DMZ and allowed flows.' },
      { title: 'Active Directory', body: 'Shared domains and privileged paths.' },
      { title: 'Vendor remote access', body: 'Always-on tools and shared accounts.' },
      { title: 'Engineering workstations', body: 'Hardening and access to control software.' },
      { title: 'Backups and recovery', body: 'Offline copies of PLC logic and configurations.' },
    ],
  },
  services: {
    title: 'Recommended services for manufacturers',
    intro: 'Usually combined into one IT/OT engagement.',
    items: [
      card(svc.external, 'Perimeter and remote-access exposure.'),
      card(svc.internal, 'AD and IT-to-OT attack paths.'),
      card(svc.network, 'Segmentation and firewall rule testing.'),
      card({ href: '/compliance/nist-csf', label: 'NIST CSF 2.0 assessment' }, 'Current and target profiles covering IT and OT.'),
      card({ href: '/compliance/iso-27001', label: 'ISO 27001 certification readiness' }, 'For OEM supplier requirements.'),
      card(svc.vciso, 'Ongoing security leadership for growing manufacturers.'),
    ],
  },
  caseStudy: cases.puneOt,
  faqs: [
    { question: 'Will testing disrupt production?', answer: 'No live control logic is touched. We start with passive and configuration-based methods and only run active tests in OT where engineering agrees, typically during planned downtime.' },
    { question: 'Do you follow IEC 62443?', answer: 'We use ISA/IEC 62443 concepts such as zones, conduits and security levels to structure findings and recommendations.' },
    { question: 'Can you come on-site?', answer: 'Yes. We are based in Pune and can work on-site in Chakan, Talegaon, Ranjangaon and Pimpri-Chinchwad. Elsewhere in India on-site work is available on request.' },
    { question: 'Our OEM customer sent a security questionnaire. Can you help?', answer: 'Yes. We help answer it accurately and close the gaps it exposes, often with ISO 27001 or a NIST CSF profile.' },
  ],
  posts: [posts.internalVsExternal, posts.whatIsVapt, posts.iso27001India],
  references: [
    { name: 'ISA — ISA/IEC 62443 series of standards', href: 'https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards' },
    { name: 'NIST — CSF 2.0 (CSWP 29)', href: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Find the path to your plant before',
    highlight: 'ransomware',
    suffix: ' does.',
    description: 'Tell us about your sites and networks. You get a safe assessment plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - ISA/IEC 62443 series overview (ISA): zones/conduits/security levels concepts.
 *   https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards
 * - NIST CSF 2.0 applies to all organisations incl. OT. https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
 * - CERT-In Directions 28.04.2022. Industrial belts named are well-known Pune-region MIDC areas (no statistics claimed).
 */
