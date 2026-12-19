import type { LocationContent } from '../landing-types'
import { cases, posts } from '../link-index'
import { card, svc } from '../compliance/_links'
import { puneServicePages, without } from './_common'

export const punePentest: LocationContent = {
  path: '/locations/pune/penetration-testing',
  keyword: 'penetration testing company in Pune',
  kind: 'service-city',
  place: 'Pune',
  crumbs: [
    { name: 'Locations', path: '/locations' },
    { name: 'Pune', path: '/locations/pune' },
    { name: 'Penetration testing', path: '/locations/pune/penetration-testing' },
  ],
  meta: {
    title: 'Penetration Testing Company in Pune | Manual | Zenforce',
    description: 'A penetration testing company in Pune for SaaS, GCC and product teams: manual web, API, cloud and AI testing, attack-chain reports and on-site workshops.',
  },
  locale: 'en_IN',
  contactService: 'Web application pentest',
  hero: {
    eyebrow: 'Pune · Penetration testing',
    title: 'A penetration testing company in Pune for teams that ship weekly',
    highlight: 'teams that ship weekly',
    intro:
      'Pune’s product companies and GCCs release constantly, so their attack surface changes every sprint. As a penetration testing company in Pune, we focus on manual, attacker-style testing of the things scanners miss: broken authorisation, business logic, cloud privilege paths and AI features. Then we sit with your developers to fix them.',
    facts: [
      { label: 'Style', value: 'Manual-first, grey-box' },
      { label: 'Focus', value: 'Logic, authz, cloud, AI' },
      { label: 'Workshops', value: 'On-site in Pune' },
      { label: 'Cadence', value: 'Annual + release-driven' },
    ],
  },
  sections: [
    {
      id: 'product-teams',
      eyebrow: 'For product teams',
      title: 'A penetration testing company in Pune built around product teams',
      body: [
        'Hinjewadi, Baner and Kharadi are full of engineering teams building SaaS products, platforms for global parents and AI features on tight release cycles. A yearly pentest that arrives six weeks after code freeze does not help them. We scope tests around releases: a full annual test for your auditor, and shorter focused tests when you ship a new authentication flow, public API or AI agent.',
        'Grey-box testing gets the most out of limited time. With API documentation, a couple of accounts per role and read access to architecture diagrams, our testers spend their hours on attack chains rather than discovery.',
      ],
      glance: [
        { label: 'Typical scope', value: 'Web app + API + cloud account' },
        { label: 'Access', value: 'Test accounts per role, API docs' },
        { label: 'Findings', value: 'Attack chains with business impact' },
        { label: 'After', value: 'Developer workshop and retest' },
      ],
    },
    {
      id: 'developer-sessions',
      eyebrow: 'Developer sessions',
      title: 'Findings explained in person, not just in a PDF',
      body: [
        'The fastest way to fix a vulnerability is for the developer to watch it being exploited. For Pune clients we run a findings session at your office, demonstrating each critical and high issue and agreeing the fix pattern, so the same mistake does not reappear in the next feature.',
        'For distributed teams with members in Pune and abroad, we run the same session over video at a time that works across time zones.',
      ],
    },
  ],
  process: {
    title: 'How a Pune pentest runs',
    intro: 'Designed for fast-moving engineering teams.',
    items: [
      { title: 'Threat-led scoping', body: 'We start from what an attacker would want from your product.' },
      { title: 'Grey-box testing', body: 'Manual testing with accounts, docs and architecture context.' },
      { title: 'Live critical alerts', body: 'Critical issues reported the same day, not at the end.' },
      { title: 'Developer workshop', body: 'In person in Pune or over video.' },
      { title: 'Retest', body: 'Fixes verified and documented for auditors.' },
    ],
  },
  services: {
    title: 'Penetration testing we deliver from Pune',
    intro: 'Each has its own methodology page.',
    items: [
      card(svc.web, 'Multi-tenant SaaS and complex web apps.'),
      card(svc.api, 'Public, partner and internal APIs.'),
      card(svc.cloud, 'AWS, Azure and GCP privilege paths.'),
      card(svc.llm, 'Chatbots, copilots, RAG and agents.'),
      card(svc.mobile, 'Android and iOS apps.'),
      card(svc.code, 'Source-assisted testing and code review.'),
    ],
  },
  caseStudy: cases.awsCi,
  faqs: [
    { question: 'What makes you different from other penetration testing companies in Pune?', answer: 'Manual, grey-box testing focused on authorisation, logic, cloud and AI; same-day alerts for critical issues; and in-person developer sessions at your Pune office.' },
    { question: 'Do you test AI features?', answer: 'Yes. We test LLM features against the OWASP Top 10 for LLM Applications, including prompt injection, data leakage and excessive agency.' },
    { question: 'Can you test before a release?', answer: 'Yes. Focused pre-release tests are scoped around the changed features and can be scheduled to fit your sprint calendar.' },
    { question: 'Do you need our source code?', answer: 'No, but source access makes testing faster and finds more. Many clients share code for the highest-risk components.' },
    { question: 'Will the report work for SOC 2 or ISO 27001?', answer: 'Yes. Reports include an executive summary and retest letter suitable for auditors and customer security reviews.' },
  ],
  related: [
    { label: 'More from Pune', links: [{ href: '/locations/pune', label: 'Zenforce in Pune' }, ...without(puneServicePages, '/locations/pune/penetration-testing')] },
    { label: 'Penetration testing in depth', links: [svc.pentest, { href: posts.apiChecklist.href, label: posts.apiChecklist.title }, { href: posts.owaspLlm.href, label: posts.owaspLlm.title }] },
  ],
  references: [
    { name: 'OWASP — Web Security Testing Guide', href: 'https://owasp.org/www-project-web-security-testing-guide/' },
    { name: 'OWASP — API Security Top 10 (2023)', href: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/' },
    { name: 'OWASP — Top 10 for LLM Applications', href: 'https://genai.owasp.org/llm-top-10/' },
  ],
  cta: {
    title: 'Test the release before',
    highlight: 'attackers',
    suffix: ' do.',
    description: 'Tell us what you are shipping next. You get a scoped plan and a fixed INR quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026): OWASP WSTG, API Security Top 10 2023 and LLM Top 10 project pages.
 * Business terms (same-day critical alerts, on-site workshops) to be confirmed by Zenforce.
 */
