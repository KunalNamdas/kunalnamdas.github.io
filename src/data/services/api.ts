import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const api: ServiceContent = {
  path: '/cybersecurity/penetration-testing/api',
  keyword: 'API penetration testing',
  serviceType: 'API penetration testing',
  category: 'Penetration testing',
  shortName: 'API pentest',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Penetration testing', path: '/cybersecurity/penetration-testing' },
    { name: 'API', path: '/cybersecurity/penetration-testing/api' },
  ],
  meta: {
    title: 'API Penetration Testing & API Security Testing',
    description:
      'API penetration testing for REST, GraphQL and gRPC: BOLA, broken auth, mass assignment and business flows, mapped to OWASP API Top 10. Get a fixed quote.',
  },
  ctaLabel: 'Get your API pentest quote',
  contactService: 'API pentest',

  hero: {
    eyebrow: 'API penetration testing · API security testing',
    title: 'API penetration testing for the endpoints attackers target first',
    highlight: 'attackers target first',
    intro:
      'APIs carry your most valuable data with the thinnest layer of protection. My API penetration testing attacks REST, GraphQL and gRPC endpoints the way real adversaries do: swapping object IDs, replaying tokens, adding fields the client never sends and chaining calls into business-flow abuse. Every engagement is mapped to the OWASP API Security Top 10 (2023) and ends with a free retest.',
    facts: [
      { label: 'Typical duration', value: '4–12 testing days' },
      { label: 'Standard', value: 'OWASP API Top 10 (2023)' },
      { label: 'Protocols', value: 'REST · GraphQL · gRPC' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'api',
    illustrationAlt:
      'API penetration testing illustration showing an intercepted request where swapping a loan ID returns another borrower’s data (BOLA)',
  },

  overview: {
    title: 'Why API penetration testing is its own discipline',
    body: [
      'An API penetration test is a hands-on assessment of the interfaces your web front end, mobile apps, partners and internal services use to exchange data. Unlike a web application test, there is often no user interface to guide the tester and no browser enforcing rules. Whatever the server accepts is what an attacker can send.',
      'That is why API breaches look different. The classic critical finding is Broken Object Level Authorisation (BOLA): the API checks that you are logged in but not that the record you asked for is yours. Change one ID in a request and you are reading another customer’s statement, KYC file or medical report. Scanners almost never catch it, because the response looks perfectly normal.',
      'Modern APIs also expose more than their designers intended. Mobile apps call endpoints the web app never uses. Old versions stay online after a new one ships. Fields like "role" or "credit_limit" are accepted on update even though no screen sends them. GraphQL lets a client ask for exactly the nested data it wants, including data it should not have. I test for all of it.',
      'I work from your OpenAPI or Postman collection, GraphQL schema or gRPC proto files where available, and from captured traffic where not. Test accounts across roles and tenants let me prove authorisation flaws precisely, with matched request pairs your developers can replay in minutes.',
    ],
    glance: [
      { label: 'Best for', value: 'Fintech, SaaS, mobile back ends, partner and open-banking APIs' },
      { label: 'Inputs', value: 'OpenAPI / Postman / GraphQL schema, test accounts per role' },
      { label: 'Auth tested', value: 'OAuth 2.0, OIDC, JWT, API keys, mTLS, HMAC signing' },
      { label: 'Effort driver', value: 'Endpoints, roles, tenants and business flows' },
      { label: 'Output', value: 'Findings with replayable requests, retest letter' },
    ],
  },

  scenarios: [
    {
      title: 'BOLA in the mobile API',
      setup: 'A lending app whose API trusts the loan ID in the URL.',
      steps: [
        "Capture the app's traffic through a proxy",
        "Swap the loan ID for a neighbour's",
        'Download their KYC documents',
      ],
      impact: "Every borrower's identity documents are one request away.",
      ids: ['API1:2023'],
    },
    {
      title: 'Mass assignment to admin',
      setup: 'A user profile endpoint that accepts JSON updates.',
      steps: [
        'Add "role": "admin" to a profile update',
        'The API binds it without an allow-list',
        'Admin functions now work for a normal user',
      ],
      impact: 'Privilege escalation through a field the UI never shows.',
      ids: ['API3:2023', 'API5:2023'],
    },
    {
      title: 'Webhook to cloud metadata',
      setup: 'An integration feature that fetches a user-supplied webhook URL.',
      steps: [
        'Point the webhook at the cloud metadata address',
        'The server fetches it and returns the response',
        'Temporary cloud credentials leak to the attacker',
      ],
      impact: 'A product feature becomes a path into your cloud account.',
      ids: ['API7:2023', 'T1552.005'],
    },
  ],

  risks: {
    title: 'APIs are where data breaches now begin',
    intro:
      'Many of the largest data exposures of recent years came through APIs that authenticated users correctly and then trusted them too much. These are the business risks an API pentest addresses.',
    items: [
      {
        title: 'Mass data exposure',
        body: 'One unchecked object ID turns into a script that downloads every record. For lenders, brokers and health platforms that means KYC, financial and health data at scale.',
      },
      {
        title: 'Account and tenant takeover',
        body: 'Flawed token validation, weak password-reset APIs or confused tenant headers let attackers act as other users or other customers entirely.',
      },
      {
        title: 'Business-flow abuse',
        body: 'Unlimited OTP requests, coupon enumeration, bulk sign-ups and automated purchasing drain money and inventory without breaking a single "security" rule.',
      },
      {
        title: 'Shadow and zombie endpoints',
        body: 'Deprecated versions, debug routes and internal APIs exposed to the internet rarely get the same protection as the main release.',
      },
      {
        title: 'Partner and open-banking risk',
        body: 'APIs consumed by partners extend your perimeter into systems you do not control, and inherit their weaknesses.',
      },
      {
        title: 'Regulatory and contractual impact',
        body: 'DPDP, RBI and SEBI expectations, PCI DSS and enterprise customer contracts all assume your APIs protect personal and financial data.',
      },
    ],
  },

  checklist: {
    title: 'What I test in your APIs',
    intro:
      'Coverage starts with the OWASP API Security Top 10 (2023) and extends into the logic of your specific product. Every item is tested manually with real requests across roles and tenants.',
    groups: [
      {
        title: 'Object & property authorisation',
        items: [
          'BOLA / IDOR on every object reference (API1)',
          'Broken Object Property Level Authorisation: excessive data exposure and mass assignment (API3)',
          'Tenant ID and header tampering in multi-tenant APIs',
          'Predictable and enumerable identifiers',
          'Nested-object access in GraphQL resolvers',
        ],
      },
      {
        title: 'Authentication',
        items: [
          'Broken authentication flows (API2)',
          'JWT: algorithm confusion, weak secrets, missing expiry and audience checks',
          'OAuth 2.0 / OIDC: redirect URI, PKCE, scope and token leakage',
          'API key exposure in apps and repositories',
          'OTP, login and reset endpoints against brute force',
        ],
      },
      {
        title: 'Function-level authorisation',
        items: [
          'Admin and privileged functions reachable by normal users (API5)',
          'HTTP method switching (GET to PUT / DELETE)',
          'Hidden and undocumented routes',
          'Role checks on bulk and export operations',
          'Service-to-service trust assumptions',
        ],
      },
      {
        title: 'Business flows & resource use',
        items: [
          'Unrestricted access to sensitive business flows (API6)',
          'Unrestricted resource consumption: rate limits, pagination, payload size (API4)',
          'Race conditions on balances, limits and one-time actions',
          'GraphQL batching, aliasing and depth abuse',
          'Replay of signed or idempotent requests',
        ],
      },
      {
        title: 'Injection & server-side',
        items: [
          'SQL, NoSQL and command injection through JSON and query parameters',
          'Server-Side Request Forgery via URLs, webhooks and file fetchers (API7)',
          'XML / XXE in legacy and SOAP endpoints',
          'Deserialisation and template injection',
          'Unsafe consumption of third-party APIs (API10)',
        ],
      },
      {
        title: 'Configuration & inventory',
        items: [
          'Security misconfiguration: CORS, verbose errors, TLS, headers (API8)',
          'Improper inventory: old versions, staging hosts, debug endpoints (API9)',
          'GraphQL introspection and field suggestions in production',
          'gRPC reflection and unauthenticated methods',
          'Gateway and WAF bypass paths',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I test an API',
    intro:
      'My method is designed to prove authorisation flaws precisely and to cover the endpoints your documentation forgot.',
    steps: [
      {
        title: 'Specification and traffic review',
        body: 'I import your OpenAPI, Postman or GraphQL schema, then capture real traffic from your web and mobile clients to find endpoints the documentation does not mention.',
      },
      {
        title: 'Role and tenant matrix',
        body: 'I build a matrix of every endpoint against every role and tenant, so each authorisation decision is tested with a matched pair of requests.',
      },
      {
        title: 'Authentication deep-dive',
        body: 'Token issuance, validation, refresh, revocation and every login, OTP and reset path are tested for bypass, leakage and brute-force resistance.',
      },
      {
        title: 'Authorisation testing',
        body: 'Object IDs, properties, functions and tenant boundaries are attacked systematically with tooling plus manual analysis of every interesting response.',
      },
      {
        title: 'Business-flow abuse',
        body: 'I model how your API makes money or moves data, then try to abuse those flows through automation, race conditions and parameter tampering.',
      },
      {
        title: 'Injection and SSRF',
        body: 'Every parameter that reaches a database, interpreter, URL fetcher or downstream API is tested for injection and request forgery.',
      },
      {
        title: 'Report, readout and retest',
        body: 'You receive findings with replayable requests, a developer walkthrough and a retest of every fix within the agreed window.',
      },
    ],
    standards: [
      {
        name: 'OWASP API Security Top 10 (2023)',
        note: 'The primary risk taxonomy for every API report.',
        href: 'https://owasp.org/API-Security/',
      },
      {
        name: 'OWASP WSTG',
        note: 'Supporting test cases for authentication, session and input handling.',
        href: 'https://owasp.org/www-project-web-security-testing-guide/',
      },
      {
        name: 'OWASP ASVS (V4 Access Control, V13 API)',
        note: 'Requirements used to define expected controls.',
        href: 'https://owasp.org/www-project-application-security-verification-standard/',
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
      'Tools give me coverage and repeatability. The findings that matter most still come from a tester reading responses and asking "should I be able to see this?"',
    items: [
      { name: 'Burp Suite Professional', use: 'Interception, replay and authorisation testing extensions' },
      { name: 'Postman / Insomnia', use: 'Collection-driven testing from your specs' },
      { name: 'Autorize', use: 'Automated role-to-role authorisation comparison' },
      { name: 'InQL / GraphQL Voyager', use: 'GraphQL schema analysis and query crafting' },
      { name: 'grpcurl', use: 'Enumerating and calling gRPC services' },
      { name: 'jwt_tool', use: 'JWT tampering and validation testing' },
      { name: 'ffuf / Kiterunner', use: 'Route and version discovery' },
      { name: 'Custom scripts', use: 'Race conditions and business-flow automation' },
    ],
  },

  deliverables: {
    title: 'Findings your developers can replay in minutes',
    intro:
      'API findings are only useful if they can be reproduced quickly. Every authorisation issue comes with a matched pair of requests: the legitimate one and the attack.',
    items: [
      {
        title: 'Executive summary',
        body: 'Overall API risk, the themes behind the findings and the fixes with the biggest impact.',
      },
      {
        title: 'Endpoint coverage matrix',
        body: 'Which endpoints and roles were tested, so you can see exactly what the assurance covers.',
      },
      {
        title: 'Findings with replayable requests',
        body: 'Severity, CVSS v4.0, OWASP API Top 10 mapping, raw requests and responses, impact and remediation.',
      },
      {
        title: 'Fix patterns',
        body: 'Concrete guidance such as central object-ownership checks, allow-listed serialisers and token validation settings for your framework.',
      },
      {
        title: 'Retest report and letter',
        body: 'Updated status of every finding and a shareable letter for customers and auditors.',
      },
    ],
    mockup: {
      kind: 'request',
      title: 'proxy · lending-api · finding KN-API-01 (BOLA)',
      request: [
        'GET /v2/loans/48213/kyc-documents HTTP/2',
        'Host: api.lender.example',
        'Authorization: Bearer eyJ…user_A',
        'Accept: application/json',
        '',
        '# loan 48213 belongs to borrower B',
      ],
      response: [
        'HTTP/2 200 OK',
        'Content-Type: application/json',
        '',
        '{"borrower":"B. S••••",',
        ' "pan":"ABCPS••••K",',
        ' "files":["bank_stmt_6m.pdf","aadhaar_masked.pdf"]}',
      ],
      mark: ['48213', '"pan":"ABCPS••••K"'],
    },
    mockupCaption:
      'Example critical finding: an authenticated borrower can read another borrower’s KYC documents by changing the loan ID. Fictional data.',
  },

  timeline: {
    title: 'A typical API engagement',
    intro:
      'For an API with 40–120 endpoints and three to four roles. GraphQL and multi-tenant platforms usually sit at the upper end.',
    phases: [
      {
        when: 'Day 0–2',
        title: 'Specs and accounts',
        body: 'Collections or schema, test accounts per role and tenant, environment and rate-limit agreement.',
      },
      {
        when: 'Day 3–10',
        title: 'Testing',
        body: 'Matrix-driven authorisation testing, authentication, business flows and injection.',
      },
      {
        when: 'Day 11–12',
        title: 'Report and walkthrough',
        body: 'Report plus a working session with the engineers who own the API.',
      },
      {
        when: 'Your pace',
        title: 'Fix',
        body: 'I stay available to review proposed fixes before you deploy them.',
      },
      {
        when: 'Within 60 days',
        title: 'Retest',
        body: 'Every finding verified again; updated report and letter issued.',
      },
    ],
  },

  engagement: {
    intro: 'APIs change constantly. Pick the rhythm that keeps your assurance current.',
    models: [
      {
        name: 'One-time API pentest',
        bestFor: 'Launch, audit or partner onboarding',
        body: 'Full coverage of the current API version, with report and retest. Typical before a public launch or an open-banking partnership.',
      },
      {
        name: 'Version-based testing',
        bestFor: 'Teams releasing new API versions',
        body: 'A full test of each major version and focused tests on new endpoints in between, using your changelog to target effort.',
      },
      {
        name: 'Annual API programme',
        bestFor: 'Platforms with many APIs',
        body: 'A planned calendar across all your APIs and clients, priority scheduling and quarterly risk summaries for leadership.',
      },
    ],
  },

  compliance: {
    intro: 'API testing produces evidence for most frameworks that touch personal or financial data.',
    items: [
      {
        name: 'PCI DSS v4.0',
        how: 'Application-layer penetration testing of payment APIs under Requirement 11.4.',
      },
      {
        name: 'RBI cybersecurity',
        how: 'Assurance over digital lending and payment APIs for regulated entities and their partners.',
      },
      {
        name: 'SEBI CSCRF',
        how: 'Testing of trading and investor-facing APIs. If an empanelled auditor is mandatory for you, I confirm it at scoping.',
      },
      {
        name: 'ISO 27001:2022',
        how: 'Evidence for Annex A 8.8 and 8.29 on technical vulnerabilities and security testing.',
      },
      { name: 'SOC 2', how: 'Supports CC7.1 vulnerability management and customer-facing assurance.' },
      {
        name: 'DPDP Act 2023',
        how: 'Shows the reasonable security safeguards expected for personal data processed through APIs.',
      },
    ],
  },

  caseStudy: cases.lendingBola,

  faqs: [
    {
      question: 'What is the difference between API penetration testing and API security scanning?',
      answer:
        'Scanners check for known patterns such as missing headers or common injection strings. API penetration testing adds manual work across roles and tenants to find authorisation and business-logic flaws, like BOLA, that look like normal traffic to a scanner. Most critical API findings come from the manual part.',
    },
    {
      question: 'Do you need our API documentation?',
      answer:
        'It helps a lot. An OpenAPI file, Postman collection or GraphQL schema lets me spend time on depth rather than discovery. If documentation is incomplete, I also capture traffic from your web and mobile clients, which often reveals undocumented endpoints.',
    },
    {
      question: 'Can you test GraphQL and gRPC APIs?',
      answer:
        'Yes. For GraphQL I test introspection exposure, resolver-level authorisation, batching, aliasing and depth limits. For gRPC I work from proto files or server reflection and test authentication, authorisation and input handling on each method.',
    },
    {
      question: 'How many test accounts do you need?',
      answer:
        'Ideally two accounts per role, and accounts in at least two tenants or organisations for multi-tenant APIs. That lets me prove horizontal and cross-tenant access issues with matched requests.',
    },
    {
      question: 'Will API testing affect production performance?',
      answer:
        'I agree rate limits in advance and avoid load testing. Rate-limit and resource-consumption checks use small, controlled bursts. Testing a staging environment that mirrors production is preferred where it exists.',
    },
    {
      question: 'Is the OWASP API Security Top 10 enough?',
      answer:
        'It is the right baseline, and every report maps to it. Real engagements go further, into the specific business flows of your product, such as lending limits, payouts or trading actions, where the most expensive flaws usually live.',
    },
    {
      question: 'Do you test partner and open-banking APIs?',
      answer:
        'Yes, including OAuth consent flows, mTLS and signed-request implementations, partner scopes and how your API handles data returned from partners (unsafe consumption of APIs).',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing/web-application',
      '/cybersecurity/penetration-testing/mobile-application',
      '/cybersecurity/secure-code-review',
      '/cybersecurity/penetration-testing/cloud',
    ],
    posts: [posts.apiChecklist, posts.whatIsVapt, posts.owaspLlm],
  },

  cta: {
    title: 'Check every object ID before someone',
    highlight: 'else',
    suffix: ' does.',
    description:
      'Share your API spec or collection. I return a scoped plan, an effort estimate in testing days and a fixed quote, usually within 24 hours.',
  },
}
