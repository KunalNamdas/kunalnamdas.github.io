import type { LocationContent } from '../landing-types'
import { cases } from '../link-index'
import { card, svc } from '../compliance/_links'

export const uaeVapt: LocationContent = {
  path: '/locations/uae/vapt',
  keyword: 'VAPT services in UAE',
  kind: 'service-city',
  place: 'UAE',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'UAE', path: '/locations/uae' },
    { name: 'VAPT', path: '/locations/uae/vapt' },
  ],
  meta: {
    title: 'VAPT Services in UAE | Dubai & Abu Dhabi | Zenforce',
    description: 'VAPT services in UAE delivered from India during Gulf business hours: web, API, mobile and cloud testing with evidence for UAE IA, Dubai ISR and ADHICS.',
  },
  locale: 'en_AE',
  contactService: 'VAPT (multiple assets)',
  zone: { label: 'GST', offsetMinutes: 240 },
  hero: {
    eyebrow: 'UAE · VAPT',
    title: 'VAPT services in UAE, delivered during your business day',
    highlight: 'during your business day',
    intro:
      'Our VAPT services in UAE combine vulnerability assessment with manual penetration testing of web apps, APIs, mobile apps, cloud and external networks. Testing runs from India during Gulf business hours, critical issues are reported the same day, and reports are structured as evidence for the UAE IA Standard, Dubai ISR, ADHICS or ISO 27001.',
    facts: [
      { label: 'Hours', value: 'Overlaps Gulf workday' },
      { label: 'Evidence for', value: 'UAE IA, ISR, ADHICS, ISO' },
      { label: 'Retest', value: 'Included' },
      { label: 'Quote', value: 'AED or USD' },
    ],
  },
  sections: [
    {
      id: 'uae-vapt-why',
      eyebrow: 'Why VAPT in the UAE',
      title: 'Where demand for VAPT services in UAE comes from',
      body: [
        'In the UAE, VAPT requests usually come from a framework or a customer. Entities in scope of the UAE Information Assurance Standard need technical evidence for its vulnerability and testing controls. Dubai Government entities and their suppliers work to DESC’s Information Security Regulation. Abu Dhabi healthcare providers prepare for ADHICS audits. Banks, fintechs and SaaS vendors face customer and regulator questionnaires that ask for recent penetration tests.',
        'We scope VAPT around the framework you are answering to, so the report maps findings to the controls your auditor will check.',
      ],
      glance: [
        { label: 'Common triggers', value: 'IA Standard, DESC ISR, ADHICS audit, tenders' },
        { label: 'Assets', value: 'Web, API, mobile, cloud, external network' },
        { label: 'Internal tests', value: 'On-site in Dubai/Abu Dhabi on request' },
        { label: 'Language', value: 'Reports in English' },
      ],
    },
    {
      id: 'uae-vapt-remote',
      eyebrow: 'Remote delivery',
      title: 'Remote VAPT that feels local',
      body: [
        'With IST only 90 minutes ahead of the UAE, our testers work while your team is online. We agree test windows that avoid peak business hours, notify you immediately of anything critical, and run the readout in your morning.',
        'For internal networks we can ship a pre-configured test device, use a secure jump host you provide, or travel to Dubai or Abu Dhabi.',
      ],
    },
  ],
  process: {
    title: 'UAE VAPT process',
    intro: 'Designed around Gulf working hours.',
    items: [
      { title: 'Scope & framework mapping', body: 'Assets and the UAE controls the report must evidence.' },
      { title: 'Vulnerability assessment', body: 'Authenticated scanning, validated results.' },
      { title: 'Penetration testing', body: 'Manual exploitation in agreed windows.' },
      { title: 'Report & readout', body: 'Findings mapped to controls; video readout.' },
      { title: 'Retest', body: 'Retest letter for your auditor.' },
    ],
  },
  services: {
    title: 'VAPT scopes for UAE clients',
    intro: 'Combine as needed.',
    items: [
      card(svc.web, 'Portals, e-services and booking platforms.'),
      card(svc.api, 'Banking, fintech and partner APIs.'),
      card(svc.mobile, 'Consumer and government apps.'),
      card(svc.cloud, 'Cloud environments, including regional data centres.'),
      card(svc.external, 'Internet-facing infrastructure.'),
      card(svc.internal, 'Internal networks via device, jump host or on-site visit.'),
    ],
  },
  caseStudy: cases.checkout,
  faqs: [
    { question: 'Can VAPT for UAE companies be done from India?', answer: 'Yes, for applications, APIs, cloud and external networks. Internal networks can be tested via a test device, jump host or on-site visit.' },
    { question: 'Will your report work for the UAE IA Standard or ADHICS?', answer: 'Reports map findings to the controls of the framework you name. Confirm with your regulator whether a locally licensed provider is required.' },
    { question: 'Do you test during UAE business hours?', answer: 'Yes. Our hours overlap most of the Gulf workday, and we agree test windows with you.' },
    { question: 'How are UAE VAPT engagements priced?', answer: 'Fixed quotes in AED or USD based on scope, after a short scoping call.' },
  ],
  related: [
    { label: 'UAE', links: [{ href: '/locations/uae', label: 'Cybersecurity services in UAE' }] },
    { label: 'VAPT in depth', links: [svc.vapt, svc.pentest] },
  ],
  references: [
    { name: 'UAE Cyber Security Council — UAE IA Standard', href: 'https://csc.gov.ae/en/w/uae-information-assurance-standard' },
    { name: 'DESC — Standards and policies', href: 'https://www.desc.gov.ae/regulations/standards-policies/' },
    { name: 'Abu Dhabi DoH — Aamen / ADHICS', href: 'https://www.doh.gov.ae/en/programs-initiatives/Aamen' },
  ],
  cta: {
    title: 'VAPT on',
    highlight: 'Gulf hours',
    suffix: ', with a retest included.',
    description: 'Tell us your assets and framework. You get a fixed quote in AED or USD, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/locations/uae.ts (CSC IA Standard, DESC ISR, DoH ADHICS V2).
 * Business terms (AED/USD quotes, same-day critical alerts, included retest) to be confirmed by Zenforce.
 */
