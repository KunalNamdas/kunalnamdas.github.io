import type { LocationContent } from '../landing-types'
import { card, svc } from '../compliance/_links'
import { countries, without } from './_common'

export const singapore: LocationContent = {
  path: '/locations/singapore',
  keyword: 'penetration testing for Singapore companies',
  kind: 'country',
  place: 'Singapore',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Singapore', path: '/locations/singapore' },
  ],
  meta: {
    title: 'Penetration Testing for Singapore Companies | Zenforce',
    description: 'Penetration testing for Singapore companies from India, 2.5 hours behind: MAS TRM and Cyber Hygiene evidence, PDPA breach readiness, SaaS and fintech tests.',
  },
  locale: 'en_SG',
  contactService: 'Web application pentest',
  zone: { label: 'SGT', offsetMinutes: 480 },
  hero: {
    eyebrow: 'Singapore · Served remotely from India',
    title: 'Penetration testing for Singapore companies, on nearly the same clock',
    highlight: 'nearly the same clock',
    intro:
      'Singapore is just 2.5 hours ahead of India, so our working days overlap for most of yours. We deliver penetration testing for Singapore companies remotely, with evidence for MAS Technology Risk Management Guidelines and Cyber Hygiene Notices, and readiness for the PDPA’s breach notification rules.',
    facts: [
      { label: 'Time difference', value: '2.5 hours' },
      { label: 'Financial', value: 'MAS TRM & Cyber Hygiene' },
      { label: 'Privacy', value: 'PDPA' },
      { label: 'Quotes', value: 'SGD on request' },
    ],
  },
  sections: [
    {
      id: 'sg-landscape',
      eyebrow: 'Singapore requirements',
      title: 'Penetration testing for Singapore companies under MAS TRM and the PDPA',
      body: [
        'Financial institutions regulated by the Monetary Authority of Singapore follow the Technology Risk Management Guidelines, last revised in January 2021, which expect regular vulnerability assessment and penetration testing, among much else. MAS Cyber Hygiene Notices are legally binding and set baseline requirements such as patching, security standards and multi-factor authentication for important systems.',
        'The Personal Data Protection Act applies broadly. Organisations must notify the PDPC within three calendar days of assessing that a data breach is notifiable, and financial penalties can reach S$1 million or 10% of annual Singapore turnover for organisations with turnover above S$10 million, whichever is higher.',
      ],
      glance: [
        { label: 'MAS', value: 'TRM Guidelines (2021), Cyber Hygiene Notices' },
        { label: 'PDPA notice', value: '3 calendar days after assessment' },
        { label: 'PDPA penalty', value: 'Up to S$1m or 10% of SG turnover' },
        { label: 'Delivery', value: 'Remote from India' },
      ],
    },
    {
      id: 'sg-delivery',
      eyebrow: 'Delivery model',
      title: 'Remote testing with almost no time gap',
      body: [
        'With only 2.5 hours between us, Singapore projects run like local ones: daily stand-ups, same-day critical alerts and readouts during your afternoon. We test remotely from India over fixed source IPs and do not have a Singapore office.',
        'Many Singapore companies run engineering teams in India; we can work with both sides in their own working hours.',
      ],
    },
  ],
  regulations: {
    title: 'Singapore frameworks we support',
    intro: 'We provide testing evidence; MAS and PDPC regulate.',
    items: [
      { name: 'MAS Technology Risk Management Guidelines', external: 'https://www.mas.gov.sg/regulation/guidelines/technology-risk-management-guidelines', note: 'Expectations for technology risk, including security testing, for MAS-regulated financial institutions.', tag: 'Sector rule' },
      { name: 'MAS Cyber Hygiene Notices', external: 'https://www.mas.gov.sg/regulation/cyber-security', note: 'Legally binding baseline cyber hygiene requirements for financial institutions.', tag: 'Sector rule' },
      { name: 'PDPA', external: 'https://sso.agc.gov.sg/Act/PDPA2012', note: 'Notify PDPC within 3 calendar days of assessing a breach notifiable; penalties up to S$1m or 10% of SG turnover.', tag: 'Mandatory' },
      { name: 'ISO/IEC 27001:2022', href: '/compliance/iso-27001', external: 'https://www.iso.org/standard/27001', note: 'Common requirement from regional enterprise buyers.', tag: 'Customer-driven' },
    ],
  },
  industries: {
    title: 'Singapore sectors we serve',
    intro: 'Remote delivery from India.',
    items: [
      { title: 'Fintech and digital banks', body: 'MAS TRM-aligned testing.' },
      { title: 'Payments', body: 'APIs and card data.' },
      { title: 'SaaS', body: 'Regional and global products.' },
      { title: 'Crypto and digital assets', body: 'Exchanges and wallets.' },
      { title: 'E-commerce and logistics', body: 'Consumer apps and APIs.' },
      { title: 'Companies with India teams', body: 'Testing across both locations.' },
    ],
  },
  services: {
    title: 'Services for Singapore companies',
    intro: 'Delivered remotely from India.',
    items: [
      card(svc.web, 'Web and SaaS testing.'),
      card(svc.api, 'Banking and payment APIs.'),
      card(svc.mobile, 'Banking and wallet apps.'),
      card(svc.cloud, 'Cloud environments.'),
      card(svc.redteam, 'Adversary simulation for financial institutions.'),
      card(svc.llm, 'LLM and agent testing.'),
    ],
  },
  faqs: [
    { question: 'Do you have a Singapore office?', answer: 'No. We serve Singapore clients remotely from India.' },
    { question: 'What is the time difference?', answer: 'Singapore (SGT, UTC+8) is 2 hours 30 minutes ahead of India (IST, UTC+5:30).' },
    { question: 'Can your testing support MAS TRM?', answer: 'Yes. Our reports provide evidence for TRM expectations on vulnerability assessment and penetration testing. MAS assesses compliance.' },
    { question: 'How fast must PDPA breaches be reported?', answer: 'Within three calendar days of assessing that a data breach is notifiable.' },
    { question: 'Can you quote in SGD?', answer: 'Yes, quotes can be issued in SGD on request.' },
  ],
  related: [
    { label: 'Other countries', links: without(countries, '/locations/singapore') },
    { label: 'Our base', links: [{ href: '/locations/pune', label: 'Pune head office' }] },
  ],
  references: [
    { name: 'MAS — Technology Risk Management Guidelines', href: 'https://www.mas.gov.sg/regulation/guidelines/technology-risk-management-guidelines' },
    { name: 'MAS — Cyber security regulation', href: 'https://www.mas.gov.sg/regulation/cyber-security' },
    { name: 'PDPC — Guide on managing and notifying data breaches', href: 'https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/other-guides/guide-on-managing-and-notifying-data-breaches-under-the-pdpa-15-mar-2021.pdf' },
    { name: 'Singapore Statutes Online — PDPA 2012', href: 'https://sso.agc.gov.sg/Act/PDPA2012' },
  ],
  cta: {
    title: 'Security testing on almost',
    highlight: 'Singapore time',
    suffix: '.',
    description: 'Tell us your scope and regulator. You get a scoped plan and fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - MAS TRM Guidelines (published 18 Jan 2021). MAS cyber security page: Cyber Hygiene Notices legally binding.
 * - PDPA s 26D: notify PDPC within 3 calendar days of assessing notifiable; penalty up to S$1m or 10% of annual
 *   SG turnover where turnover exceeds S$10m. https://sso.agc.gov.sg/Act/PDPA2012
 * - Proposed 2026 TRM Notice amendments and MAS-Tx reporting changes not mentioned (not in force / secondary only).
 * - SGT = UTC+8. SGD quotes: business term to confirm.
 */
