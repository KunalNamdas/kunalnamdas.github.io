import type { LocationContent } from '../landing-types'
import { card, svc } from '../compliance/_links'
import { countries, without } from './_common'

export const uae: LocationContent = {
  path: '/locations/uae',
  keyword: 'cybersecurity services in UAE',
  kind: 'country',
  place: 'UAE',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'UAE', path: '/locations/uae' },
  ],
  meta: {
    title: 'Cybersecurity Services in UAE | Dubai & Abu Dhabi | Zenforce',
    description: 'Cybersecurity services in UAE from an Indian team 90 minutes ahead of Dubai: VAPT plus UAE IA Standard, Dubai ISR, ADHICS and UAE PDPL readiness.',
  },
  locale: 'en_AE',
  contactService: 'VAPT (multiple assets)',
  zone: { label: 'GST', offsetMinutes: 240 },
  hero: {
    eyebrow: 'UAE · Served remotely from India',
    title: 'Cybersecurity services in UAE, an hour and a half away',
    highlight: 'an hour and a half away',
    intro:
      'India and the UAE share most of the working day: Dubai is just 90 minutes behind Pune. We deliver cybersecurity services in UAE remotely, with on-site visits to Dubai and Abu Dhabi on request: VAPT and penetration testing, plus readiness for the UAE Information Assurance Standard, Dubai’s Information Security Regulation, Abu Dhabi’s ADHICS and the UAE PDPL.',
    facts: [
      { label: 'Time difference', value: 'IST is 1.5h ahead' },
      { label: 'Shared hours', value: 'Most of the workday' },
      { label: 'Frameworks', value: 'UAE IA, Dubai ISR, ADHICS' },
      { label: 'Quotes', value: 'AED or USD on request' },
    ],
  },
  sections: [
    {
      id: 'uae-landscape',
      eyebrow: 'UAE regulation',
      title: 'Cybersecurity services in UAE across a layered set of rules',
      body: [
        'UAE cybersecurity requirements depend on who you are and where you operate. At federal level, the UAE Cyber Security Council publishes the UAE Information Assurance Standard, often still called the NESA standard, which sets controls for government entities and organisations operating critical systems and aligns with ISO 27001, NIST SP 800-53 and CIS controls. In Dubai, the Dubai Electronic Security Center maintains the Information Security Regulation that applies to Dubai Government entities. In Abu Dhabi, the Department of Health’s ADHICS standard, version 2 published in 2024, applies to licensed healthcare entities.',
        'Privacy is regulated by the federal Personal Data Protection Law, Federal Decree-Law No. 45 of 2021, which came into force in January 2022, while free zones such as DIFC have their own data protection laws. Which rules apply to you depends on your sector, your customers and your free-zone or mainland status, so we confirm applicability before scoping.',
      ],
      glance: [
        { label: 'Federal', value: 'UAE IA Standard (Cyber Security Council)' },
        { label: 'Dubai government', value: 'DESC Information Security Regulation' },
        { label: 'Abu Dhabi health', value: 'ADHICS V2 (DoH)' },
        { label: 'Privacy', value: 'UAE PDPL; DIFC and ADGM have their own' },
      ],
    },
    {
      id: 'uae-delivery',
      eyebrow: 'Delivery model',
      title: 'How we work with UAE organisations from India',
      body: [
        'Because Dubai and Pune overlap for most of the working day, UAE projects run like local ones: daily stand-ups, same-day critical alerts and readouts in your morning. Application, API, cloud and external testing is done remotely from India over agreed source IPs. On-site work in Dubai or Abu Dhabi, for internal networks or workshops, is available on request with travel agreed in the quote.',
        'We do not have a UAE office. Where a regulator or tender requires a locally licensed or accredited provider, we will tell you, and can work alongside your local partner.',
      ],
    },
  ],
  regulations: {
    title: 'UAE frameworks we prepare clients for',
    intro: 'Confirm which apply to your entity and emirate.',
    items: [
      { name: 'UAE Information Assurance Standard', external: 'https://csc.gov.ae/en/w/uae-information-assurance-standard', note: 'Federal standard from the UAE Cyber Security Council for government entities and operators of critical systems; aligned with ISO 27001, NIST SP 800-53 and CIS.', tag: 'Sector rule' },
      { name: 'Dubai Information Security Regulation (DESC)', external: 'https://www.desc.gov.ae/regulations/standards-policies/', note: 'Applies to Dubai Government entities; maintained by the Dubai Electronic Security Center.', tag: 'Sector rule' },
      { name: 'ADHICS V2 (Abu Dhabi DoH)', external: 'https://www.doh.gov.ae/en/programs-initiatives/Aamen', note: 'Healthcare information and cyber security standard for DoH-licensed healthcare entities; V2 published 2024.', tag: 'Sector rule' },
      { name: 'UAE PDPL (Federal Decree-Law No. 45 of 2021)', external: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws', note: 'Federal personal data protection law in force since 2 January 2022; free zones such as DIFC have separate laws.', tag: 'Mandatory' },
      { name: 'ISO/IEC 27001:2022', href: '/compliance/iso-27001', external: 'https://www.iso.org/standard/27001', note: 'Widely requested by UAE enterprises and government buyers.', tag: 'Customer-driven' },
    ],
  },
  industries: {
    title: 'UAE sectors we serve',
    intro: 'Remote delivery, regional knowledge.',
    items: [
      { title: 'Healthcare in Abu Dhabi', body: 'ADHICS readiness and patient-data testing.' },
      { title: 'Government suppliers', body: 'Vendors to Dubai and federal entities.' },
      { title: 'Fintech and banking', body: 'Payment, wallet and banking apps.' },
      { title: 'Real estate and PropTech', body: 'Customer portals and payment flows.' },
      { title: 'E-commerce and logistics', body: 'Checkout logic and APIs.' },
      { title: 'SaaS serving the GCC', body: 'Products sold across the region.' },
    ],
  },
  process: {
    title: 'A UAE engagement, step by step',
    intro: 'Shared working hours make it simple.',
    items: [
      { title: 'Scoping call', body: 'In your morning, with applicability of UAE frameworks confirmed.' },
      { title: 'Quote in AED or USD', body: 'Fixed price, NDA and rules of engagement.' },
      { title: 'Remote testing', body: 'From India over agreed IPs during your business hours.' },
      { title: 'Readout', body: 'Video walkthrough, or on-site in Dubai or Abu Dhabi on request.' },
      { title: 'Retest', body: 'Fixes verified with a retest letter.' },
    ],
  },
  services: {
    title: 'Services for the UAE',
    intro: 'Delivered remotely from India.',
    items: [
      card({ href: '/locations/uae/vapt', label: 'VAPT services in UAE' }, 'Our dedicated UAE VAPT page.'),
      card(svc.web, 'Web and mobile application testing.'),
      card(svc.cloud, 'Cloud testing, including UAE cloud regions.'),
      card({ href: '/compliance/iso-27001', label: 'ISO 27001 readiness' }, 'For UAE customer and tender demands.'),
      card(svc.llm, 'AI chatbots and Arabic/English LLM features.'),
      card(svc.vciso, 'Fractional security leadership.'),
    ],
  },
  faqs: [
    { question: 'Do you have an office in the UAE?', answer: 'No. We serve UAE clients remotely from India and travel to Dubai or Abu Dhabi on request.' },
    { question: 'What is the time difference between India and the UAE?', answer: 'The UAE (GST, UTC+4) is 1 hour 30 minutes behind India (IST, UTC+5:30), so most of the working day overlaps.' },
    { question: 'Can you help with the UAE IA Standard?', answer: 'Yes. We help with gap assessments and testing evidence for the controls. Confirm with your sector regulator whether the standard applies to you.' },
    { question: 'Do you support ADHICS for Abu Dhabi healthcare?', answer: 'Yes, with gap assessments against ADHICS V2 and testing of patient-facing systems.' },
    { question: 'Can you quote in AED?', answer: 'Yes, quotes can be issued in AED or USD on request.' },
  ],
  related: [
    { label: 'UAE services', links: [{ href: '/locations/uae/vapt', label: 'VAPT services in UAE' }] },
    { label: 'Other countries', links: without(countries, '/locations/uae') },
    { label: 'Our base', links: [{ href: '/locations/pune', label: 'Pune head office' }, { href: '/in', label: 'India' }] },
  ],
  references: [
    { name: 'UAE Cyber Security Council — UAE Information Assurance Standard', href: 'https://csc.gov.ae/en/w/uae-information-assurance-standard' },
    { name: 'DESC — Standards and policies', href: 'https://www.desc.gov.ae/regulations/standards-policies/' },
    { name: 'Abu Dhabi DoH — Aamen / ADHICS', href: 'https://www.doh.gov.ae/en/programs-initiatives/Aamen' },
    { name: 'u.ae — Data protection laws', href: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws' },
  ],
  cta: {
    title: 'Security testing on',
    highlight: 'UAE hours',
    suffix: ', from India.',
    description: 'Tell us your entity type, emirate and systems. You get a scoped plan and a fixed quote in AED or USD, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - UAE Cyber Security Council, "UAE Information Assurance Standard": framework for CII; controls for government
 *   and non-government entities operating critical systems; aligned with ISO 27001, NIST SP 800-53, CIS. Version not
 *   stated on the page, so none is quoted. https://csc.gov.ae/en/w/uae-information-assurance-standard
 * - DESC: Information Security Regulation applies to Dubai Government entities; DESC lists standards and policies.
 *   https://www.desc.gov.ae/regulations/standards-policies/
 * - Abu Dhabi DoH: ADHICS V2 published May 2024 (effective Aug 2024) for DoH-licensed healthcare entities.
 *   https://www.doh.gov.ae/en/programs-initiatives/Aamen
 * - u.ae: Federal Decree-Law No. 45 of 2021 (PDPL) came into force 2 January 2022; DIFC has its own law (DIFC Law
 *   No. 5 of 2020). https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws
 * - GST = UTC+4, no DST; IST = UTC+5:30.
 * - "NESA standard" phrasing describes common usage only. Quotes in AED/USD is a business term to be confirmed.
 */
