import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const vapt: ServiceContent = {
  path: '/cybersecurity/vapt',
  keyword: 'VAPT services in India',
  serviceType: 'Vulnerability assessment and penetration testing (VAPT)',
  category: 'Security assessment',
  shortName: 'VAPT',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'VAPT', path: '/cybersecurity/vapt' },
  ],
  meta: {
    title: 'VAPT Services in India | Manual Testing & Retest',
    description:
      'VAPT services in India: vulnerability assessment plus manual penetration testing for apps, APIs, cloud and networks by Kunal Namdas, with a free retest.',
  },
  ctaLabel: 'Get your VAPT quote',
  contactService: 'VAPT (multiple assets)',

  hero: {
    eyebrow: 'VAPT services in India · manual-first',
    title: 'VAPT services in India, from a tester who retests every fix',
    highlight: 'retests every fix',
    intro:
      'Vulnerability Assessment and Penetration Testing (VAPT) gives you two things at once: broad coverage of everything that might be wrong, and hands-on proof of what an attacker can actually exploit. My VAPT services cover web applications, APIs, mobile apps, cloud and networks for companies in India and abroad, and I stay with you until every finding is fixed and verified.',
    facts: [
      { label: 'Coverage', value: 'Apps · APIs · cloud · network' },
      { label: 'Based in', value: 'Maharashtra, India · remote' },
      { label: 'Report', value: 'Audit-ready, CVSS v4.0' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'vapt',
    illustrationAlt:
      'VAPT services illustration: an automated scan line sweeping across assets while a manual crosshair verifies one vulnerable asset',
  },

  overview: {
    title: 'What VAPT services in India include, and why both halves matter',
    body: [
      'VAPT is a combined security assessment, and the term is used widely in India by regulators, auditors and enterprise customers. The vulnerability assessment (VA) half uses automated and semi-automated scanning to identify known weaknesses across your assets: missing patches, outdated components, insecure configurations and exposed services. It is broad, fast and repeatable.',
      'The penetration testing (PT) half is where I take over by hand. I verify which of those weaknesses are real, remove the false positives that scanners generate, and go looking for what no scanner can find: broken authorisation, business-logic abuse, chained attack paths and misused trust between systems. It is narrower, deeper and manual.',
      'Doing only one half leaves gaps. A scan alone produces long reports full of noise and misses the logic flaws behind most serious breaches. A pentest alone, without systematic coverage, can miss the simple unpatched server that an attacker’s scanner would find in minutes. My VAPT engagements combine both under one scope, one team and one report.',
      'I am based in Maharashtra, India, and test remotely for teams in India and abroad, scheduling around your time zone. On-site internal testing can be arranged on request where it is genuinely needed.',
    ],
    glance: [
      { label: 'Best for', value: 'Regulatory VAPT, customer reviews and annual assurance' },
      { label: 'Assets', value: 'Web, API, mobile, cloud, internal and external network' },
      { label: 'Approach', value: 'Automated coverage plus manual exploitation' },
      { label: 'Delivery', value: 'Remote; on-site on request' },
      { label: 'Output', value: 'Combined VAPT report, retest report and letter' },
    ],
  },

  children: [
    {
      title: 'Vulnerability assessment',
      href: '/cybersecurity/vulnerability-assessment',
      body: 'Broad, frequent, verified scanning of your estate, ideal between penetration tests.',
    },
    {
      title: 'Penetration testing',
      href: '/cybersecurity/penetration-testing',
      body: 'Deep manual testing of applications, APIs, mobile, cloud and networks.',
    },
    {
      title: 'Web application VAPT',
      href: '/cybersecurity/penetration-testing/web-application',
      body: 'The most requested VAPT scope for SaaS, fintech and e-commerce.',
    },
    {
      title: 'API VAPT',
      href: '/cybersecurity/penetration-testing/api',
      body: 'Authorisation and business-flow testing for the APIs behind your products.',
    },
    {
      title: 'Network VAPT',
      href: '/cybersecurity/penetration-testing/network',
      body: 'Internal and external infrastructure, Active Directory and segmentation.',
    },
    {
      title: 'Cloud VAPT',
      href: '/cybersecurity/penetration-testing/cloud',
      body: 'AWS, Azure and GCP configuration and attack-path testing.',
    },
  ],

  risks: {
    title: 'Why Indian businesses commission VAPT',
    intro: 'VAPT is often triggered by a requirement, but its value is in what it prevents.',
    items: [
      {
        title: 'Regulatory expectations',
        body: 'RBI, SEBI, IRDAI and CERT-In expectations, and government tenders, frequently call for periodic VAPT of critical systems.',
      },
      {
        title: 'Enterprise and global customers',
        body: 'Security questionnaires from banks, enterprises and overseas customers ask for a recent independent VAPT report.',
      },
      {
        title: 'DPDP Act obligations',
        body: 'The Digital Personal Data Protection Act 2023 requires reasonable security safeguards to prevent personal data breaches.',
      },
      {
        title: 'Breach prevention',
        body: 'Indian organisations are targeted heavily by ransomware, credential theft and data-theft campaigns. VAPT finds the open doors first.',
      },
      {
        title: 'Certification readiness',
        body: 'ISO 27001, SOC 2 and PCI DSS audits look for evidence of regular security testing and remediation.',
      },
      {
        title: 'Fundraising and M&A',
        body: 'Investors increasingly include security posture in due diligence; a recent VAPT gives an independent view.',
      },
    ],
  },

  checklist: {
    title: 'What every VAPT covers',
    intro:
      'Scope is built from your assets and obligations. Each asset type has its own detailed methodology, summarised here.',
    groups: [
      {
        title: 'Web applications',
        items: [
          'Authentication, sessions and access control',
          'Business-logic and payment flows',
          'Injection, XSS, SSRF and file uploads',
          'Security headers and configuration',
          'Mapped to OWASP WSTG and Top 10',
        ],
      },
      {
        title: 'APIs',
        items: [
          'BOLA / IDOR and function-level authorisation',
          'Token and OAuth implementation',
          'Rate limits and business-flow abuse',
          'GraphQL and gRPC specifics',
          'Mapped to OWASP API Security Top 10 (2023)',
        ],
      },
      {
        title: 'Mobile apps',
        items: [
          'Local storage and secrets in binaries',
          'Certificate pinning and root detection',
          'Platform components and deep links',
          'Back-end API exposure',
          'Mapped to OWASP MASVS',
        ],
      },
      {
        title: 'Cloud',
        items: [
          'IAM privilege escalation paths',
          'Public storage and snapshots',
          'Kubernetes and container security',
          'CI/CD credentials and trust',
          'CIS benchmark configuration',
        ],
      },
      {
        title: 'External network',
        items: [
          'Asset discovery and exposure inventory',
          'VPN, firewall and remote access',
          'Exposed services and admin panels',
          'TLS and email security',
          'Known exploited vulnerabilities',
        ],
      },
      {
        title: 'Internal network',
        items: [
          'Active Directory attack paths',
          'Credential exposure and reuse',
          'Segmentation and lateral movement',
          'Patch and configuration weaknesses',
          'Mapped to MITRE ATT&CK',
        ],
      },
    ],
  },

  methodology: {
    title: 'How my VAPT process works',
    intro: 'Assessment for breadth, testing for depth, verification for trust.',
    steps: [
      {
        title: 'Scope and obligations',
        body: 'I list assets and the regulations or customers driving the VAPT, so the report gives each audience what it needs.',
      },
      {
        title: 'Vulnerability assessment',
        body: 'Authenticated and unauthenticated scanning across all in-scope assets, configured for your environment.',
      },
      {
        title: 'Triage and verification',
        body: 'Every scanner result is checked by hand. False positives are removed before they reach your report.',
      },
      {
        title: 'Penetration testing',
        body: 'I manually exploit verified weaknesses and hunt for logic and authorisation flaws on priority assets.',
      },
      {
        title: 'Risk rating',
        body: 'Findings are rated with CVSS v4.0 and adjusted for business impact and exposure in your environment.',
      },
      {
        title: 'Report and readout',
        body: 'A single combined report, with sections per asset and a readout for engineering and leadership.',
      },
      {
        title: 'Retest and closure',
        body: 'Fixes verified, report updated and a VAPT closure letter issued for auditors and customers.',
      },
    ],
    standards: [
      {
        name: 'OWASP WSTG, API Top 10, MASVS',
        note: 'Application, API and mobile testing.',
        href: 'https://owasp.org/',
      },
      {
        name: 'PTES and NIST SP 800-115',
        note: 'Overall testing methodology.',
        href: 'https://csrc.nist.gov/pubs/sp/800/115/final',
      },
      {
        name: 'CIS Benchmarks',
        note: 'Configuration baselines for hosts and cloud.',
        href: 'https://www.cisecurity.org/cis-benchmarks',
      },
      {
        name: 'CVSS v4.0',
        note: 'Severity scoring with business-impact adjustment.',
        href: 'https://www.first.org/cvss/v4-0/',
      },
    ],
  },

  tools: {
    intro: 'Scanners provide the VA coverage; manual testing provides the PT depth.',
    items: [
      { name: 'Nessus / OpenVAS', use: 'Infrastructure vulnerability assessment' },
      { name: 'Burp Suite Professional', use: 'Application and API testing' },
      { name: 'Nuclei', use: 'Template-based exposure checks' },
      { name: 'Nmap', use: 'Discovery and service fingerprinting' },
      { name: 'Prowler', use: 'Cloud configuration assessment' },
      { name: 'MobSF / Frida', use: 'Mobile static and dynamic analysis' },
      { name: 'BloodHound', use: 'Active Directory attack paths' },
      { name: 'Custom scripts', use: 'Verification and logic testing' },
    ],
  },

  deliverables: {
    title: 'A VAPT report built for auditors, customers and engineers',
    intro:
      'Indian VAPT reports are often read by several audiences. Mine are structured so each finds what they need quickly.',
    items: [
      {
        title: 'Executive summary',
        body: 'Overall posture, severity distribution and priorities, suitable for boards and regulators.',
      },
      {
        title: 'Scope, dates and methodology',
        body: 'Clear statement of what was assessed and how, as auditors expect.',
      },
      {
        title: 'Findings per asset',
        body: 'Verified issues with evidence, CVSS v4.0, impact and remediation.',
      },
      {
        title: 'Compliance mapping',
        body: 'Findings mapped to ISO 27001, PCI DSS or other frameworks you specify.',
      },
      {
        title: 'Closure report and letter',
        body: 'Retest results and a VAPT closure letter for audit files and customers.',
      },
    ],
    mockup: {
      kind: 'findings',
      project: 'annual VAPT · 4 assets',
      findings: [
        {
          id: 'WEB-02',
          title: 'Cross-tenant invoice access via predictable ID',
          severity: 'critical',
          status: 'Fixed',
        },
        {
          id: 'NET-05',
          title: 'VPN gateway missing security update (known exploited)',
          severity: 'high',
          status: 'Fixed',
        },
        { id: 'API-03', title: 'OTP endpoint lacks rate limiting', severity: 'high', status: 'Retest' },
        { id: 'CLD-01', title: 'Snapshot shared publicly', severity: 'medium', status: 'Fixed' },
        { id: 'WEB-07', title: 'Verbose stack traces in production', severity: 'low', status: 'Open' },
      ],
    },
    mockupCaption:
      'Example VAPT findings dashboard across four assets of a fictional client, with retest status.',
  },

  timeline: {
    title: 'A typical VAPT timeline',
    intro:
      'For a web application, its API and a modest external perimeter. Larger estates run assets in parallel.',
    phases: [
      {
        when: 'Day 0–2',
        title: 'Scope and access',
        body: 'Assets, obligations, accounts and rules of engagement agreed.',
      },
      { when: 'Days 3–5', title: 'Assessment', body: 'Scanning and verification across all assets.' },
      {
        when: 'Days 6–12',
        title: 'Penetration testing',
        body: 'Manual exploitation and logic testing on priority assets.',
      },
      { when: 'Days 13–15', title: 'Report and readout', body: 'Combined report and walkthrough.' },
      { when: 'Within 60 days', title: 'Retest and closure', body: 'Fixes verified; closure letter issued.' },
    ],
  },

  engagement: {
    intro: 'Choose a one-off VAPT or a programme that keeps your evidence current all year.',
    models: [
      {
        name: 'Annual VAPT',
        bestFor: 'Regulatory and customer requirements',
        body: 'A full VAPT across your assets each year, timed to your audit cycle, with closure letter.',
      },
      {
        name: 'Half-yearly VAPT',
        bestFor: 'Regulated or fast-changing estates',
        body: 'Two VAPT cycles per year, with change-focused testing in between where needed.',
      },
      {
        name: 'Continuous VA + periodic PT',
        bestFor: 'Larger estates',
        body: 'Monthly verified vulnerability assessment plus scheduled penetration tests of priority assets.',
      },
    ],
  },

  compliance: {
    intro: 'VAPT evidence supports almost every framework Indian businesses deal with.',
    items: [
      {
        name: 'CERT-In directions',
        how: 'Supports vulnerability management expectations. Some contexts, such as government work, require a CERT-In empanelled auditor; I tell you at scoping if that applies.',
      },
      {
        name: 'SEBI CSCRF',
        how: 'Periodic VAPT for SEBI-regulated entities. I confirm whether your category requires an empanelled auditor.',
      },
      {
        name: 'RBI cybersecurity',
        how: 'VAPT of critical systems and digital channels for regulated entities and their vendors.',
      },
      { name: 'ISO 27001:2022', how: 'Technical vulnerability management and testing evidence.' },
      {
        name: 'PCI DSS v4.0',
        how: 'Requirement 11 scanning and penetration testing (ASV scans are separate).',
      },
      { name: 'DPDP Act 2023', how: 'Evidence of reasonable security safeguards for personal data.' },
    ],
  },

  caseStudy: cases.manufacturingAd,

  faqs: [
    {
      question: 'What is VAPT?',
      answer:
        'VAPT stands for Vulnerability Assessment and Penetration Testing. The vulnerability assessment identifies known weaknesses broadly, mostly with tools. The penetration test then has skilled testers verify and exploit weaknesses and find logic flaws tools cannot. Together they give both coverage and depth.',
    },
    {
      question: 'How much do VAPT services cost in India?',
      answer:
        'VAPT cost depends on the number and complexity of assets, measured in testing days. A single web application and a large multi-site estate are very different scopes. I provide a fixed quote within 24 hours of a free scoping call.',
    },
    {
      question: 'Are you a CERT-In empanelled auditor?',
      answer:
        'No. I am an independent tester, not a CERT-In empanelled organisation. If your requirement specifically mandates an empanelled auditor, I will tell you during scoping, before you commit to anything.',
    },
    {
      question: 'How long does a VAPT take?',
      answer:
        'A single application usually takes two to three weeks from kickoff to report. Multi-asset VAPT runs assets in parallel and typically completes in three to five weeks, plus the retest after fixes.',
    },
    {
      question: 'Do you provide a VAPT certificate?',
      answer:
        'I provide a retest report and a signed closure letter confirming the scope, dates and that reported findings were verified as fixed. I avoid calling it a "certificate" because no single test certifies a system as secure.',
    },
    {
      question: 'Is VAPT done remotely?',
      answer:
        'Yes. Almost all VAPT work is remote, for teams in India and abroad. On-site internal testing can be arranged on request where it is genuinely needed.',
    },
    {
      question: 'How often should we do VAPT?',
      answer:
        'At least annually, and after major changes. Many regulated entities and fast-changing businesses run VAPT every six months or adopt continuous assessment with periodic penetration tests.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing',
      '/cybersecurity/vulnerability-assessment',
      '/cybersecurity/penetration-testing/web-application',
      '/cybersecurity/penetration-testing/network',
    ],
    posts: [posts.whatIsVapt, posts.owaspLlm, posts.pentestChatbot],
  },

  cta: {
    title: 'Get a VAPT that finds what',
    highlight: 'attackers',
    suffix: ' would.',
    description:
      'Tell me your assets and what is driving the VAPT. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
