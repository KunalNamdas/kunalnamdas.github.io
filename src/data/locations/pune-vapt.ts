import type { LocationContent } from '../landing-types'
import { posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { puneServicePages, without } from './_common'

export const puneVapt: LocationContent = {
  path: '/locations/pune/vapt',
  keyword: 'VAPT services in Pune',
  kind: 'service-city',
  place: 'Pune',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Pune', path: '/locations/pune' },
    { name: 'VAPT', path: '/locations/pune/vapt' },
  ],
  meta: {
    title: 'VAPT Services in Pune | Fixed INR Quotes | Zenforce',
    description: 'VAPT services in Pune for apps, APIs, cloud and networks: manual testing, RBI and SEBI-ready reports, on-site internal tests and a free retest of every fix.',
  },
  locale: 'en_IN',
  contactService: 'VAPT (multiple assets)',
  hero: {
    eyebrow: 'Pune · VAPT',
    title: 'VAPT services in Pune, scoped for the auditor who will read them',
    highlight: 'the auditor who will read them',
    intro:
      'Most Pune companies come to us for VAPT services because someone asked for a report: a bank partner, an exchange, an ISO auditor or an enterprise customer. We make sure that report satisfies them, and that the testing behind it is real. Our Pune team combines automated assessment with manual penetration testing, then retests every fix.',
    facts: [
      { label: 'Delivery', value: 'Pune team, on-site or remote' },
      { label: 'Reports for', value: 'RBI, SEBI, ISO, SOC 2, clients' },
      { label: 'Retest', value: 'Included' },
      { label: 'Quote', value: 'Fixed, in INR' },
    ],
  },
  sections: [
    {
      id: 'why-vapt',
      eyebrow: 'Who asks for VAPT in Pune',
      title: 'Who asks for VAPT services in Pune, and who reads the report',
      body: [
        'In Pune, VAPT requests usually come from four directions. IT services firms and GCCs in Hinjewadi and Kharadi need VAPT for client contracts and ISO 27001 surveillance audits. Fintechs and NBFCs need it for RBI-aligned six-monthly assessments and annual penetration tests. Brokers and AMCs need it on SEBI CSCRF’s schedule, with closure within three months. And manufacturers in Chakan and Pimpri-Chinchwad increasingly need it because OEM customers send security questionnaires.',
        'Each reader wants something slightly different: an exchange wants a submission-ready summary, an ISO auditor wants evidence linked to Annex A 8.8, and an enterprise customer wants an executive summary they can file. We agree that up front so the report works first time.',
      ],
      glance: [
        { label: 'Common triggers', value: 'Client contract, RBI/SEBI cycle, ISO audit, OEM questionnaire' },
        { label: 'Assets', value: 'Web, API, mobile, cloud, network, Wi-Fi' },
        { label: 'Method', value: 'Automated discovery + manual exploitation' },
        { label: 'Output', value: 'Executive and technical reports, retest letter' },
      ],
    },
    {
      id: 'local-delivery',
      eyebrow: 'Local delivery',
      title: 'What being in Pune changes about a VAPT',
      body: [
        'Internal VAPT is faster and cheaper on-site. A tester can plug into your LAN in Magarpatta in the morning instead of shipping you a jump box and waiting for firewall changes. For plants, we walk the network with your engineers rather than guessing from diagrams.',
        'Proximity also helps after the report. Developers fix issues faster when a tester sits with them for an hour and shows the exploit. Pune clients can book that session at no extra cost within the retest window.',
      ],
    },
  ],
  process: {
    title: 'Our Pune VAPT process',
    intro: 'Five steps from scoping to retest letter.',
    items: [
      { title: 'Scope & rules of engagement', body: 'Assets, environments, test windows and reporting format agreed in writing.' },
      { title: 'Vulnerability assessment', body: 'Authenticated scanning and configuration review, with false positives removed.' },
      { title: 'Penetration testing', body: 'Manual exploitation and chaining of the issues that matter.' },
      { title: 'Report & walkthrough', body: 'Executive summary, technical findings and an in-person or video walkthrough.' },
      { title: 'Retest', body: 'Fixes verified and a retest letter issued for your auditor or client.' },
    ],
  },
  services: {
    title: 'VAPT scopes we run in Pune',
    intro: 'Mix and match into one engagement.',
    items: [
      card(svc.web, 'Customer portals, admin panels and SaaS platforms.'),
      card(svc.api, 'REST and GraphQL APIs behind apps and partners.'),
      card(svc.mobile, 'Android and iOS apps.'),
      card(svc.internal, 'On-site internal networks and Active Directory.'),
      card(svc.external, 'Internet-facing assets and remote access.'),
      card(svc.cloud, 'AWS, Azure and GCP environments.'),
    ],
  },
  faqs: [
    { question: 'How much do VAPT services in Pune cost?', answer: 'It depends on the number and complexity of applications, APIs, IP addresses and environments. We give a fixed INR quote after a short scoping call; our VAPT cost guide explains the main drivers.' },
    { question: 'How long does a VAPT take?', answer: 'A single web application with its API typically takes one to two weeks of testing, plus reporting. Larger scopes are planned in phases.' },
    { question: 'Is your VAPT report accepted by RBI, SEBI and ISO auditors?', answer: 'Our reports are structured for those audiences and cite the applicable requirements. Where a regulator requires a CERT-In empanelled auditor, we say so and coordinate with yours.' },
    { question: 'Do you test on-site in PCMC and Chakan?', answer: 'Yes, without travel charges anywhere in Pune and Pimpri-Chinchwad.' },
    { question: 'Is the retest really included?', answer: 'Yes. One retest of reported findings within the agreed window is included in every VAPT quote.' },
  ],
  related: [
    { label: 'More from Pune', links: [{ href: '/locations/pune', label: 'Zenforce in Pune' }, ...without(puneServicePages, '/locations/pune/vapt')] },
    { label: 'VAPT in depth', links: [svc.vapt, { href: posts.vaptCost.href, label: posts.vaptCost.title },{ href: posts.chooseVaptPune.href, label: posts.chooseVaptPune.title }] },
  ],
  references: [
    { name: 'RBI — Master Direction on IT Governance (VA/PT cadence)', href: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562' },
    { name: 'SEBI — CSCRF circular', href: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724326790365.pdf' },
    { name: 'CERT-In — Directions under s.70B(6)', href: 'https://www.cert-in.org.in/Directions70B.jsp' },
  ],
  cta: {
    title: 'Get a VAPT report your auditor will',
    highlight: 'accept',
    suffix: '.',
    description: 'Tell us your assets and who needs the report. You get a fixed INR quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): RBI VA 6-monthly / PT annual — src/data/compliance/rbi.ts; SEBI CSCRF
 * 3-month closure — sebi-cscrf.ts; ISO 27001 Annex A 8.8 — iso-27001.ts.
 * Business terms (no travel fee in Pune/PCMC, included retest, fixed INR quotes) to be confirmed by Zenforce.
 */
