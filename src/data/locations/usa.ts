import type { LocationContent } from '../landing-types'
import { cases } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from '../industries/_regs'
import { countries, without } from './_common'

export const usa: LocationContent = {
  path: '/locations/usa',
  keyword: 'cybersecurity services for US companies',
  kind: 'country',
  place: 'USA',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'USA', path: '/locations/usa' },
  ],
  meta: {
    title: 'Cybersecurity Services for US Companies | Zenforce',
    description: 'Cybersecurity services for US companies from an India-based team: overnight pentests, SOC 2, HIPAA and PCI DSS readiness, and reports ready each morning.',
  },
  locale: 'en_US',
  contactService: 'Web application pentest',
  zone: { label: 'ET', offsetMinutes: -300 },
  hero: {
    eyebrow: 'USA · Served remotely from India',
    title: 'Cybersecurity services for US companies, while you sleep',
    highlight: 'while you sleep',
    intro:
      'India is 9.5 to 10.5 hours ahead of US Eastern time, which turns the time difference into an advantage. Our cybersecurity services for US companies run overnight on your clock: testing happens outside your peak hours, and findings are waiting when your team logs on. We support SOC 2, HIPAA and PCI DSS programmes with testing your auditors accept.',
    facts: [
      { label: 'Time zone', value: 'Follow-the-sun' },
      { label: 'Frameworks', value: 'SOC 2, HIPAA, PCI DSS' },
      { label: 'Overlap call', value: 'Your morning' },
      { label: 'Quotes', value: 'USD' },
    ],
  },
  sections: [
    {
      id: 'us-model',
      eyebrow: 'Follow-the-sun',
      title: 'How cybersecurity services for US companies work across time zones',
      body: [
        'Penetration testing against production or staging is least disruptive when your users and engineers are offline. With our team in India, testing naturally runs during your night. Critical findings are sent immediately to an agreed on-call contact, and a short daily summary lands in your inbox before your morning stand-up.',
        'We schedule one overlap call at the start of your day, early morning Eastern or late evening India time, for kickoff, daily check-ins when needed and the final readout.',
      ],
      glance: [
        { label: 'Testing window', value: 'US night / India day' },
        { label: 'Overlap', value: 'Your early morning' },
        { label: 'Critical issues', value: 'Reported immediately' },
        { label: 'Contracts', value: 'MSA, NDA, BAA where needed' },
      ],
    },
    {
      id: 'us-compliance',
      eyebrow: 'US frameworks',
      title: 'SOC 2, HIPAA, PCI DSS and state privacy laws',
      body: [
        'US buyers expect a SOC 2 report from SaaS vendors, issued by a licensed CPA firm; our pentest and readiness work feed directly into it. Health-tech companies handling PHI need a HIPAA Security Rule risk analysis and business associate agreements; HHS proposed stronger testing requirements in 2025, which were not final as of December 2026. Merchants and payment providers follow PCI DSS v4.0.1.',
        'Privacy is regulated state by state, with a growing number of US states passing comprehensive consumer privacy laws alongside sector rules. We focus on the security obligations those laws share: reasonable safeguards, testing and breach readiness, and leave legal interpretation to your counsel.',
      ],
    },
  ],
  regulations: {
    title: 'US frameworks we support',
    intro: 'Mostly customer-driven, plus sector law.',
    items: [
      reg.soc2('Default security evidence for US B2B buyers; reports issued by licensed CPA firms.', 'Customer-driven'),
      reg.hipaa('For PHI handled by covered entities and business associates; 2025 proposed rule not final as of December 2026.', 'If applicable'),
      reg.pci('For merchants and service providers handling card data.', 'If applicable'),
      reg.nist('Common language for US enterprise security reviews.', 'Voluntary'),
      { name: 'State consumer privacy laws', note: 'A growing number of US states have comprehensive privacy laws with reasonable-security duties. Confirm applicability with US counsel.', tag: 'If applicable' },
    ],
  },
  industries: {
    title: 'US sectors we serve',
    intro: 'Mostly technology-led companies.',
    items: [
      { title: 'B2B SaaS', body: 'SOC 2-driven pentests and readiness.' },
      { title: 'Health-tech', body: 'HIPAA risk analysis and PHI testing.' },
      { title: 'Fintech and payments', body: 'PCI DSS and API security.' },
      { title: 'AI startups', body: 'LLM and agent testing.' },
      { title: 'E-commerce', body: 'Checkout and account security.' },
      { title: 'Companies with India teams', body: 'Testing for US firms with Indian engineering centres.' },
    ],
  },
  process: {
    title: 'A US engagement, step by step',
    intro: 'Built around a single daily overlap.',
    items: [
      { title: 'Scoping call', body: 'In your morning; scope and rules of engagement.' },
      { title: 'Fixed USD quote', body: 'MSA, NDA and BAA as needed.' },
      { title: 'Overnight testing', body: 'Outside your peak hours.' },
      { title: 'Daily summary', body: 'Waiting when you log on.' },
      { title: 'Readout & retest', body: 'Video readout; fixes verified.' },
    ],
  },
  services: {
    title: 'Services for US companies',
    intro: 'Delivered remotely from India.',
    items: [
      card({ href: '/locations/usa/penetration-testing', label: 'Penetration testing for US companies' }, 'Our dedicated US pentest page.'),
      card({ href: '/compliance/soc-2', label: 'SOC 2 readiness' }, 'Readiness and pentest evidence.'),
      card({ href: '/compliance/hipaa', label: 'HIPAA compliance consultant' }, 'Risk analysis and safeguards.'),
      card({ href: '/compliance/pci-dss', label: 'PCI DSS compliance' }, 'v4.0.1 testing evidence.'),
      card(svc.llm, 'LLM and agent security testing.'),
      card(svc.cloud, 'AWS, Azure and GCP testing.'),
    ],
  },
  caseStudy: cases.soc2,
  faqs: [
    { question: 'Do you have a US office?', answer: 'No. We serve US clients remotely from India.' },
    { question: 'How do you handle the time difference?', answer: 'Testing runs during your night, critical issues are escalated immediately to an on-call contact, and we hold one overlap call in your morning.' },
    { question: 'Will our SOC 2 auditor accept your pentest?', answer: 'Yes. Our reports include methodology, scope, findings, remediation and retest evidence in the format auditors expect. The SOC 2 report itself is issued by a licensed CPA firm.' },
    { question: 'Will you sign a BAA?', answer: 'Where testing may involve PHI, yes, we can sign a business associate agreement.' },
    { question: 'Do you invoice in USD?', answer: 'Yes, US engagements are quoted and invoiced in USD.' },
  ],
  related: [
    { label: 'US services', links: [{ href: '/locations/usa/penetration-testing', label: 'Penetration testing for US companies' }] },
    { label: 'Other countries', links: without(countries, '/locations/usa') },
    { label: 'Our base', links: [{ href: '/locations/pune', label: 'Pune head office' }] },
  ],
  references: [
    { name: 'AICPA — SOC 2 overview', href: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2' },
    { name: 'HHS — HIPAA Security Rule NPRM fact sheet', href: 'https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/factsheet/index.html' },
    { name: 'PCI SSC — Document Library', href: 'https://www.pcisecuritystandards.org/document_library/' },
    { name: 'NIST — CSF 2.0', href: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf' },
  ],
  cta: {
    title: 'Wake up to your',
    highlight: 'findings',
    suffix: '.',
    description: 'Tell us your stack and which framework you are working towards. You get a scoped plan and a fixed USD quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/soc-2.ts, hipaa.ts (NPRM not final; RIN 0945-AA22),
 * pci-dss.ts (v4.0.1), nist-csf.ts. State privacy laws: no count is given because sources disagree.
 * IST = UTC+5:30; ET = UTC-5 (EST) / UTC-4 (EDT), so IST is 10.5h / 9.5h ahead.
 * Business terms (USD invoicing, willingness to sign BAAs) to be confirmed by Zenforce.
 */
