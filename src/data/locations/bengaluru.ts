import type { LocationContent } from '../landing-types'
import { cases } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from '../industries/_regs'
import { indiaCities, without } from './_common'

export const bengaluru: LocationContent = {
  path: '/locations/bengaluru',
  keyword: 'penetration testing in Bengaluru',
  kind: 'india-city',
  place: 'Bengaluru',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Bengaluru', path: '/locations/bengaluru' },
  ],
  meta: {
    title: 'Penetration Testing in Bengaluru | SaaS & AI | Zenforce',
    description: 'Penetration testing in Bengaluru for SaaS, GCC and AI teams, delivered remotely: multi-tenant app, API, cloud and LLM testing with SOC 2-ready evidence.',
  },
  locale: 'en_IN',
  contactService: 'Web application pentest',
  hero: {
    eyebrow: 'Bengaluru · Served remotely',
    title: 'Penetration testing in Bengaluru for SaaS and AI teams',
    highlight: 'SaaS and AI teams',
    intro:
      'Bengaluru builds much of India’s SaaS, GCC and AI product work, and sells it to customers who demand security evidence. We deliver penetration testing in Bengaluru remotely from Pune: multi-tenant applications, APIs, cloud and LLM features, with reports ready for SOC 2 auditors and enterprise security reviews.',
    facts: [
      { label: 'Focus', value: 'SaaS, GCCs, AI' },
      { label: 'Evidence', value: 'SOC 2, ISO 27001' },
      { label: 'AI testing', value: 'OWASP LLM Top 10' },
      { label: 'Delivery', value: 'Remote from Pune' },
    ],
  },
  sections: [
    {
      id: 'bengaluru-saas',
      eyebrow: 'Bengaluru tech',
      title: 'What product teams need from penetration testing in Bengaluru',
      body: [
        'Bengaluru’s product companies, from Koramangala and HSR Layout startups to large GCCs in Whitefield, Outer Ring Road and Manyata, share a pattern: fast releases, cloud-native stacks, global customers and, increasingly, AI features built on LLMs, RAG and agents. Their pentests have to keep up.',
        'That means grey-box testing focused on tenant isolation, authorisation and logic; cloud privilege paths in CI/CD; and AI-specific testing for prompt injection, data leakage and excessive agency. Reports need to satisfy a SOC 2 auditor and a Fortune 500 security reviewer in the same document.',
      ],
      glance: [
        { label: 'Hubs', value: 'Whitefield, ORR, Koramangala, HSR, Manyata' },
        { label: 'Stack', value: 'Cloud-native SaaS, APIs, LLM features' },
        { label: 'Buyers ask for', value: 'SOC 2 Type II, pentest letter, ISO 27001' },
        { label: 'Delivery', value: 'Remote, IST; on-site on request' },
      ],
    },
    {
      id: 'bengaluru-ai',
      eyebrow: 'AI products',
      title: 'Testing AI features before your customers do',
      body: [
        'Many Bengaluru teams are shipping copilots, chatbots and agents faster than security reviews can follow. We test them against the OWASP Top 10 for LLM Applications, including indirect prompt injection through documents and web content, tool abuse in agents and data leakage across tenants in RAG pipelines.',
        'Where customers ask how your AI is governed, ISO 42001 readiness can follow the testing.',
      ],
    },
  ],
  regulations: {
    title: 'Frameworks Bengaluru companies face',
    intro: 'Mostly customer-driven, plus Indian law.',
    items: [
      reg.soc2('The default request from US enterprise buyers.', 'Customer-driven'),
      reg.iso27001('Common for GCCs and for buyers in Europe, the Middle East and India.', 'Customer-driven'),
      reg.iso42001('Emerging request for AI-first products.', 'Voluntary'),
      reg.dpdp('Applies to personal data of Indian users, often as a processor.', 'Mandatory'),
      reg.gdpr('For EU customers’ data.', 'If applicable'),
    ],
  },
  industries: {
    title: 'Bengaluru sectors we serve',
    intro: 'Technology-led companies first.',
    items: [
      { title: 'B2B SaaS', body: 'Multi-tenant platforms selling globally.' },
      { title: 'Global capability centres', body: 'Client and parent-mandated testing.' },
      { title: 'AI startups', body: 'LLM, RAG and agent products.' },
      { title: 'Fintech', body: 'Payments, lending and wealth platforms.' },
      { title: 'Consumer internet', body: 'Commerce, delivery and mobility apps.' },
      { title: 'Health-tech', body: 'Platforms serving Indian and US providers.' },
    ],
  },
  services: {
    title: 'Services for Bengaluru',
    intro: 'Delivered remotely from Pune.',
    items: [
      card(svc.web, 'Multi-tenant SaaS testing.'),
      card(svc.api, 'Public and internal APIs.'),
      card(svc.llm, 'LLM features, RAG and agents.'),
      card(svc.cloud, 'Cloud and CI/CD privilege paths.'),
      card({ href: '/compliance/soc-2', label: 'SOC 2 readiness' }, 'Readiness and pentest evidence for your CPA firm.'),
      card(svc.aiRed, 'Guardrail and jailbreak testing.'),
    ],
  },
  caseStudy: cases.llmPdf,
  faqs: [
    { question: 'Do you have an office in Bengaluru?', answer: 'No. We are based in Pune and serve Bengaluru clients remotely, travelling on-site on request.' },
    { question: 'Can you test our AI copilot?', answer: 'Yes. We test LLM features against the OWASP Top 10 for LLM Applications, including prompt injection, data leakage and agent tool abuse.' },
    { question: 'Will your report satisfy our SOC 2 auditor?', answer: 'Yes. Reports include an executive summary, detailed findings and a retest letter suitable for SOC 2 and customer reviews.' },
    { question: 'Do you work with GCCs?', answer: 'Yes. We align with parent-company testing standards and report formats where required.' },
  ],
  related: [
    { label: 'Other cities', links: without(indiaCities, '/locations/bengaluru') },
    { label: 'For Bengaluru teams', links: [{ href: '/industries/saas', label: 'SaaS security testing' }, { href: '/ai-security', label: 'AI penetration testing' }, { href: '/compliance/iso-42001', label: 'ISO 42001' }] },
  ],
  references: [
    { name: 'OWASP — Top 10 for LLM Applications', href: 'https://genai.owasp.org/llm-top-10/' },
    { name: 'AICPA — SOC 2 overview', href: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2' },
  ],
  cta: {
    title: 'Ship the next release with',
    highlight: 'evidence',
    suffix: '.',
    description: 'Tell us about your product and the buyers asking. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/soc-2.ts, iso-27001.ts, iso-42001.ts, dpdp-act.ts,
 * gdpr.ts; OWASP LLM Top 10. Bengaluru area names are public place names; no statistics claimed. No office claimed.
 */
