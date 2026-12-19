import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const secureCodeReview: ServiceContent = {
  path: '/cybersecurity/secure-code-review',
  keyword: 'secure code review',
  serviceType: 'Secure source code review',
  category: 'Security assessment',
  shortName: 'Secure code review',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Secure code review', path: '/cybersecurity/secure-code-review' },
  ],
  meta: {
    title: 'Secure Code Review Services | Source Code Audit',
    description:
      'Secure code review combining SAST with manual review of auth, crypto, data flows and business logic, with fixes as pull-request-ready suggestions.',
  },
  ctaLabel: 'Get your code review quote',
  contactService: 'Not sure yet',

  hero: {
    eyebrow: 'Secure code review services',
    title: 'Secure code review that reads your code like an attacker would',
    highlight: 'like an attacker would',
    intro:
      'Some vulnerabilities are almost impossible to find from the outside and obvious from the inside: a missing ownership check three layers deep, a token signed with a hardcoded key, a query built from a string in one forgotten endpoint. My secure code review services combine static analysis with experienced reviewers who trace how untrusted data moves through your code, and deliver fixes your developers can merge.',
    facts: [
      { label: 'Typical effort', value: '5–15 days' },
      { label: 'Standard', value: 'OWASP ASVS · CWE Top 25' },
      { label: 'Method', value: 'SAST + manual review' },
      { label: 'Output', value: 'PR-ready fix suggestions' },
    ],
    illustration: 'code-review',
    illustrationAlt:
      'Secure code review illustration: a code diff replacing a string-concatenated SQL query with a parameterised query',
  },

  overview: {
    title: 'What a secure code review is',
    body: [
      'A secure code review is a systematic examination of your application’s source code to find security flaws before attackers do. It is the white-box counterpart to penetration testing: instead of probing the running application, reviewers read the code, follow data from where it enters the system (sources) to where it is used in sensitive operations (sinks), and check that every security decision is made correctly and consistently.',
      'Automated static analysis (SAST) is part of it, but only a part. Tools are fast and tireless at pattern-matching known dangerous calls. They are poor at understanding your authorisation model, your business rules or the intent behind a function, and they generate many false positives. Manual review is where the important findings come from.',
      'I focus review effort where risk concentrates: authentication and session handling, authorisation and multi-tenancy, cryptography and secrets, payment and money-moving logic, file handling, external integrations and anything that builds queries, commands or templates from user input. For large codebases I agree priorities with your team instead of reading every line with equal attention.',
      'Code review pairs naturally with a penetration test. The pentest proves real-world exploitability; the review finds what the pentest could not reach and explains root causes, so the same class of bug stops reappearing in new features.',
    ],
    glance: [
      { label: 'Best for', value: 'Critical apps, pre-launch reviews, high-assurance customers' },
      { label: 'Languages', value: 'Java, Kotlin, C#, Python, JavaScript/TypeScript, Go, PHP, Ruby' },
      { label: 'Access', value: 'Read-only repository access or a secure code drop' },
      { label: 'Focus', value: 'Auth, authorisation, crypto, data flows, business logic' },
      { label: 'Output', value: 'Findings with file and line, fixes, SAST tuning advice' },
    ],
  },

  risks: {
    title: 'The most expensive bugs hide in plain sight',
    intro:
      'Code-level flaws are cheapest to fix before release and most expensive after a breach. These are the risks a review addresses.',
    items: [
      {
        title: 'Hidden authorisation gaps',
        body: 'One endpoint without the shared ownership check can expose every record. Reviews find these systematically.',
      },
      {
        title: 'Secrets in code',
        body: 'Hardcoded keys, tokens and passwords in source and history are a common route into cloud accounts and partners.',
      },
      {
        title: 'Broken cryptography',
        body: 'Weak algorithms, static IVs, homemade token schemes and misuse of libraries undermine encryption entirely.',
      },
      {
        title: 'Injection in rare paths',
        body: 'Most queries may be parameterised; the one report or export built by string concatenation is the one attackers find.',
      },
      {
        title: 'Repeated bug classes',
        body: 'Without root-cause fixes and secure patterns, the same flaw returns in every new feature.',
      },
      {
        title: 'Supply-chain exposure',
        body: 'Vulnerable or malicious dependencies enter through package managers and are rarely reviewed.',
      },
    ],
  },

  checklist: {
    title: 'What I review',
    intro:
      'Coverage is based on OWASP ASVS and the CWE Top 25, focused on the parts of your code that make security decisions.',
    groups: [
      {
        title: 'Authentication & sessions',
        items: [
          'Password storage and hashing algorithms',
          'Token generation, signing and validation',
          'Session lifecycle and invalidation',
          'MFA, SSO and OAuth integration code',
          'Account recovery logic',
        ],
      },
      {
        title: 'Authorisation',
        items: [
          'Central versus scattered access checks',
          'Object ownership and tenant isolation',
          'Role and permission models',
          'Admin and internal endpoints',
          'Authorisation in background jobs and queues',
        ],
      },
      {
        title: 'Input & output handling',
        items: [
          'SQL, NoSQL and ORM misuse',
          'Command, template and expression injection',
          'Output encoding and XSS sinks',
          'Deserialisation of untrusted data',
          'File path and upload handling',
        ],
      },
      {
        title: 'Cryptography & secrets',
        items: [
          'Algorithm and mode choices',
          'Key management and rotation',
          'Randomness for security tokens',
          'Hardcoded secrets in code and history',
          'TLS and certificate validation in clients',
        ],
      },
      {
        title: 'Business logic',
        items: [
          'Money movement, pricing and limits',
          'State machines and workflow transitions',
          'Race conditions and concurrency',
          'Idempotency of sensitive operations',
          'Trust in client-supplied values',
        ],
      },
      {
        title: 'Dependencies & configuration',
        items: [
          'Known vulnerable dependencies (SCA)',
          'Unmaintained or suspicious packages',
          'Framework security settings',
          'Debug and test code in production paths',
          'Logging of sensitive data',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I review your code',
    intro: 'Tool-assisted, human-led, prioritised by risk.',
    steps: [
      {
        title: 'Architecture walkthrough',
        body: 'Your engineers show me the architecture, frameworks, trust boundaries and the components that matter most.',
      },
      {
        title: 'Threat model',
        body: 'I identify the data flows and decisions an attacker would target and agree review priorities.',
      },
      {
        title: 'Automated analysis',
        body: 'SAST, secrets scanning and dependency analysis provide coverage and leads, tuned to your frameworks.',
      },
      {
        title: 'Manual review',
        body: 'Reviewers trace sources to sinks, check every authorisation decision on priority paths and analyse business logic.',
      },
      {
        title: 'Validation',
        body: 'Where an environment is available, I confirm important findings dynamically to remove doubt about exploitability.',
      },
      {
        title: 'Fix suggestions',
        body: 'Findings include file, line, explanation and a suggested patch or secure pattern for your framework.',
      },
      {
        title: 'Readout and verification',
        body: 'A session with developers, then review of the fixes in your pull requests.',
      },
    ],
    standards: [
      {
        name: 'OWASP ASVS',
        note: 'Verification requirements for coverage.',
        href: 'https://owasp.org/www-project-application-security-verification-standard/',
      },
      {
        name: 'OWASP Code Review Guide',
        note: 'Review techniques and checklists.',
        href: 'https://owasp.org/www-project-code-review-guide/',
      },
      {
        name: 'CWE Top 25',
        note: 'Weakness classification for findings.',
        href: 'https://cwe.mitre.org/top25/',
      },
      {
        name: 'CVSS v4.0',
        note: 'Severity scoring where exploitability is established.',
        href: 'https://www.first.org/cvss/v4-0/',
      },
    ],
  },

  tools: {
    intro: 'Static analysis gives reviewers leads and coverage. The review itself is manual.',
    items: [
      { name: 'Semgrep', use: 'Custom rules for your frameworks and patterns' },
      { name: 'CodeQL', use: 'Data-flow queries across the codebase' },
      { name: 'gitleaks / trufflehog', use: 'Secrets in code and git history' },
      { name: 'OSV-Scanner / Trivy', use: 'Dependency vulnerability analysis' },
      { name: 'Language linters', use: 'Framework-specific security checks' },
      { name: 'IDE-based navigation', use: 'Manual tracing of data flows' },
    ],
  },

  deliverables: {
    title: 'Findings your developers can merge',
    intro:
      'Every finding points to the exact code and proposes a fix. Root-cause notes help prevent the same class of bug from returning.',
    items: [
      {
        title: 'Executive summary',
        body: 'Overall code security posture, key themes and recommended investments.',
      },
      { title: 'Detailed findings', body: 'File, line, data flow, impact, CWE and severity for each issue.' },
      {
        title: 'Suggested patches',
        body: 'Code-level fixes or secure patterns, ready to adapt into pull requests.',
      },
      {
        title: 'Secure patterns guide',
        body: 'Short guidance for recurring issues, such as a central authorisation helper.',
      },
      {
        title: 'SAST tuning advice',
        body: 'Rules to add to your pipeline so these bugs are caught automatically next time.',
      },
    ],
    mockup: {
      kind: 'diff',
      file: 'reports/export.py',
      lines: [
        { t: ' ', text: 'def export_statements(request, account_id):' },
        { t: '-', text: '    sql = "SELECT * FROM stmts WHERE acct=" + account_id' },
        { t: '-', text: '    rows = db.execute(sql)' },
        { t: '+', text: '    account = get_owned_account_or_404(request.user, account_id)' },
        { t: '+', text: '    rows = db.execute("SELECT * FROM stmts WHERE acct = %s", [account.id])' },
        { t: ' ', text: '    return render_csv(rows)' },
      ],
      comment:
        'SQL injection and missing ownership check in a rarely used export path. Use the shared ownership helper and a parameterised query.',
    },
    mockupCaption: 'Example review finding with a suggested patch. Fictional code.',
  },

  timeline: {
    title: 'A typical code review',
    intro:
      'For a codebase of moderate size with clear priorities. Very large codebases are reviewed in prioritised phases.',
    phases: [
      {
        when: 'Days 0–2',
        title: 'Access and walkthrough',
        body: 'Repository access, architecture session and threat model.',
      },
      {
        when: 'Days 3–4',
        title: 'Automated analysis',
        body: 'SAST, secrets and dependency scanning, triaged.',
      },
      { when: 'Days 5–11', title: 'Manual review', body: 'Priority components reviewed in depth.' },
      {
        when: 'Days 12–13',
        title: 'Report and readout',
        body: 'Findings and patches walked through with developers.',
      },
      { when: 'After fixes', title: 'Fix verification', body: 'I review your fix pull requests.' },
    ],
  },

  engagement: {
    intro: 'Review once before a launch, or build it into how you ship.',
    models: [
      {
        name: 'One-time review',
        bestFor: 'Launches and critical components',
        body: 'A full review of the agreed scope with report and fix verification.',
      },
      {
        name: 'Review + pentest',
        bestFor: 'Highest assurance',
        body: 'White-box testing that combines code review and penetration testing for complete coverage.',
      },
      {
        name: 'Ongoing PR review',
        bestFor: 'Teams changing sensitive code often',
        body: 'Scheduled reviews of high-risk pull requests and quarterly reviews of new features.',
      },
    ],
  },

  compliance: {
    intro: 'Code review supports secure development requirements in major frameworks.',
    items: [
      {
        name: 'ISO 27001:2022',
        how: 'Evidence for Annex A 8.25 (secure development life cycle), 8.28 (secure coding) and 8.29.',
      },
      {
        name: 'PCI DSS v4.0',
        how: 'Supports Requirement 6 on secure development and review of bespoke software.',
      },
      { name: 'SOC 2', how: 'Supports change management (CC8.1) and vulnerability management.' },
      {
        name: 'RBI & SEBI CSCRF',
        how: 'Application security assurance for regulated entities and their technology providers.',
      },
      {
        name: 'NIST SSDF',
        how: 'Aligns with the Secure Software Development Framework practices (SP 800-218).',
      },
      { name: 'DPDP Act 2023', how: 'Shows safeguards built into software that processes personal data.' },
    ],
  },

  caseStudy: cases.checkout,

  faqs: [
    {
      question: 'What is a secure code review?',
      answer:
        'A secure code review examines source code to find security flaws such as authorisation gaps, injection, weak cryptography and hardcoded secrets. It combines automated static analysis with manual review by experienced reviewers who trace how untrusted data moves through the application.',
    },
    {
      question: 'Is SAST enough?',
      answer:
        'SAST tools are valuable for coverage and for catching known patterns in your pipeline, but they miss authorisation and business-logic flaws and produce false positives. Manual review finds the issues that matter most and helps tune your SAST rules.',
    },
    {
      question: 'Do you review the whole codebase?',
      answer:
        'For small and medium codebases, the security-relevant parts in full. For large codebases, I agree priorities based on a threat model and review in phases, so effort goes where the risk is.',
    },
    {
      question: 'How do you protect our source code?',
      answer:
        'Access is read-only and limited to the reviewers on your engagement, under NDA. Code is never copied to personal devices or third-party services, and any local copies are deleted at the end of the engagement as agreed in the contract.',
    },
    {
      question: 'Which languages do you support?',
      answer:
        'Common web and mobile stacks, including Java, Kotlin, C#, Python, JavaScript and TypeScript, Go, PHP, Ruby and Swift. Tell me your stack during scoping and I will confirm reviewer fit.',
    },
    {
      question: 'Should we do a code review or a pentest?',
      answer:
        'For critical applications, both. A pentest shows what is exploitable from outside; a code review finds what the pentest could not reach and the root causes. If you can only do one, I will recommend based on your risk and stage.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing/web-application',
      '/cybersecurity/penetration-testing/api',
      '/cybersecurity/penetration-testing/mobile-application',
      '/cybersecurity/penetration-testing/cloud',
    ],
    posts: [posts.apiChecklist, posts.whatIsVapt, posts.owaspLlm],
  },

  cta: {
    title: 'Catch the bug in the pull request, not in the',
    highlight: 'breach',
    suffix: ' report.',
    description:
      'Tell me your stack and what you want reviewed. I return a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
