import type { LocationContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'

export const usaPentest: LocationContent = {
  path: '/locations/usa/penetration-testing',
  keyword: 'penetration testing for US companies',
  kind: 'service-city',
  place: 'USA',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'USA', path: '/locations/usa' },
    { name: 'Penetration testing', path: '/locations/usa/penetration-testing' },
  ],
  meta: {
    title: 'Penetration Testing for US Companies | Offshore | Zenforce',
    description: 'Penetration testing for US companies by a manual-first team in India: overnight testing, SOC 2-ready reports, fixed USD pricing and one overlap call a day.',
  },
  locale: 'en_US',
  contactService: 'Web application pentest',
  zone: { label: 'ET', offsetMinutes: -300 },
  hero: {
    eyebrow: 'USA · Penetration testing',
    title: 'Penetration testing for US companies, without the US price tag',
    highlight: 'without the US price tag',
    intro:
      'Penetration testing for US companies from our team in India gives you manual, senior-led testing of web apps, APIs, cloud and AI features, run overnight on your clock. Reports are built for SOC 2 auditors and enterprise security reviewers, pricing is fixed in USD, and every fix is retested.',
    facts: [
      { label: 'Testing', value: 'Overnight, your time' },
      { label: 'Reports for', value: 'SOC 2, HIPAA, PCI' },
      { label: 'Pricing', value: 'Fixed, USD' },
      { label: 'Retest', value: 'Included' },
    ],
  },
  sections: [
    {
      id: 'us-pentest-why',
      eyebrow: 'Why offshore',
      title: 'Why choose India-based penetration testing for US companies',
      body: [
        'For many US startups and mid-size SaaS companies, the annual pentest is driven by SOC 2 or a large customer, and budgets are tight. An India-based team can deliver the same manual testing depth at a different cost structure, while the time difference keeps testing away from your peak traffic.',
        'What matters is quality, not geography. Our testers work manually and grey-box, focus on authorisation, business logic, cloud privilege paths and AI features, and write reports that US auditors and security reviewers recognise.',
      ],
      glance: [
        { label: 'Typical buyer', value: 'US SaaS, health-tech and fintech' },
        { label: 'Typical driver', value: 'SOC 2, enterprise deal, HIPAA' },
        { label: 'Method', value: 'Manual, grey-box' },
        { label: 'Communication', value: 'Slack/Teams + morning overlap call' },
      ],
    },
    {
      id: 'us-pentest-security',
      eyebrow: 'Data handling',
      title: 'Handling your data responsibly from offshore',
      body: [
        'Testing from outside the US raises fair questions about data. We test from fixed, documented source IPs, use only the test accounts you provide, avoid downloading production data beyond what proves a finding, and delete evidence on an agreed schedule. Where PHI may be involved, we sign a business associate agreement.',
      ],
    },
  ],
  process: {
    title: 'US pentest workflow',
    intro: 'Five steps, one daily overlap.',
    items: [
      { title: 'Scope in your morning', body: 'Targets, accounts, rules of engagement.' },
      { title: 'Fixed USD quote', body: 'MSA, NDA and BAA if needed.' },
      { title: 'Overnight testing', body: 'Critical findings escalated immediately.' },
      { title: 'Report', body: 'Executive summary plus technical detail.' },
      { title: 'Retest & letter', body: 'Fix verification for your auditor.' },
    ],
  },
  services: {
    title: 'Pentest scopes for US companies',
    intro: 'Choose one or combine.',
    items: [
      card(svc.web, 'SaaS and web applications.'),
      card(svc.api, 'REST and GraphQL APIs.'),
      card(svc.cloud, 'AWS, Azure and GCP.'),
      card(svc.llm, 'LLM features and agents.'),
      card(svc.mobile, 'iOS and Android apps.'),
      card(svc.external, 'External network perimeter.'),
    ],
  },
  caseStudy: cases.awsCi,
  faqs: [
    { question: 'Is offshore penetration testing accepted for SOC 2?', answer: 'Yes. Auditors look at the scope, methodology, independence and quality of the test, not the tester’s location.' },
    { question: 'How do you protect our data?', answer: 'Fixed source IPs, provided test accounts only, minimal data retrieval, encrypted evidence storage and deletion on an agreed schedule.' },
    { question: 'When does testing happen?', answer: 'Mostly during your night. We agree windows and an on-call contact for critical findings.' },
    { question: 'Do you include a retest?', answer: 'Yes, one retest of reported findings is included.' },
  ],
  related: [
    { label: 'USA', links: [{ href: '/locations/usa', label: 'Cybersecurity services for US companies' }] },
    { label: 'Pentesting in depth', links: [svc.pentest, { href: posts.awsPentest.href, label: posts.awsPentest.title }, { href: posts.socVsIso.href, label: posts.socVsIso.title }] },
  ],
  references: [
    { name: 'AICPA — SOC 2 overview', href: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2' },
    { name: 'OWASP — Web Security Testing Guide', href: 'https://owasp.org/www-project-web-security-testing-guide/' },
  ],
  cta: {
    title: 'Get a pentest your auditor accepts, at an',
    highlight: 'offshore',
    suffix: ' price.',
    description: 'Tell us your stack and deadline. You get a fixed USD quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): SOC 2 — src/data/compliance/soc-2.ts; OWASP WSTG.
 * Business terms (USD pricing, included retest, BAA, data-handling practices) to be confirmed by Zenforce.
 */
