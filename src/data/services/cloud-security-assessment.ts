import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const cloudSecurityAssessment: ServiceContent = {
  path: '/cybersecurity/cloud-security-assessment',
  keyword: 'cloud security assessment',
  serviceType: 'Cloud security assessment and CSPM review',
  category: 'Security assessment',
  shortName: 'Cloud security assessment',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Cloud security assessment', path: '/cybersecurity/cloud-security-assessment' },
  ],
  meta: {
    title: 'Cloud Security Assessment & CSPM Review | Kunal Namdas',
    description:
      'Cloud security assessment for AWS, Azure and GCP: configuration, identity, logging and architecture reviewed against CIS benchmarks, with a hardening roadmap.',
  },
  ctaLabel: 'Get your cloud assessment quote',
  contactService: 'Cloud pentest',

  hero: {
    eyebrow: 'Cloud security assessment · CSPM review',
    title: 'A cloud security assessment that turns alert noise into a short list of decisions',
    highlight: 'a short list of decisions',
    intro:
      'Cloud security posture tools generate endless alerts, but no one tells you which ones matter or how your architecture should change. My cloud security assessment reviews your AWS, Azure or GCP configuration, identity design, network layout, logging and guardrails against CIS benchmarks and real attack patterns, then gives you a prioritised hardening roadmap your engineers can actually deliver.',
    facts: [
      { label: 'Typical duration', value: '5–10 days' },
      { label: 'Providers', value: 'AWS · Azure · GCP' },
      { label: 'Baseline', value: 'CIS Foundations Benchmarks' },
      { label: 'Access', value: 'Read-only' },
    ],
    illustration: 'cloud-assessment',
    illustrationAlt:
      'Cloud security assessment illustration: a cloud environment next to a posture checklist with passing and failing controls',
  },

  overview: {
    title: 'What a cloud security assessment covers',
    body: [
      'A cloud security assessment is a structured review of how your cloud environment is configured and organised, performed with read-only access. It covers the settings that decide who can do what (identity and access), what is reachable from where (network), what is recorded (logging and monitoring), how data is protected (encryption and storage policies) and which guardrails stop mistakes from reaching production.',
      'It complements cloud penetration testing. A pentest proves specific attack paths from realistic footholds; an assessment gives breadth and architecture, and finds the systemic issues behind individual findings, such as an account structure that puts production and development in the same blast radius or an identity model built on long-lived keys.',
      'Many teams already have a cloud security posture management (CSPM) tool or the native services, such as AWS Security Hub, Microsoft Defender for Cloud or Google Security Command Center. Those tools are useful but noisy, and they do not understand your business. I review their output alongside my own checks, separate the issues that matter from the ones you can safely accept, and explain the trade-offs.',
      'The result is a roadmap: quick wins your team can close this sprint, structural changes for the next quarter, and guardrails, such as organisation policies and preventive controls, that stop the same problems from coming back.',
    ],
    glance: [
      { label: 'Best for', value: 'Growing cloud estates, pre-audit reviews, post-migration checks' },
      { label: 'Access', value: 'Read-only audit roles only' },
      { label: 'Covers', value: 'Identity, network, data, logging, guardrails, Kubernetes' },
      { label: 'Uses', value: 'Your CSPM / native findings plus my own checks' },
      { label: 'Output', value: 'Prioritised roadmap with IaC-ready fixes' },
    ],
  },

  risks: {
    title: 'Misconfiguration is the cloud’s biggest risk',
    intro:
      'Most cloud incidents trace back to configuration and identity rather than software flaws. These are the risks an assessment brings into view.',
    items: [
      {
        title: 'Over-privileged identities',
        body: 'Wildcard permissions and admin roles granted for convenience make every compromised credential dangerous.',
      },
      {
        title: 'Public data',
        body: 'Storage, snapshots and databases exposed through one policy mistake are discovered by scanners quickly.',
      },
      {
        title: 'Blind spots in logging',
        body: 'Missing audit logs, short retention or logs nobody watches mean incidents go unnoticed and cannot be investigated.',
      },
      {
        title: 'Weak account structure',
        body: 'Production, development and shared services in one account or subscription let one mistake affect everything.',
      },
      {
        title: 'Alert fatigue',
        body: 'Thousands of CSPM findings with no prioritisation lead teams to ignore the tool entirely.',
      },
      {
        title: 'Audit and customer gaps',
        body: 'SOC 2, ISO 27001 and enterprise customers ask detailed questions about cloud controls you need to answer with evidence.',
      },
    ],
  },

  checklist: {
    title: 'What I review',
    intro:
      'Mapped to CIS Foundations Benchmarks for your provider, extended with architecture and attack-path analysis.',
    groups: [
      {
        title: 'Identity & access',
        items: [
          'Root / global admin protection and MFA',
          'Wildcard and over-broad policies',
          'Long-lived keys and unused identities',
          'Role trust and cross-account access',
          'SSO, Entra ID and workload identity design',
        ],
      },
      {
        title: 'Organisation & guardrails',
        items: [
          'Account, subscription or project structure',
          'Service control and organisation policies',
          'Region and service restrictions',
          'Tagging and ownership',
          'Separation of production and non-production',
        ],
      },
      {
        title: 'Network',
        items: [
          'Security groups and NSGs open to the internet',
          'Private connectivity and endpoints',
          'Ingress and egress controls',
          'Hub-and-spoke or transit design',
          'Exposed management ports',
        ],
      },
      {
        title: 'Data protection',
        items: [
          'Public access blocks for storage',
          'Encryption at rest and key management',
          'Snapshot and backup sharing',
          'Database authentication and exposure',
          'Secrets management',
        ],
      },
      {
        title: 'Logging & detection',
        items: [
          'CloudTrail, Activity Log and Audit Logs coverage',
          'Log retention and immutability',
          'Threat detection services enabled and routed',
          'Alerting on high-risk changes',
          'Centralised log ownership',
        ],
      },
      {
        title: 'Workloads',
        items: [
          'Instance metadata protection',
          'Kubernetes RBAC and pod security',
          'Container registry and image policies',
          'Serverless permissions and secrets',
          'Patch and image hygiene',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I run a cloud security assessment',
    intro: 'Read-only, collaborative and focused on decisions.',
    steps: [
      {
        title: 'Context interview',
        body: 'I learn your architecture, teams, compliance drivers and what you already monitor.',
      },
      {
        title: 'Read-only access',
        body: 'You provision audit roles in each account, subscription or project; I never need write access.',
      },
      {
        title: 'Automated baseline',
        body: 'Configuration checks against CIS benchmarks, plus review of your existing CSPM or native findings.',
      },
      {
        title: 'Manual review',
        body: 'Engineers review identity design, network architecture and guardrails that tools cannot judge.',
      },
      {
        title: 'Attack-path analysis',
        body: 'Findings are connected into paths an attacker could take, which drives prioritisation.',
      },
      {
        title: 'Roadmap workshop',
        body: 'I walk through findings with your engineers and agree what to fix now, next and later.',
      },
      {
        title: 'Report and follow-up',
        body: 'Final report with infrastructure-as-code examples and an optional follow-up review.',
      },
    ],
    standards: [
      {
        name: 'CIS AWS / Azure / GCP Foundations Benchmarks',
        note: 'Configuration baseline.',
        href: 'https://www.cisecurity.org/cis-benchmarks',
      },
      {
        name: 'AWS Well-Architected (Security pillar)',
        note: 'Architecture reference for AWS.',
        href: 'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html',
      },
      {
        name: 'Microsoft cloud security benchmark',
        note: 'Architecture reference for Azure.',
        href: 'https://learn.microsoft.com/en-us/security/benchmark/azure/',
      },
      {
        name: 'CSA Cloud Controls Matrix',
        note: 'Control mapping for audits.',
        href: 'https://cloudsecurityalliance.org/research/cloud-controls-matrix',
      },
    ],
  },

  tools: {
    intro: 'Open-source and native tooling for breadth; engineers for judgement.',
    items: [
      { name: 'Prowler', use: 'CIS and best-practice checks across providers' },
      { name: 'ScoutSuite', use: 'Multi-cloud configuration review' },
      { name: 'Native services', use: 'Security Hub, Defender for Cloud, Security Command Center' },
      { name: 'PMapper / CloudFox', use: 'IAM path analysis' },
      { name: 'Steampipe', use: 'Querying cloud configuration as data' },
      { name: 'Checkov / tfsec', use: 'Infrastructure-as-code review' },
      { name: 'kube-bench', use: 'Kubernetes CIS checks' },
    ],
  },

  deliverables: {
    title: 'A roadmap, not a spreadsheet of alerts',
    intro: 'Every recommendation includes why it matters, the effort involved and how to implement it.',
    items: [
      { title: 'Executive summary', body: 'Posture score by domain, key risks and the roadmap on one page.' },
      {
        title: 'Prioritised findings',
        body: 'Issues ranked by attack-path relevance and exposure, not raw count.',
      },
      {
        title: 'Architecture recommendations',
        body: 'Account structure, identity and network design improvements.',
      },
      {
        title: 'IaC-ready fixes',
        body: 'Terraform, CloudFormation, Bicep or policy examples where applicable.',
      },
      {
        title: 'Control mapping',
        body: 'Findings mapped to ISO 27001, SOC 2 or other frameworks you specify.',
      },
    ],
    mockup: {
      kind: 'tracker',
      title: 'cloud posture by domain · after roadmap sprint 1',
      items: [
        { name: 'Identity & access', pct: 62 },
        { name: 'Logging & detection', pct: 100 },
        { name: 'Data protection', pct: 85 },
        { name: 'Network exposure', pct: 74 },
        { name: 'Guardrails & organisation', pct: 40 },
      ],
    },
    mockupCaption:
      'Example posture tracker for a fictional AWS organisation, showing progress by domain after the first roadmap sprint.',
  },

  timeline: {
    title: 'A typical cloud assessment',
    intro: 'For an organisation with up to around ten accounts or subscriptions.',
    phases: [
      { when: 'Days 0–2', title: 'Context and access', body: 'Interview and read-only roles provisioned.' },
      { when: 'Days 3–5', title: 'Baseline', body: 'Automated checks and CSPM review.' },
      { when: 'Days 6–8', title: 'Manual review', body: 'Architecture, identity and attack-path analysis.' },
      {
        when: 'Days 9–10',
        title: 'Workshop and report',
        body: 'Roadmap agreed with engineering; report delivered.',
      },
      {
        when: '+90 days',
        title: 'Follow-up review',
        body: 'Optional check of progress against the roadmap.',
      },
    ],
  },

  engagement: {
    intro: 'Run it once to reset, or regularly to stay ahead of drift.',
    models: [
      {
        name: 'One-time assessment',
        bestFor: 'Baseline or pre-audit',
        body: 'Full review and roadmap, with a follow-up check after 90 days.',
      },
      {
        name: 'Assessment + pentest',
        bestFor: 'Complete cloud assurance',
        body: 'Breadth from the assessment, depth from attack-path testing, in one engagement.',
      },
      {
        name: 'Quarterly posture review',
        bestFor: 'Fast-growing estates',
        body: 'A lighter review each quarter of new accounts, services and drift, with roadmap updates.',
      },
    ],
  },

  compliance: {
    intro: 'Cloud assessments map directly to the cloud controls auditors test.',
    items: [
      {
        name: 'ISO 27001:2022',
        how: 'Evidence for Annex A 5.23 (use of cloud services), 8.9 (configuration management) and 8.15 (logging).',
      },
      { name: 'SOC 2', how: 'Supports CC6 logical access and CC7 system operations criteria.' },
      {
        name: 'PCI DSS v4.0',
        how: 'Configuration standards and segmentation for cloud-hosted cardholder environments.',
      },
      { name: 'DPDP Act 2023', how: 'Shows reasonable safeguards for personal data held in the cloud.' },
      {
        name: 'RBI cybersecurity',
        how: 'Supports cloud and outsourcing risk expectations for regulated entities.',
      },
      { name: 'NIST CSF 2.0', how: 'Informs Govern, Identify and Protect outcomes.' },
    ],
  },

  caseStudy: cases.healthS3,

  faqs: [
    {
      question: 'Is a cloud security assessment the same as a cloud pentest?',
      answer:
        'No. An assessment reviews configuration and architecture broadly with read-only access. A pentest attacks the environment from realistic footholds to prove real compromise paths. They complement each other, and many clients combine them.',
    },
    {
      question: 'We already have a CSPM tool. Why do we need this?',
      answer:
        'CSPM tools detect issues but cannot judge which matter for your architecture and business, or how to redesign to stop them recurring. I use your tool’s findings as input and turn them into prioritised decisions and a roadmap.',
    },
    {
      question: 'What access do you need?',
      answer:
        'Read-only audit roles, such as SecurityAudit and ViewOnlyAccess on AWS or Reader and Security Reader on Azure. I never need write or administrator access.',
    },
    {
      question: 'Do you review Kubernetes too?',
      answer:
        'Yes, including managed clusters on EKS, AKS and GKE: RBAC, pod security, network policies and the link between cluster identities and cloud permissions.',
    },
    {
      question: 'Can you help us fix the findings?',
      answer:
        'Yes. Recommendations include infrastructure-as-code examples, and I can stay involved as an adviser while your team implements, or review pull requests for the riskiest changes.',
    },
    {
      question: 'How long does it take?',
      answer:
        'Most assessments take five to ten days of effort, depending on the number of accounts, providers and services in use.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing/cloud',
      '/cybersecurity/vulnerability-assessment',
      '/cybersecurity/red-teaming',
      '/cybersecurity/secure-code-review',
    ],
    posts: [posts.awsPentest, posts.internalVsExternal, posts.whatIsVapt],
  },

  cta: {
    title: 'Turn cloud alerts into a plan before',
    highlight: 'attackers',
    suffix: ' read them for you.',
    description:
      'Tell me your providers and how many accounts you run. I return a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
