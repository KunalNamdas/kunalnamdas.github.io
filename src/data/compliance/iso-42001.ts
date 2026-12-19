import type { ComplianceContent } from '../landing-types'
import { cases, industries, posts } from '../link-index'
import { svc } from './_links'

export const iso42001: ComplianceContent = {
  path: '/compliance/iso-42001',
  keyword: 'ISO 42001 certification',
  shortName: 'ISO 42001',
  category: 'International standard',
  serviceType: 'ISO/IEC 42001 AI management system readiness',
  crumbs: [
    { name: 'Compliance', path: '/compliance' },
    { name: 'ISO 42001', path: '/compliance/iso-42001' },
  ],
  meta: {
    title: 'ISO 42001 Certification Readiness | AI Management | Zenforce',
    description: 'ISO 42001 certification readiness for AI products: AI management system design, AI risk and impact assessment, LLM security testing and audit preparation.',
  },
  contactService: 'AI / LLM security testing',
  hero: {
    eyebrow: 'ISO/IEC 42001:2023 · AI management systems',
    title: 'ISO 42001 certification readiness with real AI testing behind it',
    highlight: 'real AI testing behind it',
    intro:
      'ISO/IEC 42001 is the first international management system standard for artificial intelligence. Preparing for ISO 42001 certification means building an AI management system: policies, roles, AI risk and impact assessments and lifecycle controls for the AI you build or use. We design it with you and back it with offensive testing of your models, prompts, agents and data pipelines, so your controls are proven, not just written.',
    facts: [
      { label: 'Standard', value: 'ISO/IEC 42001:2023' },
      { label: 'Type', value: 'Management system' },
      { label: 'Certifiable', value: 'Yes, by accredited bodies' },
      { label: 'AI testing', value: 'Included' },
    ],
  },
  heroControls: ['AI policy & objectives', 'AI risk assessment', 'AI system impact assessment', 'Lifecycle & data controls', 'Third-party AI oversight'],
  issuer: 'Accredited certification body',
  overview: {
    title: 'What ISO 42001 certification asks of an AI organisation',
    body: [
      'ISO/IEC 42001:2023 specifies requirements for establishing, implementing, maintaining and continually improving an artificial intelligence management system (AIMS). It follows the same harmonized structure as ISO 27001, with clauses on context, leadership, planning, support, operation, performance evaluation and improvement, so organisations already certified to ISO 27001 can integrate the two.',
      'What is distinctive is the focus on AI-specific risks and impacts. Organisations assess risks from developing, providing or using AI systems, and assess the potential impacts of those systems on individuals, groups and society. Annex A provides reference controls covering AI policy, internal organisation, resources, impact assessment, the AI system lifecycle, data for AI systems, information for interested parties, use of AI systems and third-party relationships.',
      'Certification is voluntary and performed by certification bodies. Customers increasingly ask for it, especially enterprises buying AI features and regulated buyers who need assurance that vendors manage AI risks responsibly. It also gives you a structured way to respond to emerging AI regulation in different markets.',
      'Security is where many AI management systems are weakest. Policies say prompts are protected and agents are least-privilege, but nobody has tried to break them. Our readiness work is paired with LLM penetration testing and AI red teaming against the OWASP Top 10 for LLM Applications, which gives your auditor real evidence that controls work.',
    ],
    glance: [
      { label: 'Published', value: '2023' },
      { label: 'Structure', value: 'Harmonized structure, like ISO 27001' },
      { label: 'Certification', value: 'Voluntary, by certification bodies' },
      { label: 'Key assessments', value: 'AI risk and AI system impact' },
      { label: 'Our role', value: 'AIMS design, AI testing and audit support' },
    ],
  },
  whoNeeds: {
    title: 'Who should pursue ISO 42001',
    intro: 'Anyone whose customers ask how their AI is governed.',
    items: [
      { title: 'AI-first SaaS', body: 'Products built on LLMs, RAG or agents sold to enterprises.' },
      { title: 'Model and platform providers', body: 'Teams training or fine-tuning models for others.' },
      { title: 'Regulated adopters', body: 'BFSI and healthcare organisations deploying AI in decisions.' },
      { title: 'IT services and GCCs', body: 'Building AI systems for global clients.' },
      { title: 'ISO 27001-certified companies', body: 'Extending an existing ISMS to cover AI.' },
      { title: 'Companies facing AI regulation', body: 'Preparing for new AI laws in export markets.' },
    ],
  },
  auditor: {
    title: 'What a certification auditor looks for',
    intro: 'Stage 1 checks design; Stage 2 checks that the AIMS operates.',
    items: [
      { title: 'Scope and context', body: 'Which AI systems and roles (developer, provider, user) are in scope.' },
      { title: 'AI policy and objectives', body: 'Leadership commitment and measurable objectives.' },
      { title: 'Risk and impact assessments', body: 'Performed, documented and acted on for each AI system.' },
      { title: 'Lifecycle controls', body: 'Design, data, testing, deployment and monitoring of AI systems.' },
      { title: 'Third-party AI', body: 'Oversight of model providers, APIs and data suppliers.' },
      { title: 'Internal audit and review', body: 'Evidence the AIMS is evaluated and improved.' },
    ],
  },
  readiness: {
    title: 'A 20-week ISO 42001 readiness plan',
    intro: 'Faster if you already run ISO 27001.',
    unit: 'Week',
    total: 20,
    phases: [
      { start: 0, end: 3, title: 'Scope & AI inventory', body: 'AI systems, roles and interested parties.' },
      { start: 2, end: 7, title: 'Risk & impact assessment', body: 'AI risks and impacts for each system.' },
      { start: 5, end: 12, title: 'Controls & policies', body: 'Annex A controls selected and implemented.' },
      { start: 9, end: 14, title: 'AI security testing', body: 'LLM pentest and red teaming of in-scope systems.' },
      { start: 13, end: 17, title: 'Internal audit', body: 'AIMS audited and management review held.' },
      { start: 17, end: 20, title: 'Certification support', body: 'Stage 1 and Stage 2 preparation.' },
    ],
  },
  vaptMap: {
    title: 'How AI testing evidences ISO 42001 controls',
    intro: 'Annex A areas mapped to concrete offensive testing.',
    refLabel: 'Annex A area',
    rows: [
      { ref: 'AI system lifecycle', requirement: 'Verification and validation of AI systems before and after deployment.', evidence: 'LLM penetration testing against the OWASP Top 10 for LLM Applications.' },
      { ref: 'Data for AI systems', requirement: 'Data quality, provenance and protection.', evidence: 'RAG and training-data leakage and poisoning tests.' },
      { ref: 'Impact assessment', requirement: 'Assess impacts on individuals and society.', evidence: 'Red-team scenarios for harmful output and misuse feed impact assessments.' },
      { ref: 'Use of AI systems', requirement: 'Responsible use within intended purpose.', evidence: 'Jailbreak and guardrail-bypass testing.' },
      { ref: 'Third-party relationships', requirement: 'Manage risks from AI suppliers.', evidence: 'Testing of model API, plugin and MCP integrations.' },
      { ref: 'Clause 9.1', requirement: 'Monitoring, measurement, analysis and evaluation.', evidence: 'Repeatable test suites tracked over releases.' },
    ],
    note: 'Area names summarise ISO/IEC 42001:2023 Annex A. The standard is copyright ISO; we do not reproduce control text.',
  },
  deliverables: {
    title: 'What you get',
    intro: 'An AIMS that operates and evidence that it works.',
    items: [
      { title: 'AI system inventory', body: 'Systems, roles and scope statement.' },
      { title: 'Risk & impact assessments', body: 'For each in-scope AI system.' },
      { title: 'Statement of applicability', body: 'Annex A controls with justifications.' },
      { title: 'AI security test report', body: 'LLM pentest and red-team findings.' },
      { title: 'Policy set', body: 'AI policy and supporting procedures.' },
      { title: 'Internal audit report', body: 'Ready for Stage 1.' },
    ],
  },
  failures: {
    title: 'Where ISO 42001 projects stall',
    intro: 'Common gaps in early adopters.',
    items: [
      { title: 'No AI inventory', body: 'Shadow AI tools and features nobody listed.' },
      { title: 'Impact assessments skipped', body: 'Risk registers that ignore impacts on people.' },
      { title: 'Untested guardrails', body: 'Controls asserted but never attacked.' },
      { title: 'Supplier blind spots', body: 'Model providers treated as out of scope.' },
      { title: 'Separate from ISMS', body: 'Duplicate processes instead of integrating with ISO 27001.' },
      { title: 'One-off testing', body: 'No re-testing as models and prompts change.' },
    ],
  },
  honesty:
    'ISO 42001 certificates are issued by certification bodies, not by Zenforce. We provide readiness, AIMS implementation support, AI security testing and audit support. We do not reproduce ISO standard text; buy the standard from ISO or your national body.',
  faqs: [
    { question: 'What is ISO 42001?', answer: 'ISO/IEC 42001:2023 is an international standard that specifies requirements for an AI management system: establishing, implementing, maintaining and continually improving how an organisation develops, provides or uses AI.' },
    { question: 'Is ISO 42001 certification mandatory?', answer: 'No, it is voluntary. Customers and partners increasingly request it as assurance of responsible AI governance.' },
    { question: 'Can ISO 42001 be combined with ISO 27001?', answer: 'Yes. Both use the harmonized management system structure, so many organisations run an integrated management system and combined audits.' },
    { question: 'How long does ISO 42001 readiness take?', answer: 'Typically four to six months, faster with an existing ISO 27001 ISMS. It depends on the number and complexity of AI systems in scope.' },
    { question: 'Does ISO 42001 require AI penetration testing?', answer: 'It requires verification, validation and risk treatment for AI systems but does not prescribe methods. Offensive AI testing is the most convincing evidence for security-related controls.' },
  ],
  related: {
    services: [svc.llm, svc.aiRed, svc.aiGov, svc.ai],
    compliance: ['/compliance/iso-27001', '/compliance/nist-csf', '/compliance/gdpr', '/compliance/gap-assessment'],
    industries: [industries.saas, industries.fintech, industries.healthcare],
    posts: [posts.owaspLlm, posts.pentestChatbot, posts.iso27001India],
  },
  caseStudy: cases.llmPdf,
  references: [
    { name: 'ISO — ISO/IEC 42001:2023', href: 'https://www.iso.org/standard/42001' },
    { name: 'ISO — ISO/IEC 42001 explained', href: 'https://www.iso.org/insights/iso-42001-explained' },
    { name: 'OWASP — Top 10 for LLM Applications', href: 'https://genai.owasp.org/llm-top-10/' },
  ],
  cta: {
    title: 'Govern your AI, then',
    highlight: 'prove it',
    suffix: '.',
    description: 'Tell us which AI systems you build or use. You get an AIMS readiness plan and a fixed testing quote, usually within 24 hours.',
  },
}

/*
 * Sources (verified December 2026):
 * - ISO standard page and "ISO/IEC 42001 explained": requirements for establishing, implementing, maintaining and
 *   continually improving an AIMS; harmonized structure; voluntary certification.
 *   https://www.iso.org/standard/42001  https://www.iso.org/insights/iso-42001-explained
 * - Annex A area names summarised from publicly available ISO overviews (not reproduced verbatim).
 * - OWASP Top 10 for LLM Applications: https://genai.owasp.org/llm-top-10/
 */
