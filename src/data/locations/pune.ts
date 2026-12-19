import type { LocationContent } from '../landing-types'
import { cases } from '../link-index'
import { card, svc } from '../compliance/_links'
import { indiaCities, puneServicePages, without } from './_common'

export const pune: LocationContent = {
  path: '/locations/pune',
  keyword: 'cybersecurity company in Pune',
  kind: 'pune',
  place: 'Pune',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Pune', path: '/locations/pune' },
  ],
  meta: {
    title: 'Cybersecurity Company in Pune | VAPT & Compliance | Zenforce',
    description: 'Zenforce is a cybersecurity company in Pune for VAPT, penetration testing, ISO 27001 and DPDP readiness, with on-site tests across PCMC, Hinjewadi and Kharadi.',
  },
  locale: 'en_IN',
  contactService: 'Not sure yet',
  hero: {
    eyebrow: 'Pune · Head office',
    title: 'A cybersecurity company in Pune that can be in your office tomorrow',
    highlight: 'in your office tomorrow',
    intro:
      'Zenforce is a cybersecurity company in Pune. Our testers and consultants work from here, which means on-site internal network tests, plant visits in Chakan and face-to-face workshops in Hinjewadi, Kharadi or Magarpatta without travel bills. We run VAPT, penetration testing and compliance readiness for Pune’s IT, BFSI and manufacturing companies, and for clients across India and abroad.',
    facts: [
      { label: 'Head office', value: 'Pune, Maharashtra' },
      { label: 'On-site', value: 'Pune & PCMC, no travel fee' },
      { label: 'Time zone', value: 'IST (UTC+5:30)' },
      { label: 'Quotes', value: 'INR, GST invoice' },
    ],
  },
  sections: [
    {
      id: 'pune-context',
      eyebrow: 'Why Pune',
      title: 'A cybersecurity company in Pune for IT, BFSI and manufacturing',
      body: [
        'Pune is unusual among Indian cities because three very different industries sit side by side. IT services, product companies and global capability centres cluster in Hinjewadi, Kharadi, Magarpatta, Baner and Viman Nagar. Banks, insurers and financial services firms run operations and technology centres across the city. And the Pimpri-Chinchwad, Chakan, Talegaon and Ranjangaon belts host automotive, engineering and process manufacturers that supply global OEMs.',
        'Each brings a different security problem. SaaS and GCC teams need multi-tenant application, API and cloud testing that satisfies SOC 2 auditors and overseas customers. BFSI operations need evidence for RBI, SEBI or IRDAI. Manufacturers need someone who understands that an IT compromise can stop a production line, and who will test the IT/OT boundary without touching live control logic.',
        'Being based here means we know the landscape: the IT parks, the MIDC estates, the vendors local companies rely on, and the commute times that decide whether a workshop happens in person.',
      ],
      glance: [
        { label: 'IT & GCCs', value: 'Hinjewadi, Kharadi, Magarpatta, Baner' },
        { label: 'Manufacturing', value: 'Chakan, Pimpri-Chinchwad, Talegaon, Ranjangaon' },
        { label: 'BFSI', value: 'Operations and technology centres citywide' },
        { label: 'Our base', value: 'Pune, Maharashtra' },
      ],
    },
    {
      id: 'on-site',
      eyebrow: 'On-site testing',
      title: 'On-site internal testing anywhere in Pune and PCMC',
      body: [
        'Some tests are better done in person. Internal network penetration tests, Wi-Fi assessments, physical-access checks and OT reviews often need a tester plugged into your network or walking your site with your engineers. In Pune and Pimpri-Chinchwad we do this without travel charges, and we can usually align with your maintenance windows or shift patterns.',
        'For most application, API and cloud work we test remotely from our Pune office over agreed IP addresses, then meet you in person for the kickoff and readout if you prefer. A whiteboard session with your developers after the report often speeds up fixes, and we are happy to run it at your office.',
        'Outside Pune, on-site work is available across India on request, with travel costs agreed in the quote.',
      ],
    },
  ],
  areas: {
    title: 'Areas we serve in and around Pune',
    intro: 'On-site visits at no travel fee across Pune and Pimpri-Chinchwad.',
    items: [
      { title: 'Hinjewadi', body: 'IT parks and product companies across Phases 1–3; application, cloud and SOC 2 work.' },
      { title: 'Baner & Balewadi', body: 'Startups and growing SaaS teams; pentests and ISO 27001 readiness.' },
      { title: 'Kharadi', body: 'GCCs and IT services in the EON and World Trade Center belt.' },
      { title: 'Magarpatta & Hadapsar', body: 'IT services and BFSI operations; VAPT and compliance evidence.' },
      { title: 'Viman Nagar', body: 'Corporate offices and services firms near the airport.' },
      { title: 'Wakad', body: 'Technology and services companies near the Hinjewadi corridor.' },
      { title: 'Pimpri-Chinchwad', body: 'Manufacturing and engineering firms; internal network and OT boundary testing.' },
      { title: 'Chakan & Talegaon', body: 'Automotive and industrial plants; on-site IT/OT assessments.' },
    ],
  },
  industries: {
    title: 'Pune industries we work with',
    intro: 'Testing shaped to each sector’s attackers and auditors.',
    items: [
      { title: 'SaaS and product companies', body: 'Tenant isolation, API and AI feature testing; SOC 2 and ISO 27001 evidence.' },
      { title: 'IT services and GCCs', body: 'Client-mandated pentests, secure SDLC and ISO 27001 for delivery centres.' },
      { title: 'BFSI operations', body: 'RBI, SEBI and IRDAI-aligned VAPT and audit readiness.' },
      { title: 'Automotive and manufacturing', body: 'IT/OT segmentation, remote access and ransomware paths.' },
      { title: 'Health-tech and pharma', body: 'Patient data exposure and HIPAA work for US clients.' },
      { title: 'Education', body: 'Student data protection and DPDP children’s consent flows.' },
    ],
  },
  process: {
    title: 'How a Pune engagement runs',
    intro: 'Remote where it saves time, in person where it helps.',
    items: [
      { title: 'Scoping call or visit', body: 'A 30-minute call, or a meeting at your office if you prefer.' },
      { title: 'Fixed quote in INR', body: 'Scope, dates and a fixed price with GST, usually within 24 hours.' },
      { title: 'Testing', body: 'Remote from our Pune office, on-site for internal and OT work.' },
      { title: 'Readout at your office', body: 'Walk developers through findings and fixes in person.' },
      { title: 'Free retest', body: 'We verify every fix and issue a retest letter.' },
    ],
  },
  services: {
    title: 'Services from our Pune team',
    intro: 'Dedicated pages for the services Pune companies ask for most.',
    items: [
      card(puneServicePages[0]!, 'Combined vulnerability assessment and penetration testing for Pune businesses.'),
      card(puneServicePages[1]!, 'Manual-first web, API, mobile, cloud and network testing from Pune.'),
      card(puneServicePages[2]!, 'ISO 27001:2022 readiness with Annex A evidence and on-site workshops.'),
      card(svc.internal, 'On-site internal network testing across Pune and PCMC.'),
      card(svc.llm, 'Testing chatbots, RAG and agents built by Pune product teams.'),
      card({ href: '/compliance/dpdp-act', label: 'DPDP Act readiness' }, 'Data mapping, safeguards and breach readiness.'),
    ],
  },
  caseStudy: cases.puneOt,
  faqs: [
    { question: 'Do you do on-site internal network testing in Pune?', answer: 'Yes. We test on-site across Pune and Pimpri-Chinchwad, including Hinjewadi, Kharadi, Magarpatta, Chakan and Talegaon, without travel charges.' },
    { question: 'Can we meet your team in person?', answer: 'Yes. Kickoffs, workshops and report readouts can happen at your Pune office or ours, by appointment.' },
    { question: 'Do you only work with Pune companies?', answer: 'No. Pune is our base, but we work with clients across India and in the UAE, USA, UK, Singapore and Australia, mostly remotely.' },
    { question: 'How do you price VAPT for Pune businesses?', answer: 'Fixed quotes in INR with GST, based on scope: applications, APIs, IP ranges and environments. Our VAPT cost guide explains the drivers.' },
    { question: 'Can you test our plant in Chakan without stopping production?', answer: 'Yes. OT assessments start with architecture review and passive methods; any active testing is agreed with engineering and scheduled in maintenance windows.' },
    { question: 'Do you help Pune IT companies with ISO 27001 and SOC 2?', answer: 'Yes. We provide readiness, implementation support, pentests and audit support. Certificates come from accredited bodies and SOC 2 reports from licensed CPA firms.' },
  ],
  related: [
    { label: 'Pune services', links: puneServicePages },
    { label: 'Other cities', links: without(indiaCities, '/locations/pune') },
    { label: 'Guides', links: [{ href: '/blog/how-to-choose-a-vapt-company-in-pune', label: 'How to choose a VAPT company in Pune' }, { href: '/blog/vapt-cost-in-india', label: 'VAPT cost in India' }] },
  ],
  references: [
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
    { name: 'PIB — DPDP Rules notified', href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1' },
  ],
  cta: {
    title: 'Meet a Pune security team that',
    highlight: 'shows up',
    suffix: '.',
    description: 'Tell us what you need tested. You get a scoped plan and a fixed INR quote, usually within 24 hours, and a meeting in person if you like.',
  },
}

/*
 * Sources (verified December 2026):
 * - Pune locality and industrial-area names (Hinjewadi, Kharadi, Magarpatta, Baner, Viman Nagar, Wakad,
 *   Pimpri-Chinchwad, Chakan, Talegaon, Ranjangaon) are public place names; no market statistics are claimed.
 * - No office address, phone or opening hours are stated in copy: the OfficeBlock and LocalBusiness schema render
 *   them only from config/site.ts once real NAP data is supplied.
 * - Business terms (no travel fee within Pune/PCMC, INR quotes with GST, free retest) must be confirmed by Zenforce.
 * - CERT-In / DPDP references: see src/data/compliance/cert-in.ts and dpdp-act.ts.
 */
