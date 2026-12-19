import type { LocationContent } from '../landing-types'
import { card, svc } from '../compliance/_links'
import { countries, without } from './_common'

export const australia: LocationContent = {
  path: '/locations/australia',
  keyword: 'penetration testing for Australian companies',
  kind: 'country',
  place: 'Australia',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Australia', path: '/locations/australia' },
  ],
  meta: {
    title: 'Penetration Testing for Australian Companies | Zenforce',
    description: 'Penetration testing for Australian companies from India, overlapping your afternoon: Essential Eight and ASD Essentials mapping and CPS 234 evidence.',
  },
  locale: 'en_AU',
  contactService: 'Web application pentest',
  zone: { label: 'AEST', offsetMinutes: 600 },
  hero: {
    eyebrow: 'Australia · Served remotely from India',
    title: 'Penetration testing for Australian companies, on your afternoon',
    highlight: 'on your afternoon',
    intro:
      'Sydney and Melbourne are 4.5 to 5.5 hours ahead of India, so our morning is your afternoon. We deliver penetration testing for Australian companies remotely, with findings mapped to the ASD’s Essential Eight and its successor ASD Essentials series, evidence for APRA CPS 234, and readiness for the Privacy Act’s notifiable data breaches scheme.',
    facts: [
      { label: 'Overlap', value: 'AU afternoon' },
      { label: 'Mapping', value: 'Essential Eight / ASD Essentials' },
      { label: 'Financial', value: 'APRA CPS 234' },
      { label: 'Quotes', value: 'AUD on request' },
    ],
  },
  sections: [
    {
      id: 'au-landscape',
      eyebrow: 'Australian requirements',
      title: 'Penetration testing for Australian companies: Essential Eight, CPS 234 and privacy',
      body: [
        'The Australian Signals Directorate’s Essential Eight maturity model has been the baseline for Australian organisations for years. In October 2026 the ASD published guidance on transitioning from the Essential Eight to the new ASD Essentials series, which uses priority phases rather than target maturity levels and does not automatically convert existing ratings. We map findings to whichever model you are reporting against.',
        'APRA-regulated entities follow CPS 234 Information Security, in force since July 2019, which requires notifying APRA within 72 hours of a material information security incident and within 10 business days of a material control weakness that cannot be remediated in time. The Privacy Act’s notifiable data breaches scheme requires entities to assess a suspected eligible data breach within 30 days.',
      ],
      glance: [
        { label: 'Baseline', value: 'Essential Eight → ASD Essentials' },
        { label: 'APRA', value: 'CPS 234: 72h incident notice' },
        { label: 'Privacy', value: 'NDB scheme: assess within 30 days' },
        { label: 'Delivery', value: 'Remote from India' },
      ],
    },
    {
      id: 'au-delivery',
      eyebrow: 'Delivery model',
      title: 'Remote testing on Australian time',
      body: [
        'Our working day covers your afternoon and early evening, so check-ins and readouts happen after lunch in Sydney or Melbourne. Testing can extend into your evening outside peak hours. We work remotely from India over fixed source IPs and do not have an Australian office.',
      ],
    },
  ],
  regulations: {
    title: 'Australian frameworks we map to',
    intro: 'We provide testing and evidence; assessment and enforcement sit with Australian bodies.',
    items: [
      { name: 'ASD Essential Eight / ASD Essentials', external: 'https://www.cyber.gov.au/publication/transitioning-from-the-essential-eight', note: 'Essential Eight maturity model being succeeded by the ASD Essentials series; transition guidance published October 2026.', tag: 'Voluntary' },
      { name: 'APRA CPS 234 Information Security', external: 'https://www.apra.gov.au/standards/cps-234', note: 'For APRA-regulated entities; 72-hour notification of material incidents; systematic testing of controls.', tag: 'Sector rule' },
      { name: 'Privacy Act 1988 — NDB scheme', external: 'https://www.oaic.gov.au/privacy/notifiable-data-breaches/quick-reference-guide-for-responding-to-data-breaches', note: 'Assess suspected eligible data breaches within 30 days; notify OAIC and individuals where required.', tag: 'Mandatory' },
      { name: 'ISO/IEC 27001:2022', href: '/compliance/iso-27001', external: 'https://www.iso.org/standard/27001', note: 'Common requirement from Australian enterprise buyers.', tag: 'Customer-driven' },
    ],
  },
  industries: {
    title: 'Australian sectors we serve',
    intro: 'Remote delivery from India.',
    items: [
      { title: 'SaaS', body: 'Pentests for customer due diligence.' },
      { title: 'APRA-regulated entities', body: 'CPS 234 testing evidence.' },
      { title: 'Fintech', body: 'Payments and lending platforms.' },
      { title: 'Health', body: 'Patient platforms and data.' },
      { title: 'E-commerce', body: 'Checkout and account security.' },
      { title: 'Companies with India teams', body: 'Testing across both locations.' },
    ],
  },
  services: {
    title: 'Services for Australian companies',
    intro: 'Delivered remotely from India.',
    items: [
      card(svc.web, 'Web and SaaS testing.'),
      card(svc.api, 'API testing.'),
      card(svc.cloud, 'Cloud testing, including Australian regions.'),
      card(svc.external, 'Perimeter testing.'),
      card(svc.va, 'Validated vulnerability assessment.'),
      card(svc.llm, 'LLM and agent testing.'),
    ],
  },
  faqs: [
    { question: 'Do you have an Australian office?', answer: 'No. We serve Australian clients remotely from India.' },
    { question: 'What is the time difference?', answer: 'AEST (UTC+10) is 4 hours 30 minutes ahead of India; during daylight saving (AEDT, UTC+11) it is 5 hours 30 minutes ahead.' },
    { question: 'Do you map findings to the Essential Eight?', answer: 'Yes, and to the new ASD Essentials series for organisations that have started the transition.' },
    { question: 'Can your testing support CPS 234?', answer: 'Yes. CPS 234 expects systematic testing of information security controls; our reports provide that evidence.' },
    { question: 'Can you quote in AUD?', answer: 'Yes, quotes can be issued in AUD on request.' },
  ],
  related: [
    { label: 'Other countries', links: without(countries, '/locations/australia') },
    { label: 'Our base', links: [{ href: '/locations/pune', label: 'Pune head office' }] },
  ],
  references: [
    { name: 'ASD — Essential Eight maturity model', href: 'https://www.cyber.gov.au/publication/essential-eight-maturity-model' },
    { name: 'ASD — Transitioning from the Essential Eight', href: 'https://www.cyber.gov.au/publication/transitioning-from-the-essential-eight' },
    { name: 'APRA — CPS 234', href: 'https://www.apra.gov.au/standards/cps-234' },
    { name: 'OAIC — Responding to data breaches', href: 'https://www.oaic.gov.au/privacy/notifiable-data-breaches/quick-reference-guide-for-responding-to-data-breaches' },
  ],
  cta: {
    title: 'Pentests that land in your',
    highlight: 'afternoon',
    suffix: '.',
    description: 'Tell us your scope and framework. You get a scoped plan and fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - ASD Essential Eight maturity model; ASD "Transitioning from the Essential Eight" (Oct 2026): ASD Essentials,
 *   priority phases, no automatic conversion of maturity levels.
 * - APRA CPS 234 (in force 1 July 2019): 72-hour incident notification; 10 business days for material control
 *   weaknesses; systematic testing. https://www.apra.gov.au/standards/cps-234
 * - OAIC NDB scheme: assess within 30 days (Privacy Act s 26WH(2)).
 * - AEST = UTC+10, AEDT = UTC+11. Statutory privacy tort not mentioned (unverified). AUD quotes: business term to confirm.
 */
