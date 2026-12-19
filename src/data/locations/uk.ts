import type { LocationContent } from '../landing-types'
import { card, svc } from '../compliance/_links'
import { countries, without } from './_common'

export const uk: LocationContent = {
  path: '/locations/uk',
  keyword: 'penetration testing for UK companies',
  kind: 'country',
  place: 'UK',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'UK', path: '/locations/uk' },
  ],
  meta: {
    title: 'Penetration Testing for UK Companies | Zenforce',
    description: 'Penetration testing for UK companies from India, overlapping your morning: Cyber Essentials preparation, UK GDPR security testing, SaaS and cloud pentests.',
  },
  locale: 'en_GB',
  contactService: 'Web application pentest',
  zone: { label: 'GMT', offsetMinutes: 0 },
  hero: {
    eyebrow: 'UK · Served remotely from India',
    title: 'Penetration testing for UK companies, with your mornings covered',
    highlight: 'your mornings covered',
    intro:
      'India is 4.5 to 5.5 hours ahead of the UK, so our afternoon is your morning. We deliver penetration testing for UK companies remotely: web, API, cloud and AI testing, preparation for Cyber Essentials and Cyber Essentials Plus, and evidence for UK GDPR’s security requirements, with quotes in GBP on request.',
    facts: [
      { label: 'Overlap', value: 'UK morning' },
      { label: 'Schemes', value: 'Cyber Essentials prep' },
      { label: 'Privacy', value: 'UK GDPR / DUAA' },
      { label: 'Quotes', value: 'GBP on request' },
    ],
  },
  sections: [
    {
      id: 'uk-landscape',
      eyebrow: 'UK requirements',
      title: 'Penetration testing for UK companies: Cyber Essentials and UK GDPR',
      body: [
        'Cyber Essentials is the UK government-backed scheme, run by the NCSC, covering five technical controls: firewalls, secure configuration, security update management, user access control and malware protection. Cyber Essentials Plus adds independent technical verification. Many UK public-sector contracts and supply chains require one or the other. Certification is carried out by licensed certification bodies; we help you prepare and test before assessment.',
        'Data protection is governed by UK GDPR and the Data Protection Act 2018, amended by the Data (Use and Access) Act 2025. Most of its data protection changes took effect on 5 February 2026. The security duty, appropriate technical and organisational measures including regular testing, remains, and so does breach reporting to the regulator within 72 hours where feasible.',
      ],
      glance: [
        { label: 'Scheme', value: 'Cyber Essentials / Plus (NCSC)' },
        { label: 'Five controls', value: 'Firewalls, config, updates, access, malware' },
        { label: 'Privacy', value: 'UK GDPR, DPA 2018, DUAA 2025' },
        { label: 'Breach notice', value: '72 hours where feasible' },
      ],
    },
    {
      id: 'uk-delivery',
      eyebrow: 'Delivery model',
      title: 'Remote testing that fits the UK working day',
      body: [
        'Our working day overlaps your morning, so kickoffs, daily check-ins and readouts happen before your lunch. Testing can continue into your afternoon and evening outside peak hours by agreement. We test remotely from India over fixed source IPs; we do not have a UK office.',
        'For UK companies with engineering teams in India, we can also run on-site sessions with your India-based developers.',
      ],
    },
  ],
  regulations: {
    title: 'UK frameworks we prepare clients for',
    intro: 'Certification and enforcement sit with UK bodies.',
    items: [
      { name: 'Cyber Essentials & Cyber Essentials Plus', external: 'https://www.ncsc.gov.uk/cyberessentials/overview', note: 'Five technical controls; Plus adds hands-on technical verification by a certification body. We prepare and pre-test; we do not certify.', tag: 'Customer-driven' },
      { name: 'UK GDPR & Data Protection Act 2018', href: '/compliance/gdpr', external: 'https://ico.org.uk/for-organisations/', note: 'Appropriate security measures including regular testing; 72-hour breach reporting where feasible.', tag: 'Mandatory' },
      { name: 'Data (Use and Access) Act 2025', external: 'https://www.gov.uk/guidance/data-use-and-access-act-2025-plans-for-commencement', note: 'Amends UK GDPR; most data protection provisions commenced 5 February 2026.', tag: 'Mandatory' },
      { name: 'ISO/IEC 27001:2022', href: '/compliance/iso-27001', external: 'https://www.iso.org/standard/27001', note: 'Common requirement from UK enterprise buyers.', tag: 'Customer-driven' },
    ],
  },
  industries: {
    title: 'UK sectors we serve',
    intro: 'Remote delivery from India.',
    items: [
      { title: 'SaaS and scale-ups', body: 'Pentests for customer and investor due diligence.' },
      { title: 'Public-sector suppliers', body: 'Cyber Essentials preparation.' },
      { title: 'Fintech', body: 'Payment and banking APIs.' },
      { title: 'Health-tech', body: 'Patient data and integrations.' },
      { title: 'E-commerce', body: 'Checkout and account security.' },
      { title: 'UK firms with India teams', body: 'Testing and workshops across both locations.' },
    ],
  },
  services: {
    title: 'Services for UK companies',
    intro: 'Delivered remotely from India.',
    items: [
      card(svc.web, 'Web and SaaS application testing.'),
      card(svc.api, 'API testing.'),
      card(svc.cloud, 'Cloud environments.'),
      card(svc.external, 'Perimeter tests ahead of Cyber Essentials Plus.'),
      card({ href: '/compliance/gdpr', label: 'GDPR compliance consultant' }, 'Article 32 testing and breach readiness.'),
      card(svc.llm, 'LLM and agent testing.'),
    ],
  },
  faqs: [
    { question: 'Can you certify us for Cyber Essentials?', answer: 'No. Cyber Essentials and Cyber Essentials Plus are certified by licensed certification bodies. We help you prepare and pre-test the five controls.' },
    { question: 'What is the time difference with India?', answer: 'India is 5 hours 30 minutes ahead of the UK in winter (GMT) and 4 hours 30 minutes ahead in summer (BST).' },
    { question: 'Does UK GDPR require penetration testing?', answer: 'It requires appropriate security measures, including a process for regularly testing and evaluating them. Penetration testing is the usual way to evidence technical controls.' },
    { question: 'What changed with the Data (Use and Access) Act?', answer: 'It amends UK GDPR and related laws. Most data protection provisions commenced on 5 February 2026; check ICO guidance for specifics.' },
    { question: 'Can you quote in GBP?', answer: 'Yes, quotes can be issued in GBP on request.' },
  ],
  related: [
    { label: 'Other countries', links: without(countries, '/locations/uk') },
    { label: 'Our base', links: [{ href: '/locations/pune', label: 'Pune head office' }] },
    { label: 'Frameworks', links: [{ href: '/compliance/gdpr', label: 'GDPR' }, { href: '/compliance/iso-27001', label: 'ISO 27001' }] },
  ],
  references: [
    { name: 'NCSC — Cyber Essentials overview', href: 'https://www.ncsc.gov.uk/cyberessentials/overview' },
    { name: 'ICO — Statement on DUAA commencement', href: 'https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/02/statement-on-the-commencement-of-the-data-use-and-access-act-duaa' },
    { name: 'GOV.UK — DUAA commencement plans', href: 'https://www.gov.uk/guidance/data-use-and-access-act-2025-plans-for-commencement' },
  ],
  cta: {
    title: 'Testing that starts before your',
    highlight: 'morning coffee',
    suffix: '.',
    description: 'Tell us your scope and any Cyber Essentials deadline. You get a scoped plan and fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - NCSC Cyber Essentials overview: five controls; CE Plus includes technical verification; certification by
 *   certification bodies. https://www.ncsc.gov.uk/cyberessentials/overview
 * - ICO statement (Feb 2026): most DUAA data protection provisions commenced 5 February 2026.
 * - GOV.UK DUAA commencement plans. UK GDPR Art. 32/33 security and 72-hour breach notification.
 * - GMT = UTC+0, BST = UTC+1; IST = UTC+5:30. Requirements v3.3 not mentioned (secondary sources only).
 * - GBP quotes is a business term to be confirmed by Zenforce.
 */
