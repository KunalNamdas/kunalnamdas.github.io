import type { IndustryContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { reg } from './_regs'

export const saas: IndustryContent = {
  path: '/industries/saas',
  keyword: 'SaaS security testing',
  name: 'SaaS',
  meta: {
    title: 'SaaS Security Testing | Pentest for SOC 2 & ISO | Zenforce',
    description: 'SaaS security testing for multi-tenant products: tenant isolation, API and cloud pentesting and AI feature tests, plus SOC 2 and ISO 27001 evidence for buyers.',
  },
  contactService: 'Web application pentest',
  hero: {
    eyebrow: 'Industries · SaaS',
    title: 'SaaS security testing that unblocks enterprise deals',
    highlight: 'unblocks enterprise deals',
    intro:
      'For a SaaS company, security is a sales requirement. SaaS security testing proves that one customer can never see another’s data, that your APIs and cloud hold up, and that new AI features do not leak. We test like attackers and package the results for SOC 2 auditors, ISO 27001 certification bodies and the security questionnaires that slow your deals.',
    facts: [
      { label: 'Top risk', value: 'Tenant isolation' },
      { label: 'Buyers ask for', value: 'SOC 2 / ISO 27001' },
      { label: 'New surface', value: 'AI features' },
      { label: 'Report', value: 'Shareable summary' },
    ],
  },
  overview: {
    title: 'Why SaaS security testing needs a different approach',
    body: [
      'Multi-tenant SaaS concentrates risk. Every customer’s data sits behind the same application, APIs and cloud account, separated by authorisation logic your team wrote. A single missed tenant check can expose every customer at once, and enterprise buyers know it. That is why their security reviews ask for recent penetration tests, SOC 2 reports and ISO 27001 certificates before signing.',
      'Indian SaaS companies selling abroad face a second layer: GDPR obligations as a processor for EU customers, HIPAA business associate terms for US health customers, and DPDP for Indian users. Each brings contractual security requirements that testing evidence helps you meet.',
      'The attack surface keeps moving. Weekly releases, new integrations, SSO and SCIM, public APIs and now AI copilots and agents all change what an attacker can reach. We scope testing around the features buyers care about and repeat it on a cadence that matches your release cycle.',
    ],
    glance: [
      { label: 'Typical scope', value: 'Web app, public API, admin console, cloud' },
      { label: 'Key test', value: 'Cross-tenant access across all roles' },
      { label: 'Evidence', value: 'Pentest report, executive summary, retest letter' },
      { label: 'Frameworks', value: 'SOC 2, ISO 27001, GDPR, DPDP' },
    ],
  },
  regulations: {
    title: 'Frameworks SaaS companies are asked for',
    intro: 'Mostly customer-driven, with privacy law depending on where your users are.',
    items: [
      reg.soc2('The default request from US enterprise buyers; testing evidences CC4.1 and CC7.1.', 'Customer-driven'),
      reg.iso27001('Common in India, Europe and the Middle East; Annex A 8.8 and 8.29 call for vulnerability management and security testing.', 'Customer-driven'),
      reg.gdpr('Applies when you process EU personal data; Article 32 requires regular testing of security measures.', 'If applicable'),
      reg.dpdp('Applies to personal data of Indian users, often as a Data Processor for your customers.', 'Mandatory'),
      reg.certIn('Six-hour incident reporting and 180-day log retention for systems in India.', 'Mandatory'),
      reg.iso42001('Emerging request for AI-first SaaS products.', 'Voluntary'),
    ],
  },
  attackPaths: {
    title: 'How SaaS products get breached',
    intro: 'The three paths we test first.',
    paths: [
      { title: 'Cross-tenant data access', steps: ['Sign up for a free trial tenant', 'Swap tenant or object IDs in API calls', 'Read another customer’s records'], impact: 'Every customer exposed at once' },
      { title: 'Prompt injection in an AI copilot', steps: ['Upload a document with hidden instructions', 'The copilot follows them via a tool call', 'Data is sent to an external URL'], impact: 'Silent data exfiltration' },
      { title: 'CI token to cloud admin', steps: ['Find a long-lived token in build logs', 'Assume an over-permissive deploy role', 'Gain cloud admin'], impact: 'Full platform compromise' },
    ],
  },
  priorities: {
    title: 'What SaaS teams should test first',
    intro: 'Highest-impact areas for multi-tenant products.',
    items: [
      { title: 'Tenant isolation', body: 'Every endpoint tested across tenants and roles.' },
      { title: 'Public API', body: 'Authentication, rate limits and mass assignment.' },
      { title: 'SSO, SCIM and invites', body: 'Account linking, takeover and privilege escalation.' },
      { title: 'AI features', body: 'Prompt injection, data leakage and excessive agency.' },
      { title: 'Cloud and CI/CD', body: 'Secrets, roles and pipeline integrity.' },
      { title: 'Admin and support tools', body: 'Internal consoles with broad access.' },
    ],
  },
  services: {
    title: 'Recommended services for SaaS',
    intro: 'Often scoped as an annual pentest plus release-driven retests.',
    items: [
      card(svc.web, 'Multi-tenant application testing with a cross-tenant focus.'),
      card(svc.api, 'Public and internal API testing against the OWASP API Top 10.'),
      card(svc.llm, 'Testing of copilots, chatbots and agents in your product.'),
      card(svc.cloud, 'Cloud and CI/CD privilege escalation.'),
      card({ href: '/compliance/soc-2', label: 'SOC 2 readiness' }, 'Readiness, pentest and evidence for your CPA firm.'),
      card({ href: '/compliance/iso-27001', label: 'ISO 27001 certification readiness' }, 'ISMS build and Annex A evidence.'),
    ],
  },
  caseStudy: cases.soc2,
  faqs: [
    { question: 'Will a pentest report help with enterprise security questionnaires?', answer: 'Yes. We provide a shareable executive summary and a retest letter that buyers accept, alongside the detailed technical report for your team.' },
    { question: 'How often should a SaaS company pentest?', answer: 'At least annually and after major changes such as new authentication flows, APIs or AI features. Many teams add lighter release-driven tests.' },
    { question: 'Do we need SOC 2 or ISO 27001?', answer: 'US buyers usually ask for SOC 2; buyers in India, Europe and the Middle East often prefer ISO 27001. Many SaaS companies end up with both.' },
    { question: 'Can you test our AI features?', answer: 'Yes. We test LLM features for prompt injection, data leakage, insecure output handling and excessive agency.' },
    { question: 'Do you need source code?', answer: 'Not required, but grey-box testing with documentation and test accounts in multiple tenants finds more in the same time.' },
  ],
  posts: [posts.socVsIso, posts.apiChecklist, posts.owaspLlm],
  references: [
    { name: 'AICPA — SOC 2 overview', href: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2' },
    { name: 'ISO — ISO/IEC 27001', href: 'https://www.iso.org/standard/27001' },
    { name: 'OWASP — API Security Top 10 (2023)', href: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/' },
    { name: 'OWASP — Top 10 for LLM Applications', href: 'https://genai.owasp.org/llm-top-10/' },
  ],
  cta: {
    title: 'Close the deal that is waiting on',
    highlight: 'security',
    suffix: '.',
    description: 'Tell us about your product and the buyer asking. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): see src/data/compliance/soc-2.ts, iso-27001.ts, gdpr.ts, dpdp-act.ts, cert-in.ts.
 * - OWASP API Security Top 10 2023: https://owasp.org/API-Security/editions/2023/en/0x11-t10/
 * - OWASP Top 10 for LLM Applications: https://genai.owasp.org/llm-top-10/
 */
