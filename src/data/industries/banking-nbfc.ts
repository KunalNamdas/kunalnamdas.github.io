import type { IndustryContent } from '../landing-types'
import { posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const bankingNbfc: IndustryContent = {
  path: '/industries/banking-nbfc',
  keyword: 'cybersecurity for NBFCs',
  name: 'Banking & NBFC',
  meta: {
    title: 'Cybersecurity for NBFCs & Banks | RBI VA/PT | Zenforce',
    description: 'Cybersecurity for NBFCs and banks: RBI-aligned six-monthly VA and annual PT, digital lending app testing, IS audit readiness and third-party partner reviews.',
  },
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Industries · Banking & NBFC',
    title: 'Cybersecurity for NBFCs and banks, on RBI’s cadence',
    highlight: 'on RBI’s cadence',
    intro:
      'RBI expects regulated entities to test critical, customer-facing systems every six months for vulnerabilities and every year with penetration testing. Cybersecurity for NBFCs and banks is about meeting that cadence with testing that finds real issues, closing them before the next cycle, and showing IS auditors and inspectors a clean trail of evidence.',
    facts: [
      { label: 'VA', value: 'Every 6 months' },
      { label: 'PT', value: 'Every 12 months' },
      { label: 'NBFC rule', value: 'RBI MD 2023' },
      { label: 'Banks', value: '2026 directions' },
    ],
  },
  overview: {
    title: 'Why cybersecurity for NBFCs and banks is hard',
    body: [
      'Banks and NBFCs run a mix of decades-old core systems and fast-moving digital channels. Loan origination and management systems, core banking, internet and mobile banking, collection apps, co-lending integrations and a growing list of fintech partners all connect to the same customer data. Attackers look for the weakest of those connections.',
      'Regulation is detailed and getting stricter. NBFCs in the Middle Layer and above follow RBI’s 2023 Master Direction on IT governance, risk, controls and assurance, which requires six-monthly vulnerability assessment and annual penetration testing for critical systems and DMZ systems with customer interfaces. Commercial banks moved in July 2026 to a new consolidated cybersecurity and technology risk direction. Both expect incident reporting to RBI and CERT-In, independent testers and tracked closure.',
      'The practical challenge is repeat findings. Inspectors notice when the same weaknesses appear cycle after cycle. We focus on root causes, retest quickly, and give your IT and risk teams a tracker they can take to the IT strategy committee.',
    ],
    glance: [
      { label: 'Critical systems', value: 'Core, LOS/LMS, internet & mobile banking, payment interfaces' },
      { label: 'Cadence', value: 'VA 6-monthly, PT annually' },
      { label: 'Reporting', value: 'Incidents to RBI and CERT-In' },
      { label: 'Common gap', value: 'Fintech partner integrations' },
    ],
  },
  regulations: {
    title: 'Regulations for banks and NBFCs',
    intro: 'The instruments that apply depend on your licence type and layer.',
    items: [
      reg.rbi('NBFCs (Middle, Upper, Top Layers) and AIFIs follow the 2023 Master Direction; commercial banks the 2026 Cybersecurity, Technology directions. Both set VA every six months and PT every 12 months.', 'Sector rule'),
      reg.certIn('Six-hour incident reporting and 180-day log retention in India.', 'Mandatory'),
      reg.dpdp('Borrower and depositor personal data needs reasonable security safeguards and breach intimation.', 'Mandatory'),
      reg.pci('Card-issuing banks and NBFCs with card programmes must meet PCI DSS for cardholder data environments.', 'If applicable'),
      reg.iso27001('Common baseline for an ISMS; often referenced in board-approved policies.', 'Voluntary'),
    ],
  },
  attackPaths: {
    title: 'Attack paths we test in banks and NBFCs',
    intro: 'Where real compromises start.',
    paths: [
      { title: 'Digital lending API exposure', steps: ['Register as a borrower in the app', 'Enumerate loan account IDs in the API', 'Read other borrowers’ loan and KYC data'], impact: 'Mass data exposure and RBI reporting' },
      { title: 'Collection app to internal network', steps: ['Compromise a field-agent device or account', 'Reach internal APIs over VPN', 'Pivot to LMS administration'], impact: 'Tampering with loan records' },
      { title: 'Phish to core access', steps: ['Phish a branch or operations user', 'Escalate via weak Active Directory hygiene', 'Reach core banking jump hosts'], impact: 'Fraudulent transactions and outage risk' },
    ],
  },
  priorities: {
    title: 'What to test first',
    intro: 'Aligned to RBI’s focus on critical and customer-facing systems.',
    items: [
      { title: 'Customer-facing apps and APIs', body: 'Mobile banking, lending apps and portals.' },
      { title: 'DMZ and perimeter', body: 'Everything internet-facing, including forgotten hosts.' },
      { title: 'LOS/LMS and core interfaces', body: 'Authorisation and integration security.' },
      { title: 'Active Directory', body: 'Paths from a branch user to domain admin.' },
      { title: 'Fintech and co-lending partners', body: 'APIs and data shared with partners.' },
      { title: 'Cloud workloads', body: 'Identity and data exposure in cloud-hosted channels.' },
    ],
  },
  services: {
    title: 'Recommended services for banks and NBFCs',
    intro: 'Scoped to match RBI cadence and audit expectations.',
    items: [
      card(svc.vapt, 'Six-monthly VA and annual PT across critical and DMZ systems.'),
      card(svc.api, 'Lending, banking and partner API testing.'),
      card(svc.internal, 'Branch-to-core and Active Directory attack paths.'),
      card(svc.redteam, 'Objective-based simulation for mature banks.'),
      card({ href: '/compliance/rbi', label: 'RBI cyber security audit readiness' }, 'Governance gaps and audit evidence.'),
      card(svc.vendor, 'Oversight of fintech and IT outsourcing partners.'),
    ],
  },
  faqs: [
    { question: 'Which RBI rules apply to our NBFC?', answer: 'NBFCs in the Middle, Upper and Top Layers follow the 2023 Master Direction on IT Governance, Risk, Controls and Assurance Practices. Base Layer NBFCs are outside its scope but should still manage IT risk.' },
    { question: 'How often must banks and NBFCs do VAPT?', answer: 'Vulnerability assessment at least every six months and penetration testing at least every 12 months for critical systems and DMZ systems with customer interfaces.' },
    { question: 'What changed for banks in 2026?', answer: 'RBI issued consolidated Commercial Banks – Cybersecurity, Technology: Risk, Resilience and Assurance Framework Directions on 31 July 2026, effective immediately, for commercial banks excluding SFBs, payments banks and LABs.' },
    { question: 'Do you test co-lending and fintech partner integrations?', answer: 'Yes. We test your side of partner APIs and can assess partners where contracts allow.' },
    { question: 'Can you support our IS auditors?', answer: 'Yes. Our reports cite the applicable RBI instrument and include closure evidence for auditors.' },
  ],
  posts: [posts.whatIsVapt, posts.internalVsExternal, posts.apiChecklist],
  references: [
    { name: 'RBI — Master Direction on IT Governance (2023)', href: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562' },
    { name: 'RBI — Commercial Banks Cybersecurity, Technology Directions, 2026', href: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13643&Mode=0' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Stop seeing the same findings every',
    highlight: 'cycle',
    suffix: '.',
    description: 'Tell us your licence type and critical systems. You get a VA/PT calendar and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/rbi.ts and cert-in.ts.
 * - RBI MD RBI/2023-24/107 (7 Nov 2023, effective 1 Apr 2024). https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562
 * - RBI/DoS/2026-27/410 (31 July 2026). https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13643&Mode=0
 * - CERT-In Directions 28.04.2022. https://www.cert-in.org.in/Directions70B.jsp
 */
