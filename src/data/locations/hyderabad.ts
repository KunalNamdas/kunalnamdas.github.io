import type { LocationContent } from '../landing-types'
import { cases } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from '../industries/_regs'
import { indiaCities, without } from './_common'

export const hyderabad: LocationContent = {
  path: '/locations/hyderabad',
  keyword: 'VAPT company for Hyderabad',
  kind: 'india-city',
  place: 'Hyderabad',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Hyderabad', path: '/locations/hyderabad' },
  ],
  meta: {
    title: 'VAPT Company for Hyderabad GCCs & Pharma | Zenforce',
    description: 'A VAPT company for Hyderabad’s GCCs, pharma and life-sciences firms, working remotely: app and cloud testing with HIPAA, GDPR and ISO 27001 evidence.',
  },
  locale: 'en_IN',
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Hyderabad · Served remotely',
    title: 'A VAPT company for Hyderabad’s GCCs and life sciences',
    highlight: 'GCCs and life sciences',
    intro:
      'Hyderabad combines large global capability centres in HITEC City and the Financial District with one of India’s biggest pharma and life-sciences clusters. As a VAPT company for Hyderabad working remotely from Pune, we test the applications, cloud environments and data flows that hold clinical, patient and corporate data, with evidence for HIPAA, GDPR and ISO 27001.',
    facts: [
      { label: 'Focus', value: 'GCCs, pharma, health-tech' },
      { label: 'Evidence', value: 'HIPAA, GDPR, ISO 27001' },
      { label: 'Delivery', value: 'Remote from Pune' },
      { label: 'On-site', value: 'On request' },
    ],
  },
  sections: [
    {
      id: 'hyd-gcc',
      eyebrow: 'GCCs',
      title: 'A VAPT company for Hyderabad’s global capability centres',
      body: [
        'GCCs in HITEC City, Gachibowli and the Financial District build and run systems for parent companies abroad. Their VAPT has to follow the parent’s standards, satisfy global auditors and fit release cycles set by teams in other time zones. We align with parent methodologies and report formats, and schedule around overlapping working hours.',
        'Common scopes include internal platforms, customer-facing apps maintained from India, cloud accounts and the identity integrations that connect India teams to global systems.',
      ],
      glance: [
        { label: 'Districts', value: 'HITEC City, Gachibowli, Financial District, Genome Valley' },
        { label: 'Common asks', value: 'Parent-standard VAPT, cloud, identity' },
        { label: 'Frameworks', value: 'ISO 27001, SOC 2, HIPAA, GDPR' },
        { label: 'Delivery', value: 'Remote; on-site on request' },
      ],
    },
    {
      id: 'hyd-pharma',
      eyebrow: 'Pharma & life sciences',
      title: 'Protecting clinical and research data',
      body: [
        'Pharma, biotech and clinical research organisations hold intellectual property and, often, patient data from trials run for global sponsors. That brings HIPAA obligations for US data and GDPR for EU data, alongside DPDP for Indian participants. We test research portals, data platforms and lab-network boundaries, and give sponsors evidence they accept.',
      ],
    },
  ],
  regulations: {
    title: 'Frameworks Hyderabad clients face',
    intro: 'Global requirements often outweigh local ones.',
    items: [
      reg.hipaa('For US patient and trial data handled under business associate agreements.', 'If applicable'),
      reg.gdpr('For EU participant and employee data.', 'If applicable'),
      reg.iso27001('Widely required for GCCs and pharma service providers.', 'Customer-driven'),
      reg.dpdp('For Indian personal data, including trial participants and employees.', 'Mandatory'),
      reg.certIn('Six-hour incident reporting and 180-day logs.', 'Mandatory'),
    ],
  },
  industries: {
    title: 'Hyderabad sectors we serve',
    intro: 'Global work done from India.',
    items: [
      { title: 'Global capability centres', body: 'Parent-standard testing and evidence.' },
      { title: 'Pharma and biotech', body: 'Research data and IP protection.' },
      { title: 'Clinical research', body: 'Trial platforms and sponsor evidence.' },
      { title: 'Health-tech', body: 'Patient platforms and HIPAA work.' },
      { title: 'SaaS', body: 'Products sold globally.' },
      { title: 'BFSI operations', body: 'Back-office and technology centres.' },
    ],
  },
  services: {
    title: 'Services for Hyderabad',
    intro: 'Delivered remotely from Pune.',
    items: [
      card(svc.vapt, 'Parent-aligned VAPT for GCCs.'),
      card(svc.cloud, 'Cloud accounts and identity.'),
      card(svc.web, 'Research portals and internal apps.'),
      card({ href: '/compliance/hipaa', label: 'HIPAA compliance consultant' }, 'Risk analysis and safeguards.'),
      card({ href: '/compliance/gdpr', label: 'GDPR compliance consultant' }, 'Article 32 testing and breach readiness.'),
      card(svc.internal, 'Lab and office network testing.'),
    ],
  },
  caseStudy: cases.healthS3,
  faqs: [
    { question: 'Do you have an office in Hyderabad?', answer: 'No. We serve Hyderabad remotely from Pune and travel on-site on request.' },
    { question: 'Can you follow our parent company’s pentest standard?', answer: 'Yes. We align with parent methodologies, severity scales and report templates.' },
    { question: 'Do you handle HIPAA for clinical data?', answer: 'Yes, including risk analysis, safeguards and testing for business associates.' },
    { question: 'Can you test lab networks?', answer: 'Yes, carefully, with agreed exclusions for instruments and scheduled windows.' },
  ],
  related: [
    { label: 'Other cities', links: without(indiaCities, '/locations/hyderabad') },
    { label: 'For Hyderabad', links: [{ href: '/industries/healthcare', label: 'Healthcare cybersecurity' }, { href: '/compliance/hipaa', label: 'HIPAA' }, { href: '/compliance/gdpr', label: 'GDPR' }] },
  ],
  references: [
    { name: 'HHS — HIPAA Security Rule', href: 'https://www.hhs.gov/hipaa/for-professionals/security/index.html' },
    { name: 'EUR-Lex — GDPR', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679' },
  ],
  cta: {
    title: 'Give your sponsors and parent company',
    highlight: 'proof',
    suffix: '.',
    description: 'Tell us your scope and who needs the evidence. You get a scoped plan and fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/hipaa.ts, gdpr.ts, iso-27001.ts, dpdp-act.ts, cert-in.ts.
 * Place names only (HITEC City, Gachibowli, Financial District, Genome Valley); no statistics; no office claimed.
 */
