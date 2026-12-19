import type { ServiceContent } from './types'
import { cases, industries, posts } from '../link-index'

export const aiGovernance: ServiceContent = {
  path: '/ai-security/ai-governance',
  keyword: 'AI governance consulting',
  serviceType: 'AI governance and risk advisory',
  category: 'AI security',
  shortName: 'AI governance',
  crumbs: [
    { name: 'AI security', path: '/ai-security' },
    { name: 'AI governance', path: '/ai-security/ai-governance' },
  ],
  meta: {
    title: 'AI Governance Consulting: ISO 42001 & EU AI Act | Zenforce',
    description: 'AI governance consulting for ISO/IEC 42001 readiness, NIST AI RMF and EU AI Act preparation: AI inventory, risk assessment, policies and controls that work.',
  },
  ctaLabel: 'Talk to us about AI governance',
  contactService: 'AI / LLM security testing',

  hero: {
    eyebrow: 'AI governance · ISO/IEC 42001 · NIST AI RMF · EU AI Act',
    title: 'AI governance consulting that engineers can actually follow',
    highlight: 'actually follow',
    intro:
      'AI governance consulting helps you use AI responsibly without slowing your teams down. We build a practical AI management system around ISO/IEC 42001, the NIST AI Risk Management Framework and, where it applies to you, EU AI Act requirements: an inventory of your AI systems, risk and impact assessments, policies, controls and evidence, grounded in the security testing we do every day.',
    facts: [
      { label: 'Frameworks', value: 'ISO/IEC 42001 · NIST AI RMF' },
      { label: 'Regulation', value: 'EU AI Act readiness' },
      { label: 'Model', value: 'Readiness project or advisory' },
      { label: 'Certification', value: 'By accredited bodies' },
    ],
    illustration: 'ai-governance',
    illustrationAlt: 'AI governance consulting illustration: an AI system inventory connected to risk assessment, policy and control checklists under an ISO 42001 framework',
  },

  overview: {
    title: 'What AI governance consulting means in practice',
    body: [
      'Most organisations already use AI in more places than they realise: customer-facing chatbots, internal copilots, vendor tools with AI features, models scoring applications or flagging fraud. AI governance starts by knowing what you have, who owns it, what data it uses and what could go wrong, then making proportionate, documented decisions about each system.',
      'ISO/IEC 42001 is the international standard for an AI management system (AIMS). Like ISO 27001 for information security, it defines how to set policy, assess and treat risk, assess impact on people, manage the AI lifecycle and improve continuously, with Annex A controls to choose from. The NIST AI Risk Management Framework offers a complementary, voluntary structure: Govern, Map, Measure and Manage. The EU AI Act adds legal obligations that depend on what your system does and where it is offered, from transparency duties to strict requirements for high-risk uses.',
      'We are a security firm first, and that shapes our governance work. Policies are only useful if they translate into controls engineers apply, such as model change approval, evaluation before release, logging, access control for training data and adversarial testing. We connect governance to that operational reality, and we can supply the testing evidence through our LLM penetration testing and AI red teaming.',
      'We provide readiness, gap assessment, implementation support and audit preparation. ISO/IEC 42001 certification is issued by accredited certification bodies, and legal conclusions on EU AI Act classification should be confirmed with qualified counsel. We work alongside both.',
    ],
    glance: [
      { label: 'Best for', value: 'Companies shipping AI features, AI vendors, regulated adopters' },
      { label: 'Frameworks', value: 'ISO/IEC 42001, NIST AI RMF, EU AI Act, DPDP Act' },
      { label: 'Integrates with', value: 'Existing ISO 27001 ISMS or SOC 2 programmes' },
      { label: 'Approach', value: 'Inventory, risk, policy, controls, evidence, testing' },
      { label: 'Certification', value: 'Issued by accredited bodies; we prepare you' },
    ],
  },

  risks: {
    title: 'Why AI governance is becoming urgent',
    intro: 'The pressure comes from customers and regulators at the same time.',
    items: [
      { title: 'Enterprise due diligence', body: 'Customers now send AI-specific security questionnaires and ask how models, data and outputs are controlled.' },
      { title: 'Shadow AI', body: 'Staff paste confidential data into public AI tools without policy, logging or approved alternatives.' },
      { title: 'Regulatory obligations', body: 'The EU AI Act applies to providers and deployers serving EU users, with duties phased in over several years.' },
      { title: 'Unmanaged model changes', body: 'Swapping models or prompts without evaluation changes product behaviour overnight.' },
      { title: 'Data protection overlap', body: 'Training and prompting with personal data triggers DPDP Act and GDPR duties.' },
      { title: 'No evidence when asked', body: 'Without records of risk assessments and testing, it is hard to show responsible practice after an incident.' },
    ],
  },

  checklist: {
    title: 'What an AI governance engagement covers',
    intro: 'Scoped to your size, risk and target frameworks.',
    groups: [
      { title: 'Inventory & context', items: ['AI system and use-case inventory', 'Third-party and embedded AI tools', 'Roles: provider, deployer, user', 'Data sources and flows per system', 'Interested parties and obligations'] },
      { title: 'Risk & impact', items: ['AI risk assessment methodology', 'AI system impact assessment', 'EU AI Act risk classification support', 'Risk treatment plans', 'Statement of Applicability for Annex A controls'] },
      { title: 'Policy & roles', items: ['AI policy and acceptable-use policy', 'Accountability and ownership', 'Approval for new AI use cases', 'Supplier and model-provider requirements', 'Staff awareness and training'] },
      { title: 'Lifecycle controls', items: ['Data quality and provenance', 'Evaluation and testing before release', 'Model, prompt and tool change management', 'Human oversight design', 'Monitoring, incidents and retirement'] },
      { title: 'Transparency', items: ['User-facing AI disclosures', 'Documentation for customers', 'Records of model and data choices', 'Explainability appropriate to use', 'Feedback and complaint channels'] },
      { title: 'Audit readiness', items: ['Internal audit of the AIMS', 'Management review', 'Evidence organisation', 'Certification body selection support', 'Integration with ISO 27001 audits'] },
    ],
  },

  methodology: {
    title: 'How we build AI governance',
    intro: 'Start from what you actually run, then add only the governance it needs.',
    steps: [
      { title: 'Discover', body: 'Interviews and tooling reviews build an inventory of AI systems, owners, data and vendors.' },
      { title: 'Gap assessment', body: 'Current practice is compared with ISO/IEC 42001, NIST AI RMF and relevant EU AI Act obligations.' },
      { title: 'Risk and impact assessment', body: 'Each system is assessed for security, safety, fairness, privacy and legal risk, and for impact on people.' },
      { title: 'Design the AIMS', body: 'Policies, roles, procedures and controls, integrated with your existing ISMS where possible.' },
      { title: 'Implement and test', body: 'Controls put into practice with your teams; adversarial testing supplies evidence for higher-risk systems.' },
      { title: 'Audit preparation', body: 'Internal audit, management review and evidence ready for an accredited certification body.' },
    ],
    standards: [
      { name: 'ISO/IEC 42001:2023', note: 'AI management system requirements.', href: 'https://www.iso.org/standard/42001' },
      { name: 'NIST AI RMF 1.0 and AI 600-1', note: 'Govern, Map, Measure, Manage; GenAI profile.', href: 'https://www.nist.gov/itl/ai-risk-management-framework' },
      { name: 'EU AI Act (Regulation (EU) 2024/1689)', note: 'Obligations by risk category, phased in over time.', href: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
      { name: 'ISO/IEC 23894', note: 'Guidance on AI risk management.', href: 'https://www.iso.org/standard/77304.html' },
    ],
  },

  tools: {
    intro: 'Governance should live where your teams already work.',
    items: [
      { name: 'AI inventory template', use: 'Systems, owners, data, vendors and risk tier' },
      { name: 'Risk and impact assessment templates', use: 'Aligned to ISO/IEC 42001 and NIST AI RMF' },
      { name: 'Policy set', use: 'AI policy, acceptable use, supplier and lifecycle procedures' },
      { name: 'Your GRC or ticketing tool', use: 'Controls and evidence tracked where teams already work' },
      { name: 'Evaluation and red-team suites', use: 'Testing evidence for higher-risk systems' },
    ],
  },

  deliverables: {
    title: 'A governance system you can show to customers and auditors',
    intro: 'Practical documents and evidence, not a shelf of binders.',
    items: [
      { title: 'AI system inventory', body: 'Every AI system and use case with owner, data, vendor and risk tier.' },
      { title: 'Gap assessment report', body: 'Where you stand against ISO/IEC 42001, NIST AI RMF and relevant EU AI Act duties.' },
      { title: 'Risk and impact assessments', body: 'Completed for in-scope systems, with treatment plans.' },
      { title: 'Policies and procedures', body: 'Tailored AI policy set and Statement of Applicability.' },
      { title: 'Audit-readiness pack', body: 'Internal audit results, management review and organised evidence.' },
    ],
    mockup: {
      kind: 'tracker',
      title: 'ISO/IEC 42001 readiness · by clause',
      items: [
        { name: 'Context & scope (4)', pct: 90 },
        { name: 'Leadership & policy (5)', pct: 75 },
        { name: 'Planning & risk (6)', pct: 60 },
        { name: 'Operation & impact (8)', pct: 45 },
        { name: 'Evaluation & improvement (9–10)', pct: 30 },
      ],
    },
    mockupCaption: 'Example readiness tracker for a fictional company working towards ISO/IEC 42001, by clause.',
  },

  timeline: {
    title: 'A typical ISO/IEC 42001 readiness journey',
    intro: 'Duration depends on how many AI systems are in scope and whether an ISMS already exists.',
    phases: [
      { when: 'Weeks 1–3', title: 'Discover and gap assessment', body: 'Inventory built and gaps against target frameworks reported.' },
      { when: 'Weeks 4–8', title: 'Risk and design', body: 'Risk and impact assessments; policies and controls designed.' },
      { when: 'Weeks 9–16', title: 'Implement', body: 'Controls put into practice; testing evidence gathered.' },
      { when: 'Weeks 17–20', title: 'Audit readiness', body: 'Internal audit, management review and evidence pack.' },
      { when: 'Then', title: 'Certification audit', body: 'Conducted by your chosen accredited certification body.' },
    ],
  },

  engagement: {
    intro: 'Choose the depth that matches your obligations.',
    models: [
      { name: 'AI governance gap assessment', bestFor: 'Understanding where you stand', body: 'Inventory and gap report against your target frameworks, with a prioritised roadmap.' },
      { name: 'ISO/IEC 42001 readiness', bestFor: 'Pursuing certification', body: 'End-to-end readiness and implementation support through to the certification audit.' },
      { name: 'Ongoing AI advisory', bestFor: 'Growing AI programmes', body: 'Retained support for new use cases, risk assessments, customer questionnaires and testing.' },
    ],
  },

  compliance: {
    intro: 'AI governance connects closely with your existing security and privacy programmes.',
    items: [
      { name: 'ISO/IEC 42001', href: '/compliance/iso-42001', how: 'Readiness and implementation support; certification is issued by accredited bodies.' },
      { name: 'ISO 27001:2022', href: '/compliance/iso-27001', how: 'Shared management system structure; many processes can be integrated.' },
      { name: 'DPDP Act 2023', href: '/compliance/dpdp-act', how: 'Personal data used in AI needs a lawful basis, notice and safeguards.' },
      { name: 'GDPR', href: '/compliance/gdpr', how: 'Data protection impact assessments and automated decision-making rules.' },
      { name: 'SOC 2', href: '/compliance/soc-2', how: 'AI features increasingly fall within SOC 2 scope for SaaS providers.' },
    ],
  },

  caseStudy: cases.edtechDpdp,

  faqs: [
    { question: 'What is AI governance?', answer: 'AI governance is the set of policies, roles, processes and controls an organisation uses to develop and use AI responsibly: knowing which AI systems it runs, assessing their risks and impacts, controlling changes and showing evidence of good practice.' },
    { question: 'What is ISO/IEC 42001?', answer: 'ISO/IEC 42001:2023 is the international standard for an AI management system. It sets requirements for AI policy, risk and impact assessment, lifecycle controls and continual improvement, and organisations can be certified against it by accredited certification bodies.' },
    { question: 'Can Zenforce certify us for ISO/IEC 42001?', answer: 'No. Certification is issued by accredited certification bodies. We prepare you through gap assessment, implementation support and audit readiness, and support you during the audit.' },
    { question: 'Does the EU AI Act apply to Indian companies?', answer: 'It can, if you place AI systems on the EU market or their outputs are used in the EU. Obligations depend on your role and the risk category of the system. We help you assess readiness; legal classification should be confirmed with qualified counsel.' },
    { question: 'We already have ISO 27001. Does that help?', answer: 'Yes, considerably. ISO/IEC 42001 shares the same management system structure, so leadership, document control, internal audit and management review can be extended rather than built from scratch.' },
    { question: 'How does security testing fit into AI governance?', answer: 'Frameworks expect you to verify that AI risks are treated. LLM penetration testing and AI red teaming provide that evidence for higher-risk systems, which we can deliver as part of the programme.' },
    { question: 'How long does ISO/IEC 42001 readiness take?', answer: 'It depends on scope and existing maturity. A smaller organisation with an ISO 27001 ISMS and a handful of AI systems can often be audit-ready in a few months; we give a timeline after the gap assessment.' },
  ],

  related: {
    services: ['/ai-security/ai-red-teaming', '/ai-security/llm-penetration-testing', '/cybersecurity/virtual-ciso', '/ai-security'],
    industries: [industries.saas, industries.fintech, industries.healthcare, industries.insurance],
    posts: [posts.iso27001India, posts.dpdpChecklist, posts.owaspLlm],
  },

  cta: {
    title: 'Govern your AI without slowing your',
    highlight: 'builders',
    suffix: '.',
    description: 'Tell us which AI systems you run and which frameworks you are targeting. You get a scoped proposal, usually within 24 hours.',
  },
}
