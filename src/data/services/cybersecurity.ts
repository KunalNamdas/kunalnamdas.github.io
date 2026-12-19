import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const cybersecurity: ServiceContent = {
  path: '/cybersecurity',
  keyword: 'offensive security services',
  serviceType: 'Offensive security services',
  category: 'Security assessment',
  shortName: 'Offensive security services',
  crumbs: [{ name: 'Services', path: '/cybersecurity' }],
  meta: {
    title: 'Offensive Security Services | Kunal Namdas',
    description:
      'Offensive security services from Kunal Namdas: AI and LLM security, red teaming, VAPT, and web, API, mobile, network and cloud penetration testing.',
  },
  ctaLabel: 'Find the right service',
  contactService: 'Not sure yet',

  hero: {
    eyebrow: 'Offensive security services',
    title: 'Offensive security services matched to the problem you actually have',
    highlight: 'the problem you actually have',
    intro:
      'My work is offensive security: AI and LLM security testing first, then red teaming for realism, penetration testing and VAPT for applications, APIs, cloud and networks, vulnerability assessment for breadth and secure code review for root causes. This page helps you choose what you need now, and what can wait.',
    facts: [
      { label: 'Based in', value: 'Maharashtra, India · remote' },
      { label: 'Approach', value: 'Manual-first, evidence-led' },
      { label: 'Scoping', value: 'Free call, fixed quote' },
      { label: 'Retest', value: 'Included on tests' },
    ],
    illustration: 'cyber-hub',
    illustrationAlt:
      'Offensive security services illustration: a lifecycle of assess, test, fix and govern circling a shield that protects web, API, mobile, cloud and network assets',
  },

  overview: {
    title: 'How to choose between my offensive security services',
    body: [
      'Security services are often bought by name rather than by need. A customer questionnaire asks for a "VAPT report", so a team buys one, whether or not it answers the real question. I would rather start from the question. Are you trying to find exploitable flaws in a product before launch? Prove to an enterprise customer that you test regularly? Understand whether your monitoring would catch a real intruder? Launch an AI feature without handing attackers a new way in? Each has a different best answer.',
      'Broadly, my work falls into four families. AI security testing covers LLM applications, RAG pipelines, agents and MCP integrations, and is where most of my time goes. Testing services, meaning VAPT, penetration testing and red teaming, give you depth: weaknesses chained together to show what an attacker could actually achieve. Assessment services, such as vulnerability assessment and cloud security assessment, give you breadth across many assets. Secure code review addresses root causes, so the same classes of issue stop appearing.',
      'Most organisations need a mix that evolves. An early-stage SaaS company might start with a web and API penetration test for its first enterprise deal, add a cloud review as infrastructure grows, and test its AI features before each major launch. A mature enterprise may run quarterly vulnerability assessments, annual pentests on critical systems and a red team exercise to test its detection and response.',
      'Whatever you choose, the standards stay the same: manual-first testing, findings proven with evidence, plain-language reporting, practical fixes for engineers, and a retest to confirm they worked. If you are unsure where to start, a free scoping call is the fastest way to find out.',
    ],
    glance: [
      { label: 'Breadth', value: 'Vulnerability assessment, cloud security assessment' },
      { label: 'Depth', value: 'VAPT, penetration testing, red teaming' },
      { label: 'Root cause', value: 'Secure code review' },
      { label: 'AI systems', value: 'LLM, RAG, agent and MCP testing' },
    ],
  },

  children: [
    {
      title: 'AI & LLM security',
      href: '/ai-security',
      body: 'My main focus: chatbots, RAG, agents and MCP servers, mapped to the OWASP LLM Top 10.',
    },
    {
      title: 'Red teaming',
      href: '/cybersecurity/red-teaming',
      body: 'Objective-based adversary simulation across perimeter, Active Directory, cloud and people.',
    },
    {
      title: 'VAPT',
      href: '/cybersecurity/vapt',
      body: 'Combined vulnerability assessment and penetration testing, the format most Indian buyers and auditors request.',
    },
    {
      title: 'Penetration testing',
      href: '/cybersecurity/penetration-testing',
      body: 'Manual, attacker-minded testing of web apps, APIs, mobile apps, cloud and networks.',
    },
    {
      title: 'Vulnerability assessment',
      href: '/cybersecurity/vulnerability-assessment',
      body: 'Broad, verified scanning with false positives removed and fixes prioritised.',
    },
    {
      title: 'Cloud security assessment',
      href: '/cybersecurity/cloud-security-assessment',
      body: 'Configuration and posture review of AWS, Azure and GCP against CIS benchmarks.',
    },
    {
      title: 'Secure code review',
      href: '/cybersecurity/secure-code-review',
      body: 'Manual and tool-assisted source review that finds vulnerabilities at their root.',
    },
  ],

  risks: {
    title: 'Common reasons teams come to me',
    intro: 'Most security work starts with a trigger. Knowing yours helps me scope the right service.',
    items: [
      {
        title: 'An enterprise customer asked',
        body: 'A security questionnaire or contract requires a recent third-party test report. Usually a web and API pentest.',
      },
      {
        title: 'An audit is coming',
        body: 'ISO 27001, SOC 2, PCI DSS or a regulator expects testing evidence. VAPT with a retest letter fits.',
      },
      {
        title: 'A launch or major release',
        body: 'New product, new architecture or a big migration. Application and cloud testing before go-live.',
      },
      {
        title: 'A near miss or incident',
        body: 'Something happened, or almost did. Targeted testing and a red-team view of what else is exposed.',
      },
      {
        title: 'Shipping an AI feature',
        body: 'A chatbot, copilot or agent is about to reach customers. Test prompt injection, data leakage and tool abuse before attackers do.',
      },
      {
        title: 'Shipping AI features',
        body: 'Chatbots, RAG and agents bring new risks that classic tests miss. AI security testing covers them.',
      },
    ],
  },

  checklist: {
    title: 'Which service fits which question',
    intro: 'A quick guide. The scoping call refines it.',
    groups: [
      {
        title: '“What is exploitable in our product?”',
        items: [
          'Web application penetration testing',
          'API penetration testing',
          'Mobile application penetration testing',
          'Secure code review for critical modules',
          'AI security testing for LLM features',
        ],
      },
      {
        title: '“What is wrong across our estate?”',
        items: [
          'Vulnerability assessment',
          'External network penetration testing',
          'Cloud security assessment',
          'Recurring scans between pentests',
          'Attack surface discovery',
        ],
      },
      {
        title: '“Could an intruder reach our crown jewels?”',
        items: [
          'Internal network penetration testing',
          'Active Directory attack paths',
          'Cloud penetration testing',
          'Red teaming with defined objectives',
          'Assumed-breach scenarios',
        ],
      },
      {
        title: '“Would we notice an attack?”',
        items: [
          'Red teaming',
          'Purple-team exercises',
          'Detection coverage review',
          'Incident response tabletop',
          'Logging and alerting gaps',
        ],
      },
      {
        title: '“We need evidence for compliance”',
        items: [
          'VAPT with retest letter',
          'Testing mapped to ISO 27001, SOC 2, PCI DSS',
          'Regulator-focused reporting (RBI, SEBI, IRDAI)',
          'Annual testing calendar',
          'Readiness support via my compliance team',
        ],
      },
      {
        title: '“Is our AI feature safe to launch?”',
        items: [
          'LLM application penetration testing',
          'AI red teaming',
          'Agentic AI and MCP security',
          'RAG and vector DB security',
          'AI architecture threat model',
        ],
      },
    ],
  },

  methodology: {
    title: 'One way of working across every service',
    intro: 'Different services, the same principles.',
    steps: [
      {
        title: 'Scope from the question',
        body: 'I start with what you need to know or prove, then choose assets, depth and format.',
      },
      {
        title: 'Agree rules of engagement',
        body: 'Targets, timing, data handling, contacts and stop conditions are written down before work starts.',
      },
      {
        title: 'Combine tools with people',
        body: 'Automation gives breadth; a human tester gives depth, context and chained findings.',
      },
      {
        title: 'Prove, do not speculate',
        body: 'Findings are verified and evidenced. Critical issues are reported immediately, not at the end.',
      },
      {
        title: 'Report for two audiences',
        body: 'A plain-language summary for leadership and reproducible technical detail for engineers.',
      },
      {
        title: 'Retest and close the loop',
        body: 'Fixes are verified, the report is updated and you receive evidence for customers and auditors.',
      },
    ],
    standards: [
      {
        name: 'OWASP WSTG, ASVS & API Top 10',
        note: 'Application and API testing.',
        href: 'https://owasp.org/',
      },
      {
        name: 'PTES',
        note: 'Penetration testing execution phases.',
        href: 'http://www.pentest-standard.org/',
      },
      {
        name: 'NIST SP 800-115',
        note: 'Technical security testing guidance.',
        href: 'https://csrc.nist.gov/pubs/sp/800/115/final',
      },
      {
        name: 'MITRE ATT&CK',
        note: 'Adversary techniques for red teaming and detection.',
        href: 'https://attack.mitre.org/',
      },
      {
        name: 'CIS Benchmarks',
        note: 'Configuration baselines for cloud and systems.',
        href: 'https://www.cisecurity.org/cis-benchmarks',
      },
    ],
  },

  tools: {
    intro: 'Each service uses its own toolkit; these are the constants.',
    items: [
      { name: 'Burp Suite Professional', use: 'Web and API testing' },
      { name: 'Nmap & Nuclei', use: 'Discovery and verified checks' },
      { name: 'Prowler & ScoutSuite', use: 'Cloud configuration review' },
      { name: 'BloodHound & Impacket', use: 'Active Directory attack paths' },
      { name: 'Semgrep & CodeQL', use: 'Code review support' },
      { name: 'MobSF & Frida', use: 'Mobile application testing' },
    ],
  },

  deliverables: {
    title: 'Reports that work for engineers, leaders and auditors',
    intro: 'Every service produces evidence you can use, not a PDF that sits in a folder.',
    items: [
      { title: 'Executive summary', body: 'Risk in business terms, for leadership, customers and boards.' },
      {
        title: 'Technical findings',
        body: 'Evidence, reproduction steps, severity and fix guidance for each issue.',
      },
      { title: 'Prioritised roadmap', body: 'What to fix first, and what to change so issues do not recur.' },
      { title: 'Retest letter', body: 'Confirmation of verified fixes for testing engagements.' },
      { title: 'Readout call', body: 'A walk-through with your team to answer questions and plan fixes.' },
    ],
    mockup: {
      kind: 'report',
      title: 'Security assessment report',
      client: 'Example Fintech Pvt Ltd (fictional)',
      summary:
        'Two critical issues allowed access to other customers’ data. Both were fixed and verified during retest.',
      counts: { critical: 2, high: 4, medium: 7, low: 5 },
      sections: [
        'Executive summary',
        'Scope & methodology',
        'Findings',
        'Remediation roadmap',
        'Retest results',
      ],
    },
    mockupCaption:
      'Example report cover from a fictional engagement, showing the summary and severity counts every report starts with.',
  },

  timeline: {
    title: 'From first call to verified fixes',
    intro: 'Typical for a testing engagement; advisory work runs on its own cadence.',
    phases: [
      {
        when: 'Day 0',
        title: 'Scoping call',
        body: 'Your goals, assets and deadlines; I recommend a service and scope.',
      },
      {
        when: 'Within 24 hours',
        title: 'Fixed quote',
        body: 'Scope, effort, timeline and price in writing.',
      },
      {
        when: 'Week 1–3',
        title: 'Assessment or testing',
        body: 'Work runs to plan, with critical findings shared immediately.',
      },
      {
        when: 'End of testing',
        title: 'Report and readout',
        body: 'Findings walked through with engineers and leadership.',
      },
      { when: 'After fixes', title: 'Retest', body: 'Fixes verified and evidence issued.' },
    ],
  },

  engagement: {
    intro: 'Buy once, or build a rhythm.',
    models: [
      {
        name: 'Single engagement',
        bestFor: 'A specific need or deadline',
        body: 'One scoped test or assessment, with report and retest.',
      },
      {
        name: 'Annual testing programme',
        bestFor: 'Ongoing compliance and customer assurance',
        body: 'A calendar of tests across assets, planned around your releases and audits.',
      },
      {
        name: 'Ongoing testing',
        bestFor: 'Teams shipping every week',
        body: 'A standing relationship: regular tests of new features, AI changes and retests, with one person who already knows your system.',
      },
    ],
  },

  compliance: {
    intro: 'My testing provides evidence for the frameworks your customers and auditors ask about.',
    items: [
      { name: 'ISO 27001:2022', how: 'Technical vulnerability management and testing evidence.' },
      { name: 'SOC 2', how: 'Penetration testing and risk assessment evidence for your auditor.' },
      { name: 'PCI DSS v4.0', how: 'Internal, external and segmentation testing under Requirement 11.' },
      {
        name: 'ISO/IEC 42001',
        how: 'Verification evidence for AI system controls, from AI and LLM security testing.',
      },
    ],
  },

  caseStudy: cases.manufacturingAd,

  faqs: [
    {
      question: 'What security services does Kunal Namdas offer?',
      answer:
        'VAPT, penetration testing (web, API, mobile, network and cloud), vulnerability assessment, cloud security assessment, red teaming, secure code review, and AI and LLM security testing, which is my main focus.',
    },
    {
      question: 'What is the difference between VAPT and penetration testing?',
      answer:
        'VAPT combines a broad vulnerability assessment with deeper penetration testing in one engagement. Penetration testing on its own focuses on manually exploiting and chaining weaknesses. In India, "VAPT" is the term most customers and auditors use.',
    },
    {
      question: 'Which service should we start with?',
      answer:
        'It depends on your trigger. For a customer or audit requirement, VAPT of your main application is usually first. For an AI feature, an LLM penetration test before launch. If you already test regularly and want to know whether you would detect an attacker, red teaming.',
    },
    {
      question: 'Do you work remotely?',
      answer:
        'Yes. Almost all testing is performed remotely, from India, with calls scheduled in your time zone. On-site work, such as internal network testing, can be arranged where it is genuinely needed.',
    },
    {
      question: 'How quickly can you start?',
      answer:
        'After a scoping call I usually send a fixed quote within 24 hours. Start dates depend on scheduling and access readiness; urgent deadlines can often be accommodated.',
    },
    {
      question: 'Do your tests include a retest?',
      answer:
        'Yes. Testing engagements include a retest of reported findings after you fix them, with an updated report and retest letter.',
    },
    {
      question: 'Can you help with certification as well as testing?',
      answer:
        'I provide the testing evidence and fixes auditors look for. I am not a certification body: certificates are issued by accredited certification bodies, and SOC reports by licensed CPA firms.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/vapt',
      '/cybersecurity/penetration-testing',
      '/cybersecurity/red-teaming',
      '/ai-security',
    ],
    posts: [posts.whatIsVapt, posts.owaspLlm, posts.pentestChatbot],
  },

  cta: {
    title: 'Not sure which service you need? Start with a',
    highlight: 'conversation',
    suffix: '.',
    description:
      'Tell me what triggered the search and what you need to prove. I will recommend a scope and send a fixed quote, usually within 24 hours.',
  },
}
