import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const penetrationTesting: ServiceContent = {
  path: '/cybersecurity/penetration-testing',
  keyword: 'penetration testing services',
  serviceType: 'Penetration testing',
  category: 'Penetration testing',
  shortName: 'Penetration testing',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Penetration testing', path: '/cybersecurity/penetration-testing' },
  ],
  meta: {
    title: 'Penetration Testing Services | Manual-First | Kunal Namdas',
    description:
      'Manual-first penetration testing services for web apps, APIs, mobile, cloud and networks, with developer-ready reports and a free retest. Get a fixed quote.',
  },
  ctaLabel: 'Get a penetration testing quote',
  contactService: 'VAPT (multiple assets)',

  hero: {
    eyebrow: 'Penetration testing services',
    title: 'Penetration testing services that think like real attackers',
    highlight: 'think like real attackers',
    intro:
      'My penetration testing services put a human attacker, not just scanners, against your applications, APIs, cloud and networks. I find the flaws that lead to real breaches, prove them safely, explain them in plain language and help you fix them. Every engagement ends with a free retest and evidence your customers and auditors will accept.',
    facts: [
      { label: 'Assets', value: 'Web · API · mobile · cloud · network' },
      { label: 'Approach', value: 'Manual-first, grey-box' },
      { label: 'Quote', value: 'Fixed, within 24 hours' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'pentest',
    illustrationAlt:
      'Penetration testing services illustration: an attacker path crossing perimeter, application and data layers to reach a locked asset',
  },

  overview: {
    title: 'What my penetration testing services are, and what they are not',
    body: [
      'Penetration testing is an authorised, simulated attack on your systems, carried out to find and prove the weaknesses a real adversary would use. The defining word is "prove". A pentest does not stop at listing what might be wrong; it demonstrates what can actually be done, how far it goes and what it would cost you.',
      'It is different from a vulnerability scan, which is automated and broad but shallow, and from a red team engagement, which tests your detection and response against a stealthy adversary over weeks. A penetration test sits in the middle: focused on a defined scope, thorough, time-boxed and designed to find as many meaningful weaknesses as possible.',
      'Every test I run is manual-first. Automated tools give me coverage and speed, but the findings that matter, such as broken authorisation, business-logic abuse and chained attack paths, come from people who understand how your product and infrastructure are supposed to work and look for ways to make them do something else.',
      'You get a named lead tester, same-day alerts for critical issues, a report written for both developers and executives, a walkthrough call and a free retest. That is the difference between a document you file and a test that makes you measurably harder to breach.',
    ],
    glance: [
      { label: 'Best for', value: 'Product launches, audits, customer reviews, annual assurance' },
      { label: 'Test types', value: 'Black-box, grey-box (default), white-box' },
      { label: 'Standards', value: 'OWASP, PTES, NIST SP 800-115, MITRE ATT&CK' },
      { label: 'Severity', value: 'CVSS v4.0 plus business impact' },
      { label: 'Output', value: 'Report, readout, retest and letter' },
    ],
  },

  children: [
    {
      title: 'Web application pentest',
      href: '/cybersecurity/penetration-testing/web-application',
      body: 'Business logic, authorisation, sessions and injection in your web apps and portals.',
    },
    {
      title: 'API pentest',
      href: '/cybersecurity/penetration-testing/api',
      body: 'REST, GraphQL and gRPC tested against the OWASP API Security Top 10 and your business flows.',
    },
    {
      title: 'Mobile app pentest',
      href: '/cybersecurity/penetration-testing/mobile-application',
      body: 'Android and iOS apps mapped to OWASP MASVS, plus the APIs behind them.',
    },
    {
      title: 'Network pentest',
      href: '/cybersecurity/penetration-testing/network',
      body: 'Internal and external infrastructure, Active Directory and segmentation.',
    },
    {
      title: 'Cloud pentest',
      href: '/cybersecurity/penetration-testing/cloud',
      body: 'AWS, Azure and GCP: IAM escalation, storage, Kubernetes and CI/CD.',
    },
    {
      title: 'LLM & AI pentest',
      href: '/ai-security/llm-penetration-testing',
      body: 'Chatbots, RAG and agents tested against the OWASP Top 10 for LLM Applications.',
    },
  ],

  risks: {
    title: 'Why organisations commission a pentest',
    intro:
      'Some teams test because a customer or auditor asks. The best teams test because the alternative is learning about their weaknesses from an attacker.',
    items: [
      {
        title: 'Prevent the breach',
        body: 'Find and fix exploitable flaws in the systems that hold your data and money before someone else finds them.',
      },
      {
        title: 'Win enterprise deals',
        body: 'A recent third-party pentest report is one of the first things enterprise security reviews ask for.',
      },
      {
        title: 'Pass audits',
        body: 'ISO 27001, SOC 2, PCI DSS and Indian sector regulators expect independent security testing evidence.',
      },
      {
        title: 'Launch with confidence',
        body: 'Test new products and major features before they meet the internet, when fixes are cheapest.',
      },
      {
        title: 'Prioritise security spend',
        body: 'Proof of real attack paths helps leadership invest in the controls that matter, not the ones that sound good.',
      },
      {
        title: 'Meet investor and board expectations',
        body: 'Due diligence increasingly includes security posture; a pentest gives an independent, current view.',
      },
    ],
  },

  checklist: {
    title: 'What every pentest includes',
    intro: 'Whatever the asset, these are the commitments behind every engagement.',
    groups: [
      {
        title: 'Before testing',
        items: [
          'NDA before I discuss details',
          'Scoping call with a tester, not a salesperson',
          'Written scope, rules of engagement and fixed quote',
          'Test-account and access checklist',
          'Named lead tester and shared channel',
        ],
      },
      {
        title: 'During testing',
        items: [
          'Manual-first testing, tools for coverage only',
          'Same-day alerts for critical findings',
          'Daily or on-request progress updates',
          'Safe, non-destructive techniques by default',
          'Emergency stop procedure',
        ],
      },
      {
        title: 'After testing',
        items: [
          'Executive summary in plain language',
          'Reproducible findings with CVSS v4.0 and business impact',
          'Fix guidance for your specific stack',
          'Readout call with your engineers',
          'Free retest and updated report with letter',
        ],
      },
    ],
  },

  methodology: {
    title: 'My seven-step workflow',
    intro:
      'The same seven steps run through every engagement, from a one-app test to a multi-asset programme.',
    steps: [
      {
        title: 'Understand',
        body: 'I learn what your business does, what data matters and what would hurt most if it were compromised.',
      },
      {
        title: 'Scope',
        body: 'Assets, roles, environments and rules are agreed in writing, with a fixed effort estimate in testing days.',
      },
      {
        title: 'Test',
        body: 'I combine automated coverage with deep manual testing, escalating critical issues immediately.',
      },
      {
        title: 'Explain',
        body: 'Findings are reported in language both developers and executives can act on, then walked through on a call.',
      },
      {
        title: 'Fix',
        body: 'Your team fixes with my guidance, and I stay available for questions and fix reviews.',
      },
      { title: 'Retest', body: 'I verify every fix and update the status of each finding.' },
      {
        title: 'Evidence',
        body: 'You receive the final report and a retest letter for customers, auditors and investors.',
      },
    ],
    standards: [
      {
        name: 'OWASP testing guides',
        note: 'WSTG, API Security Top 10, MASVS and LLM Top 10 by asset type.',
        href: 'https://owasp.org/',
      },
      {
        name: 'PTES',
        note: 'Penetration Testing Execution Standard.',
        href: 'http://www.pentest-standard.org/',
      },
      {
        name: 'NIST SP 800-115',
        note: 'Technical guide to security testing.',
        href: 'https://csrc.nist.gov/pubs/sp/800/115/final',
      },
      {
        name: 'CVSS v4.0',
        note: 'Severity scoring, adjusted with business impact.',
        href: 'https://www.first.org/cvss/v4-0/',
      },
    ],
  },

  tools: {
    intro:
      'Each asset type has its own toolkit, from Burp Suite for applications to BloodHound for Active Directory and Frida for mobile. The common factor is a tester who verifies every result by hand.',
    items: [
      { name: 'Burp Suite Professional', use: 'Web, API and mobile traffic testing' },
      { name: 'Nmap / Nuclei', use: 'Discovery and known-issue coverage' },
      { name: 'BloodHound / NetExec', use: 'Active Directory and internal networks' },
      { name: 'Frida / MobSF', use: 'Android and iOS analysis' },
      { name: 'Prowler / Pacu', use: 'Cloud configuration and exploitation' },
      { name: 'garak / PyRIT', use: 'LLM probing alongside manual attacks' },
      { name: 'Semgrep / CodeQL', use: 'Code analysis in white-box tests' },
      { name: 'Custom scripts', use: 'Business-logic and race-condition testing' },
    ],
  },

  deliverables: {
    title: 'Evidence that works for everyone who reads it',
    intro:
      'One report, written for developers, security leads, executives and auditors, plus the retest that turns it into proof of improvement.',
    items: [
      { title: 'Executive summary', body: 'Risk posture, key themes and priorities in plain language.' },
      {
        title: 'Technical findings',
        body: 'Reproducible steps, evidence, CVSS v4.0, business impact and remediation for each issue.',
      },
      {
        title: 'Methodology and scope',
        body: 'Exactly what was tested, when and how, so the assurance is clear.',
      },
      { title: 'Ticket export', body: 'Findings ready to import into Jira, Linear or GitHub Issues.' },
      {
        title: 'Retest report and letter',
        body: 'Updated status and a shareable letter confirming the test and retest.',
      },
    ],
    mockup: {
      kind: 'report',
      title: 'Penetration Test Report: Customer Portal & API',
      client: 'Northwind Pay (FICTIONAL)',
      summary:
        'Testing identified one critical authorisation flaw allowing cross-customer data access and three high-severity issues in session handling and payment logic. All critical and high findings were fixed and verified at retest.',
      counts: { critical: 1, high: 3, medium: 5, low: 4 },
      sections: [
        'Executive summary and risk heat-map',
        'Scope and rules of engagement',
        'Methodology and standards',
        'Detailed findings (13)',
        'Remediation roadmap',
        'Retest results and letter',
      ],
    },
    mockupCaption:
      'Preview of a sample report for a fictional company. The full interactive sample is available in Resources.',
  },

  timeline: {
    title: 'How long a penetration test takes',
    intro:
      'Most single-asset tests complete in two to three weeks end to end. Multi-asset programmes run assets in parallel.',
    phases: [
      {
        when: 'Day 0',
        title: 'Scoping call',
        body: '30 minutes with a tester to understand your systems and goals.',
      },
      { when: 'Within 24 h', title: 'Fixed quote', body: 'Written scope, effort in testing days and price.' },
      {
        when: 'Week 1–2',
        title: 'Testing',
        body: 'Testing window agreed with your team, with live alerts for criticals.',
      },
      {
        when: 'End of testing',
        title: 'Report and readout',
        body: 'Report delivered and walked through with your engineers.',
      },
      {
        when: 'After fixes',
        title: 'Retest and evidence',
        body: 'Fixes verified and the final report and letter issued.',
      },
    ],
  },

  engagement: {
    intro: 'Three ways to work with me, depending on how often your systems change.',
    models: [
      {
        name: 'One-time test',
        bestFor: 'A specific need',
        body: 'A single engagement with report and retest, for a launch, an audit or a customer review.',
      },
      {
        name: 'Quarterly or release-based',
        bestFor: 'Product teams shipping often',
        body: 'Smaller, regular tests aligned to your releases, keeping your report and your posture current.',
      },
      {
        name: 'Annual retainer',
        bestFor: 'Multiple assets and regulators',
        body: 'A year-long plan across all assets, priority scheduling, one tester who knows your systems and quarterly leadership summaries.',
      },
    ],
  },

  compliance: {
    intro:
      'Penetration testing is required or strongly expected by most frameworks. I map findings and evidence to the ones you care about.',
    items: [
      {
        name: 'ISO 27001:2022',
        how: 'Technical vulnerability management and security testing controls in Annex A.',
      },
      { name: 'SOC 2', how: 'Monitoring and vulnerability management criteria (CC4, CC7).' },
      {
        name: 'PCI DSS v4.0',
        how: 'Requirement 11.4 internal, external, application and segmentation testing.',
      },
      {
        name: 'CERT-In, RBI, SEBI CSCRF',
        how: 'Indian regulatory VAPT expectations. Where an empanelled auditor is mandatory, I tell you upfront.',
      },
      { name: 'DPDP Act 2023', how: 'Evidence of reasonable security safeguards for personal data.' },
      {
        name: 'HIPAA & GDPR',
        how: 'Regular evaluation and testing of safeguards for health and personal data.',
      },
    ],
  },

  caseStudy: cases.lendingBola,

  faqs: [
    {
      question: 'What is penetration testing?',
      answer:
        'Penetration testing is an authorised, simulated attack on your systems to find and prove exploitable weaknesses. Unlike an automated scan, it uses skilled testers to chain issues together and show real impact, then helps you fix them.',
    },
    {
      question: 'How much does a penetration test cost?',
      answer:
        'Cost depends on effort, measured in testing days, which depends on the number of assets, user roles, integrations and environments. I give a fixed quote after a free 30-minute scoping call rather than a generic price list.',
    },
    {
      question: 'What is the difference between VAPT and penetration testing?',
      answer:
        'VAPT combines a broad vulnerability assessment with penetration testing of what is found. Penetration testing focuses on manual exploitation and depth. Many Indian regulators and customers use the term VAPT; I deliver both under one engagement where needed.',
    },
    {
      question: 'How often should we do a pentest?',
      answer:
        'At least once a year and after significant changes such as a new product, major release, cloud migration or acquisition. Fast-moving product teams often move to quarterly or release-based testing.',
    },
    {
      question: 'Black-box, grey-box or white-box: which should we choose?',
      answer:
        'Grey-box, where I receive test accounts and documentation, gives the best value in most cases. Black-box measures what an outsider can do with no information. White-box, with source code access, gives the most complete coverage of critical components.',
    },
    {
      question: 'Do you sign an NDA?',
      answer:
        'Yes, before scoping. All engagement data is encrypted, access is limited to me and your named contacts, and retention follows the policy agreed in the contract.',
    },
    {
      question: 'Is a retest included?',
      answer:
        'Yes. One retest of all reported findings is included in every engagement, with an updated report and a retest letter.',
    },
    {
      question: 'Can you test systems outside India?',
      answer:
        'Yes. Testing is remote, so the location of your systems rarely matters. I schedule calls and testing windows around your time zone and confirm any legal or hosting-provider rules at scoping.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/vapt',
      '/cybersecurity/vulnerability-assessment',
      '/cybersecurity/red-teaming',
      '/cybersecurity/secure-code-review',
    ],
    posts: [posts.whatIsVapt, posts.owaspLlm, posts.pentestChatbot],
  },

  cta: {
    title: 'Get tested by people who think like',
    highlight: 'attackers',
    suffix: '.',
    description:
      'Tell me what you need tested. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
