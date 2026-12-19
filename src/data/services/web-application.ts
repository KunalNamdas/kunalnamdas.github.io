import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const webApplication: ServiceContent = {
  path: '/cybersecurity/penetration-testing/web-application',
  keyword: 'web application penetration testing',
  serviceType: 'Web application penetration testing',
  category: 'Penetration testing',
  shortName: 'Web application pentest',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Penetration testing', path: '/cybersecurity/penetration-testing' },
    { name: 'Web application', path: '/cybersecurity/penetration-testing/web-application' },
  ],
  meta: {
    title: 'Web Application Penetration Testing Services | Kunal Namdas',
    description:
      'Manual-first web application penetration testing for business logic, auth and injection flaws, mapped to OWASP WSTG and ASVS. Free retest. Get a quote.',
  },
  ctaLabel: 'Get your web app pentest quote',
  contactService: 'Web application pentest',

  hero: {
    eyebrow: 'Web application penetration testing',
    title: 'Web application penetration testing that finds what scanners miss',
    highlight: 'what scanners miss',
    intro:
      'My web application penetration testing is led by people, not scanners. I log in as each of your user roles and try to break the rules your product depends on: who can see which record, what a discount code can do, whether a checkout total can be changed. Every finding comes with proof, a fix your developers can apply, and a free retest.',
    facts: [
      { label: 'Typical duration', value: '5–15 testing days' },
      { label: 'Standards', value: 'OWASP WSTG · ASVS' },
      { label: 'Approach', value: 'Grey-box, authenticated' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'webapp',
    illustrationAlt:
      'Web application penetration testing illustration: a checkout form with an injected price parameter and a stolen session cookie',
  },

  overview: {
    title: 'What web application penetration testing actually is',
    body: [
      'A web application penetration test is a time-boxed, authorised attack on your application, carried out by someone who thinks like a real adversary. The goal is not to produce a long list of theoretical issues. It is to answer a precise question: what could a motivated attacker, or a curious customer, do to your users, your data and your revenue through this application?',
      'Automated scanners are good at known patterns: an outdated library, a missing header, a reflected parameter. They are poor at understanding intent. A scanner does not know that a "viewer" should never approve an invoice, that a coupon should apply once, or that a refund should never exceed the original payment. Those business-logic and authorisation flaws are where the serious breaches happen, and they are found by people who read your application the way an attacker does.',
      'I work grey-box by default. You give me test accounts for every role, a short walkthrough and, where possible, API documentation. That lets me spend the engagement on depth rather than on guessing. Black-box testing is available when you specifically want to measure what an outsider can learn, and white-box testing with source access is the fastest route to complete coverage on critical flows.',
      'The output is evidence you can act on: each issue rated with CVSS v4.0 and real business impact, reproduced step by step, and paired with a practical fix for your stack. When your team has fixed it, I retest and update the report, so you finish with a clean document you can share with customers, auditors and investors.',
    ],
    glance: [
      { label: 'Best for', value: 'SaaS, fintech, e-commerce, portals and internal tools' },
      { label: 'Test type', value: 'Grey-box (default), black-box or white-box' },
      { label: 'Environment', value: 'Staging preferred; production with safeguards' },
      { label: 'Effort driver', value: 'Roles, workflows and integrations, not page count' },
      { label: 'Output', value: 'Executive summary, technical findings, retest letter' },
    ],
  },

  scenarios: [
    {
      title: 'Change one ID, see every invoice',
      setup: 'A SaaS billing portal with per-company accounts.',
      steps: [
        'Log in as company A',
        'Change the invoice ID in a download link',
        "Script the IDs: every company's invoices download",
      ],
      impact: 'Cross-tenant data exposure that no scanner flags as a vulnerability.',
      ids: ['A01'],
    },
    {
      title: 'Coupon stacking at checkout',
      setup: 'An e-commerce checkout with discount codes.',
      steps: [
        'Apply a coupon, then replay the request in parallel',
        'Race condition applies it five times',
        'Order completes at a negative total',
      ],
      impact: 'Free goods and refunds paid out by the business logic itself.',
      ids: ['A04'],
    },
    {
      title: 'Password reset takeover',
      setup: 'A login flow with email-based password reset.',
      steps: [
        'Request a reset for the victim',
        'Inject a second email via a duplicated parameter',
        "The reset link arrives in the attacker's inbox",
      ],
      impact: 'Account takeover of any user, including administrators.',
      ids: ['A07'],
    },
  ],

  risks: {
    title: 'Your application is the front door, and it is always open',
    intro:
      'Most breaches of modern companies start at an application that was working exactly as coded, just not as intended. These are the risks a web app pentest is designed to surface before someone else does.',
    items: [
      {
        title: 'Data exposure between customers',
        body: 'A missing ownership check on one endpoint can expose every customer’s records. In multi-tenant SaaS this is the most common critical finding, and the most damaging to trust.',
      },
      {
        title: 'Account takeover',
        body: 'Weak password reset flows, predictable tokens, missing rate limits and session handling bugs let attackers become your users, including your administrators.',
      },
      {
        title: 'Revenue and fraud loss',
        body: 'Price manipulation, coupon stacking, negative quantities and race conditions in wallets turn business logic into a money printer for the attacker.',
      },
      {
        title: 'Regulatory consequences',
        body: 'Under India’s DPDP Act, GDPR and sector rules from RBI and SEBI, a preventable breach of personal data brings penalties, notifications and audits.',
      },
      {
        title: 'Stalled enterprise deals',
        body: 'Enterprise buyers ask for a recent third-party pentest report in their security questionnaire. Without one, deals slow down or stop.',
      },
      {
        title: 'Supply-chain entry point',
        body: 'Your web app often holds API keys and integrations with payment, email and cloud providers. Compromising it can be the first step into your wider estate.',
      },
    ],
  },

  checklist: {
    title: 'What I test in a web application',
    intro:
      'My checklist is built on the OWASP Web Security Testing Guide and ASVS, then adapted to your stack and business. These are the areas every engagement covers; depth depends on scope.',
    groups: [
      {
        title: 'Authentication',
        items: [
          'Login, MFA and SSO (SAML / OIDC) implementation',
          'Password reset and account recovery logic',
          'Brute-force, credential stuffing and lockout controls',
          'Remember-me, magic links and OTP handling',
          'Default, test and orphaned accounts',
        ],
      },
      {
        title: 'Authorisation & access control',
        items: [
          'Horizontal access (IDOR) across users and tenants',
          'Vertical privilege escalation between roles',
          'Function-level checks on every state-changing action',
          'Admin panel and internal route exposure',
          'Multi-tenant isolation in shared resources',
        ],
      },
      {
        title: 'Session management',
        items: [
          'Cookie flags, scope and lifetime',
          'Session fixation and invalidation on logout / password change',
          'JWT signing, algorithms and claim validation',
          'CSRF protections on sensitive actions',
          'Concurrent session controls',
        ],
      },
      {
        title: 'Business logic',
        items: [
          'Price, quantity and discount tampering',
          'Workflow step skipping and replay',
          'Race conditions on balances, coupons and limits',
          'Abuse of referral, reward and trial mechanics',
          'Approval chains and maker-checker bypass',
        ],
      },
      {
        title: 'Injection & input handling',
        items: [
          'SQL, NoSQL, LDAP and command injection',
          'Server-side template injection',
          'Stored, reflected and DOM-based XSS',
          'XML external entities and unsafe deserialisation',
          'HTTP request smuggling and header injection',
        ],
      },
      {
        title: 'Server-side & infrastructure',
        items: [
          'SSRF to cloud metadata and internal services',
          'File upload validation, storage and execution',
          'Path traversal and local file inclusion',
          'Security headers, CORS and CSP configuration',
          'Information leakage in errors, comments and source maps',
        ],
      },
      {
        title: 'Client-side',
        items: [
          'Secrets and keys in JavaScript bundles',
          'postMessage and DOM clobbering issues',
          'Third-party script and dependency risk',
          'Clickjacking on sensitive pages',
          'Local storage of tokens and personal data',
        ],
      },
      {
        title: 'Integrations',
        items: [
          'Payment gateway callbacks and signature checks',
          'Webhooks: authentication and replay protection',
          'OAuth flows with third-party providers',
          'Email, SMS and notification abuse',
          'Export and import features (CSV injection, data leakage)',
        ],
      },
      {
        title: 'Data protection',
        items: [
          'Personal data exposed in responses beyond need',
          'Encryption in transit and sensitive data at rest',
          'Logging of secrets and personal data',
          'Data retention and deletion flows (DPDP rights)',
          'Masking of card, Aadhaar and bank data',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I test your web application',
    intro:
      'Every engagement follows the same disciplined path, so results are repeatable and nothing is left to chance. You get a named lead tester and a shared channel for the whole engagement.',
    steps: [
      {
        title: 'Scoping and threat modelling',
        body: 'I walk through the product with your team, list roles, critical workflows and integrations, and agree what an attacker would most want. That shapes where I spend the hours.',
      },
      {
        title: 'Reconnaissance and mapping',
        body: 'I crawl and manually explore every feature as each role, capture the full request surface in my proxy, and map hidden endpoints from JavaScript, documentation and error messages.',
      },
      {
        title: 'Automated coverage',
        body: 'Scanners and custom scripts sweep for known vulnerability classes. Every result is verified by hand; false positives never reach your report.',
      },
      {
        title: 'Manual exploitation',
        body: 'I attack authorisation, business logic, sessions and injection points by hand, chaining low-severity issues into realistic attack paths where they exist.',
      },
      {
        title: 'Live escalation',
        body: 'If I find a critical issue, such as data exposure across tenants, I tell you the same day with a proof and a suggested fix. You do not wait for the report.',
      },
      {
        title: 'Reporting and readout',
        body: 'You receive the report and a call where I walk developers through each finding and answer questions. Executives get a short, plain-language summary.',
      },
      {
        title: 'Retest and evidence',
        body: 'After fixes, I retest every reported issue and issue an updated report plus a retest letter you can share with customers and auditors.',
      },
    ],
    standards: [
      {
        name: 'OWASP Web Security Testing Guide (WSTG)',
        note: 'My test case backbone for web applications.',
        href: 'https://owasp.org/www-project-web-security-testing-guide/',
      },
      {
        name: 'OWASP ASVS',
        note: 'Used to define coverage levels and requirements.',
        href: 'https://owasp.org/www-project-application-security-verification-standard/',
      },
      {
        name: 'OWASP Top 10 (2021)',
        note: 'The baseline risk categories every report maps to.',
        href: 'https://owasp.org/Top10/',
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
      'I use the industry-standard toolkit, plus my own scripts for your specific logic. Tools find patterns; the people using them find the vulnerabilities that matter.',
    items: [
      {
        name: 'Burp Suite Professional',
        use: 'Intercepting proxy, manual testing and extension-driven checks',
      },
      { name: 'OWASP ZAP', use: 'Secondary proxy and scripted scanning' },
      { name: 'ffuf', use: 'Content and parameter discovery' },
      { name: 'sqlmap', use: 'Controlled confirmation of SQL injection' },
      { name: 'Nuclei', use: 'Template-based checks for known issues' },
      { name: 'Autorize / AuthMatrix', use: 'Systematic access-control testing across roles' },
      { name: 'Turbo Intruder', use: 'Race-condition and timing attacks' },
      { name: 'Custom scripts', use: 'Business-logic abuse specific to your product' },
    ],
    note: 'Testing is non-destructive by default. I agree rate limits and safe hours for production, and never run denial-of-service tests without written approval.',
  },

  deliverables: {
    title: 'A report developers can fix from, and executives can read',
    intro:
      'My reports are written for two audiences at once. Every finding is reproducible, prioritised by real risk and paired with a fix for your framework.',
    items: [
      {
        title: 'Executive summary',
        body: 'Overall risk posture, key themes and what to fix first, in two pages without jargon.',
      },
      {
        title: 'Detailed findings',
        body: 'Title, severity, CVSS v4.0 vector, affected endpoint, step-by-step proof with request/response evidence, impact and remediation.',
      },
      {
        title: 'Fix guidance for your stack',
        body: 'Code-level examples for your framework (for example Django, Spring, Laravel, Node or .NET), not generic advice.',
      },
      {
        title: 'Retest report and letter',
        body: 'Status of every finding after fixes, and a signed letter confirming the test and retest dates and scope.',
      },
      {
        title: 'Ticket-ready export',
        body: 'Findings in CSV or JSON for import into Jira, Linear or GitHub Issues.',
      },
    ],
    mockup: {
      kind: 'request',
      title: 'proxy · checkout · finding KN-WEB-03',
      request: [
        'POST /api/cart/checkout HTTP/2',
        'Host: shop.example',
        'Cookie: session=6f1c…',
        'Content-Type: application/json',
        '',
        '{"items":[{"sku":"A-114","qty":2,',
        ' "unit_price":1}],"coupon":"WELCOME10"}',
      ],
      response: [
        'HTTP/2 200 OK',
        'Content-Type: application/json',
        '',
        '{"order_id":"ORD-88412",',
        ' "total":2.00, "currency":"INR",',
        ' "status":"payment_captured"}',
      ],
      mark: ['"unit_price":1', '"total":2.00'],
    },
    mockupCaption:
      'Example finding: the checkout trusted a client-supplied unit price, so a ₹2,400 order was captured for ₹2. Fictional data.',
  },

  timeline: {
    title: 'From kickoff to clean report in about three weeks',
    intro:
      'A typical mid-sized application, with three to five roles and a handful of integrations, follows this rhythm. Small apps move faster; complex platforms take longer.',
    phases: [
      {
        when: 'Day 0–2',
        title: 'Scope and access',
        body: 'Scoping call, NDA, rules of engagement, test accounts and environment access.',
      },
      {
        when: 'Day 3–12',
        title: 'Testing',
        body: 'Mapping, automated coverage and manual exploitation, with same-day alerts for critical issues.',
      },
      {
        when: 'Day 13–15',
        title: 'Report and readout',
        body: 'Report delivered, walkthrough call with developers and a summary for leadership.',
      },
      {
        when: 'Your pace',
        title: 'Fix',
        body: 'Your team fixes. I answer questions in the shared channel while you work.',
      },
      {
        when: 'Within 60 days',
        title: 'Retest',
        body: 'I verify every fix and issue the updated report and retest letter.',
      },
    ],
  },

  engagement: {
    intro: 'Choose the model that matches how often your application changes.',
    models: [
      {
        name: 'One-time pentest',
        bestFor: 'Launches, audits, customer reviews',
        body: 'A full-scope test of the current release with report and retest. Ideal before a launch, a funding round or an enterprise security review.',
      },
      {
        name: 'Release-based testing',
        bestFor: 'Teams shipping major features',
        body: 'Focused tests on new features and changed flows each release, plus an annual full-scope test. Keeps the report current without retesting everything.',
      },
      {
        name: 'Annual programme',
        bestFor: 'Regulated and fast-moving products',
        body: 'A yearly calendar of full and incremental tests, priority scheduling and a standing channel with your testers for questions between engagements.',
      },
    ],
  },

  compliance: {
    intro:
      'A web application pentest is one of the most frequently requested pieces of evidence in audits and customer reviews. Here is where it fits.',
    items: [
      {
        name: 'ISO 27001:2022',
        how: 'Supports Annex A 8.8 (technical vulnerabilities) and 8.29 (security testing in development and acceptance).',
      },
      {
        name: 'SOC 2',
        how: 'Evidence for CC4.1 and CC7.1 monitoring and vulnerability management criteria.',
      },
      {
        name: 'PCI DSS v4.0',
        how: 'Covers application-layer testing under Requirement 11.4 for apps in or connected to the cardholder data environment.',
      },
      {
        name: 'DPDP Act 2023',
        how: 'Demonstrates the reasonable security safeguards the Act expects for personal data.',
      },
      {
        name: 'RBI & SEBI CSCRF',
        how: 'Application security testing for regulated entities. Where an empanelled auditor is mandatory, I tell you at scoping.',
      },
      { name: 'GDPR', how: 'Article 32 asks for regular testing of the effectiveness of security measures.' },
    ],
  },

  caseStudy: cases.checkout,

  faqs: [
    {
      question: 'How long does a web application penetration test take?',
      answer:
        'Most applications need 5 to 15 testing days. The main drivers are the number of user roles, the complexity of workflows and the integrations involved, not the number of pages. I give you a fixed effort estimate after a 30-minute scoping call.',
    },
    {
      question: 'Do you test in production or staging?',
      answer:
        'Staging is preferred when it mirrors production. If you need production tested, I agree safe hours, rate limits and excluded actions in writing, and testing stays non-destructive.',
    },
    {
      question: 'What is the difference between a vulnerability scan and a web app pentest?',
      answer:
        'A scan runs automated checks for known patterns. A pentest uses those scans as a starting point, then has testers manually attack authorisation, business logic and chained issues that tools cannot understand. Most critical findings come from the manual part.',
    },
    {
      question: 'What do you need from us to start?',
      answer:
        'A signed NDA and authorisation, test accounts for each role, the in-scope URLs and environments, and ideally API documentation and a short product walkthrough. I send a one-page checklist after scoping.',
    },
    {
      question: 'Will testing break our application?',
      answer:
        'Testing is non-destructive by default and I avoid load-heavy techniques. I test state-changing functions with test data, and I agree anything risky with you before doing it.',
    },
    {
      question: 'Is the retest really free?',
      answer:
        'Yes. One retest of all reported findings is included, typically within 60 days of the report. You receive an updated report and a retest letter.',
    },
    {
      question: 'Can you test single-page apps built with React, Angular or Next.js?',
      answer:
        'Yes. Modern SPAs move logic into the browser and APIs, so I test both: the client bundle for exposed secrets and unsafe patterns, and the underlying API for authorisation and logic flaws.',
    },
    {
      question: 'Will your report satisfy our enterprise customer’s security questionnaire?',
      answer:
        'My reports include scope, methodology, dates, findings and retest status, which is what security reviewers look for. I can also provide a shorter attestation letter that does not disclose vulnerability details.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing/api',
      '/cybersecurity/secure-code-review',
      '/cybersecurity/vapt',
      '/cybersecurity/penetration-testing/cloud',
    ],
    posts: [posts.whatIsVapt, posts.apiChecklist, posts.owaspLlm],
  },

  cta: {
    title: 'Find the logic flaws before your',
    highlight: 'customers',
    suffix: ' do.',
    description:
      'Tell me about your application and its user roles. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
