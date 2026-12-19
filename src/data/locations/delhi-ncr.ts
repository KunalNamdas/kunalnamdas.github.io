import type { LocationContent } from '../landing-types'
import { cases } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from '../industries/_regs'
import { indiaCities, without } from './_common'

export const delhiNcr: LocationContent = {
  path: '/locations/delhi-ncr',
  keyword: 'cybersecurity services in Delhi NCR',
  kind: 'india-city',
  place: 'Delhi NCR',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Delhi NCR', path: '/locations/delhi-ncr' },
  ],
  meta: {
    title: 'Cybersecurity Services in Delhi NCR | VAPT | Zenforce',
    description: 'Cybersecurity services in Delhi NCR for government, PSUs, e-commerce and fintech in Gurugram and Noida: VAPT and CERT-In audit readiness, delivered remotely.',
  },
  locale: 'en_IN',
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Delhi NCR · Served remotely',
    title: 'Cybersecurity services in Delhi NCR, from ministries to marketplaces',
    highlight: 'ministries to marketplaces',
    intro:
      'Delhi NCR mixes central government and PSUs with Gurugram’s fintech and e-commerce companies and Noida’s IT and product firms. Our cybersecurity services in Delhi NCR reflect that range: pre-audit VAPT and CERT-In readiness for public-sector systems, and logic-focused app and API testing for consumer platforms. We work remotely from Pune and travel on request.',
    facts: [
      { label: 'Public sector', value: 'CERT-In audit readiness' },
      { label: 'Private sector', value: 'Fintech, e-commerce, SaaS' },
      { label: 'Delivery', value: 'Remote; on-site on request' },
      { label: 'Base', value: 'Pune' },
    ],
  },
  sections: [
    {
      id: 'ncr-public',
      eyebrow: 'Government & PSU',
      title: 'Cybersecurity services in Delhi NCR for the public sector',
      body: [
        'Ministries, departments, PSUs and their system integrators run citizen portals and internal systems that face constant attack. CERT-In’s Directions apply to government organisations, and CERT-In’s July 2025 audit policy guidelines set expectations for annual audits by empanelled organisations.',
        'We focus on what happens before that formal audit: discovering every exposed asset, testing citizen portals and admin panels, improving logging and incident processes, and helping vendors fix issues so the empanelled audit goes smoothly.',
      ],
      glance: [
        { label: 'Public sector', value: 'Ministries, departments, PSUs, SIs' },
        { label: 'Rules', value: 'CERT-In Directions and audit guidelines' },
        { label: 'Our role', value: 'Readiness and pre-audit VAPT' },
        { label: 'Note', value: 'Formal audits by empanelled auditors' },
      ],
    },
    {
      id: 'ncr-private',
      eyebrow: 'Gurugram & Noida',
      title: 'Testing for consumer platforms and fintech',
      body: [
        'Gurugram’s Cyber City and Golf Course Road corridor and Noida’s sectors are home to e-commerce, travel, fintech and SaaS companies with high-traffic consumer apps. Their biggest risks are business-logic abuse, account takeover and API data exposure, plus PCI DSS obligations around payment pages.',
        'We test these flows manually and explain impact in business terms, from coupon abuse to mass data exposure.',
      ],
    },
  ],
  regulations: {
    title: 'Rules Delhi NCR clients face',
    intro: 'Public and private sector.',
    items: [
      reg.certIn('Applies to government and private organisations; annual audits under the 2025 guidelines.', 'Mandatory'),
      reg.nciipc('For systems designated as critical information infrastructure.', 'If applicable'),
      reg.dpdp('Citizen and customer personal data safeguards.', 'Mandatory'),
      reg.pci('Payment-page scripts and card data for e-commerce and fintech.', 'If applicable'),
      reg.rbi('For NBFCs and fintech partners of regulated entities.', 'Sector rule'),
    ],
  },
  industries: {
    title: 'Delhi NCR sectors we serve',
    intro: 'A broad mix.',
    items: [
      { title: 'Government and PSUs', body: 'Pre-audit VAPT and readiness.' },
      { title: 'System integrators', body: 'Security acceptance of delivered systems.' },
      { title: 'E-commerce and travel', body: 'Checkout logic, ATO and APIs.' },
      { title: 'Fintech and NBFCs', body: 'Lending and payment platforms.' },
      { title: 'IT and SaaS in Noida', body: 'Product and services companies.' },
      { title: 'Telecom and media', body: 'Customer platforms and APIs.' },
    ],
  },
  services: {
    title: 'Services for Delhi NCR',
    intro: 'Delivered remotely from Pune.',
    items: [
      card({ href: '/compliance/cert-in', label: 'CERT-In compliance' }, 'Logging, reporting and audit readiness.'),
      card(svc.web, 'Citizen portals and consumer apps.'),
      card(svc.api, 'Marketplace, travel and fintech APIs.'),
      card(svc.external, 'Asset discovery and perimeter testing.'),
      card(svc.code, 'Secure review of SI-delivered applications.'),
      card({ href: '/compliance/pci-dss', label: 'PCI DSS compliance' }, 'Payment-page controls for v4.'),
    ],
  },
  caseStudy: cases.checkout,
  faqs: [
    { question: 'Do you have an office in Delhi?', answer: 'No. We are based in Pune and serve Delhi NCR remotely, travelling on-site on request.' },
    { question: 'Can you do CERT-In empanelled audits?', answer: 'We do not claim empanelment unless shown on our credentials page. We prepare systems for empanelled audits and coordinate with your chosen auditor.' },
    { question: 'Do you work with system integrators?', answer: 'Yes. We test SI-delivered systems before go-live and support remediation.' },
    { question: 'Do you test e-commerce checkout logic?', answer: 'Yes, including coupons, pricing, refunds and payment-page scripts.' },
  ],
  related: [
    { label: 'Other cities', links: without(indiaCities, '/locations/delhi-ncr') },
    { label: 'For Delhi NCR', links: [{ href: '/industries/government-psu', label: 'Government & PSU' }, { href: '/industries/e-commerce', label: 'E-commerce' }, { href: '/industries/fintech', label: 'Fintech' }] },
  ],
  references: [
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
    { name: 'CERT-In — Audit Policy Guidelines', href: 'https://www.cert-in.org.in/PDF/Comprehensive_Cyber_Security_Audit_Policy_Guidelines.pdf' },
    { name: 'NCIIPC', href: 'https://nciipc.gov.in/' },
  ],
  cta: {
    title: 'Get ready before the',
    highlight: 'audit',
    suffix: '.',
    description: 'Tell us about your systems and deadlines. You get a scoped plan and fixed INR quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/cert-in.ts (Directions; CISG-2025-02 audit guidelines),
 * industries/government-psu.ts (NCIIPC s.70A), pci-dss.ts, rbi.ts. Place names only; no office claimed.
 */
