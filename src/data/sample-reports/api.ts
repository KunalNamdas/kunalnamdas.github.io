import type { Finding, SampleReport } from '@/data/sample-report'
import { apiTop10, cheat, commonRules, cwe, distribution, nist115, rating, versions } from './shared'

/** SAMPLE: "Orbitline Logistics — FICTIONAL", a REST + GraphQL shipping API. */
export const report: SampleReport = {
  client: 'Orbitline Logistics — FICTIONAL',
  clientShort: 'Orbitline Logistics',
  title: 'API Penetration Test (REST & GraphQL)',
  reportId: 'KN-SAMPLE-2026-022',
  classification: 'SAMPLE — fictional company, for demonstration only',
  testWindow: '7–14 September 2026',
  reportDate: '17 September 2026',
  retestDate: '8 October 2026',
  versions: versions('16 Sep 2026', '17 Sep 2026', '8 Oct 2026'),
  distribution: distribution('Orbitline Logistics', [
    { role: 'API Platform Lead, Orbitline Logistics', copy: 'Full report' },
  ]),
  overallBefore: 'Critical',
  overallAfter: 'Low',
  summary: [
    'Orbitline Logistics asked Kunal Namdas to test its public shipping API, used by 1,200 e-commerce merchants, ahead of a partner security review. Over six testing days I identified 5 findings: 1 critical, 2 high, 1 medium and 1 low.',
    'The critical issue let any merchant API key change the delivery address of any other merchant’s shipment, enabling parcel theft at scale. Two high-risk issues exposed customer names, phone numbers and addresses through GraphQL and allowed a merchant to raise their own credit limit.',
    'Orbitline fixed all critical and high findings within 21 days. My retest on 8 October 2026 verified 4 findings as fixed; one low finding is risk-accepted.',
  ],
  keyRecommendations: [
    'Check object ownership on every read and write, for REST and GraphQL alike.',
    'Bind request bodies to explicit allowlists of writable fields.',
    'Disable GraphQL introspection in production and enforce field-level authorisation.',
    'Rate-limit by API key and by object, not just by IP.',
  ],
  scope: {
    inScope: [
      { asset: 'api.orbitline.example/v3', type: 'REST API (OpenAPI 3.1, 64 operations)' },
      { asset: 'api.orbitline.example/graphql', type: 'GraphQL API (tracking and reporting)' },
      { asset: 'hooks.orbitline.example', type: 'Webhook delivery service' },
    ],
    outOfScope: ['Merchant dashboard UI (tested separately)', 'Denial-of-service', 'Carrier partner APIs'],
    roles: ['Unauthenticated', 'Merchant API key', 'Merchant admin key', 'Internal ops token'],
    rules: [
      'Two test merchants with synthetic shipments were provided for cross-tenant tests.',
      ...commonRules,
    ],
  },
  methodology: [
    {
      name: 'OWASP API Security Top 10 (2023)',
      use: 'Primary risk catalogue: object, property and function-level authorisation, resource consumption, business flows.',
      href: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/',
    },
    {
      name: 'OWASP Web Security Testing Guide (WSTG)',
      use: 'Authentication, input validation and GraphQL test cases.',
      href: 'https://owasp.org/www-project-web-security-testing-guide/',
    },
    nist115,
  ],
  phases: [
    {
      name: 'Spec review',
      days: 'Day 1',
      body: 'OpenAPI and GraphQL schema review, role matrix, endpoint inventory.',
    },
    {
      name: 'Authorisation',
      days: 'Days 2–3',
      body: 'Every object and function tested with two merchants and every key type.',
    },
    {
      name: 'Logic & input',
      days: 'Days 4–5',
      body: 'Business flows, mass assignment, injection, webhooks, rate limits.',
    },
    { name: 'Reporting', days: 'Day 6', body: 'Impact proof, QA, readout with the API team.' },
  ],
  rating,
  roadmap: [
    {
      when: '0–7 days',
      title: 'Stop parcel theft',
      items: ['F-01 Ownership check on shipment updates', 'Audit logs for past address changes'],
    },
    {
      when: '8–30 days',
      title: 'Close data and money paths',
      items: ['F-02 GraphQL field authorisation', 'F-03 Writable-field allowlist'],
    },
    {
      when: '31–90 days',
      title: 'Harden',
      items: ['F-04 Per-key rate limits', 'F-05 Generic error messages', 'Authorisation tests in CI'],
    },
  ],
}

export const findings: Finding[] = [
  {
    id: 'F-01',
    title: 'Any merchant can change the delivery address of another merchant’s shipment (BOLA)',
    risk: 'critical',
    cvss: {
      score: 8.6,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale:
      'Raised to Critical: shipment IDs are guessable, merchant keys are self-service, and redirecting parcels causes direct financial loss for merchants and their customers.',
    likelihood: 5,
    impact: 5,
    asset: 'PATCH api.orbitline.example/v3/shipments/{shipmentId}',
    category: 'OWASP API1:2023 Broken Object Level Authorization · CWE-639',
    description:
      'The update endpoint checks that the API key is valid but not that the shipment belongs to the key’s merchant. Shipment IDs are a date plus a 5-digit counter.',
    poc: {
      steps: [
        'With merchant A’s key, send a PATCH for a shipment created by merchant B.',
        'Set deliveryAddress to a tester-controlled address.',
        'The API returns 200 and the tracking page for merchant B’s customer shows the new address.',
      ],
      mockup: {
        kind: 'http',
        request:
          'PATCH /v3/shipments/SHP-20260908-[[41873]] HTTP/1.1\nHost: api.orbitline.example\nX-Api-Key: [[merchant-A-key]]\nContent-Type: application/json\n\n{ "deliveryAddress": { "line1": "[[Tester drop point]]", "pin": "411001" } }',
        response:
          'HTTP/1.1 200 OK\n\n{ "id": "SHP-20260908-[[41873]]", "merchant": "m_[[B-209]]", "status": "address_updated" }',
      },
      caption: 'Merchant A’s key updates merchant B’s shipment.',
    },
    impactText:
      'An attacker with a free merchant account could redirect high-value parcels from every merchant on the platform. Losses, chargebacks and reputational damage would fall on Orbitline and its merchants.',
    remediation: [
      'Load the shipment scoped by the merchant ID from the API key; return 404 if it does not match.',
      'Use random, non-sequential shipment identifiers.',
      'Require customer confirmation (OTP) for delivery address changes after dispatch.',
    ],
    references: [
      {
        name: 'OWASP API1:2023 Broken Object Level Authorization',
        href: apiTop10('0xa1-broken-object-level-authorization'),
      },
      { name: 'CWE-639', href: cwe(639) },
    ],
    retest: { status: 'Fixed', note: 'Ownership check in a shared middleware; IDs migrated to ULIDs.' },
  },
  {
    id: 'F-02',
    title: 'GraphQL exposes customer phone numbers and addresses across merchants',
    risk: 'high',
    cvss: {
      score: 7.1,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale: 'Kept at High: personal data of end customers, reachable with any merchant key.',
    likelihood: 4,
    impact: 4,
    asset: 'POST api.orbitline.example/graphql (query trackingEvents)',
    category: 'OWASP API3:2023 Broken Object Property Level Authorization · CWE-213',
    description:
      'Introspection is enabled, revealing a recipient field on trackingEvents. The resolver returns recipient details for any tracking number, with no merchant check.',
    poc: {
      steps: [
        'Run an introspection query to list the schema.',
        'Query trackingEvents for tracking numbers from merchant B, selecting recipient { name phone address }.',
        'Receive full recipient details.',
      ],
      mockup: {
        kind: 'http',
        request:
          'POST /graphql HTTP/1.1\nX-Api-Key: [[merchant-A-key]]\n\n{ "query": "{ trackingEvents(awb: \\"OL[[77310452]]\\") { recipient { name phone address } } }" }',
        response:
          'HTTP/1.1 200 OK\n\n{ "data": { "trackingEvents": { "recipient": { "name": "[[Test Customer]]", "phone": "+91 [[98XXXXXX12]]", "address": "[[…]]" } } } }',
      },
      caption: 'A field the UI never shows is returned by the API.',
    },
    impactText:
      'Names, phone numbers and home addresses of all end customers could be harvested, a reportable personal-data breach.',
    remediation: [
      'Add field-level authorisation to the recipient resolver.',
      'Disable introspection in production; publish a filtered schema to merchants.',
      'Apply query depth and cost limits.',
    ],
    references: [
      { name: 'OWASP API3:2023 BOPLA', href: apiTop10('0xa3-broken-object-property-level-authorization') },
      { name: 'OWASP GraphQL Cheat Sheet', href: cheat('GraphQL_Cheat_Sheet') },
    ],
    retest: { status: 'Fixed', note: 'Resolver checks ownership; introspection off in production.' },
  },
  {
    id: 'F-03',
    title: 'Mass assignment lets a merchant raise their own credit limit',
    risk: 'high',
    cvss: {
      score: 7.1,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale: 'Kept at High: a merchant can ship on credit far beyond their approved limit.',
    likelihood: 4,
    impact: 4,
    asset: 'PUT api.orbitline.example/v3/merchants/me',
    category: 'OWASP API3:2023 · CWE-915',
    description:
      'The profile update accepts the whole merchant object, including creditLimit and tier, which only finance should change.',
    poc: {
      steps: [
        'Send PUT /v3/merchants/me with "creditLimit": 5000000.',
        'The response and the dashboard show the new limit.',
      ],
      mockup: {
        kind: 'http',
        request:
          'PUT /v3/merchants/me HTTP/1.1\nX-Api-Key: [[merchant-A-key]]\n\n{ "displayName": "Test A", "creditLimit": 5000000, "tier": "enterprise" }',
        response: 'HTTP/1.1 200 OK\n\n{ "creditLimit": 5000000, "tier": "enterprise" }',
      },
      caption: 'Privileged fields accepted from the client.',
    },
    impactText: 'Merchants could ship without paying, leaving Orbitline with unrecoverable receivables.',
    remediation: [
      'Bind input to a DTO of writable fields only.',
      'Move credit and tier changes to an internal finance API.',
    ],
    references: [
      { name: 'CWE-915: Improperly Controlled Modification of Object Attributes', href: cwe(915) },
      { name: 'OWASP Mass Assignment Cheat Sheet', href: cheat('Mass_Assignment_Cheat_Sheet') },
    ],
    retest: { status: 'Fixed', note: 'Writable-field allowlist in place; finance-only fields ignored.' },
  },
  {
    id: 'F-04',
    title: 'No rate limit on tracking lookups allows bulk scraping',
    risk: 'medium',
    cvss: {
      score: 6.9,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N',
      severity: 'medium',
    },
    riskRationale:
      'Kept at Medium: public tracking data only, but at volume it reveals merchant order patterns.',
    likelihood: 4,
    impact: 2,
    asset: 'GET api.orbitline.example/v3/track/{awb}',
    category: 'OWASP API4:2023 Unrestricted Resource Consumption · CWE-770',
    description: 'Unauthenticated tracking accepts unlimited requests; AWB numbers are sequential.',
    poc: {
      steps: [
        'Enumerate 50,000 sequential AWBs in 12 minutes from one IP.',
        'Collect city, merchant name and delivery dates for each.',
      ],
      mockup: {
        kind: 'table',
        title: 'Enumeration script output',
        columns: ['AWB', 'Merchant', 'City', 'Status'],
        rows: [
          ['OL[[77310450]]', '[[Merchant B]]', 'Pune', 'Delivered'],
          ['OL[[77310451]]', '[[Merchant C]]', 'Delhi', 'In transit'],
          ['OL[[77310452]]', '[[Merchant B]]', 'Mumbai', 'Out for delivery'],
        ],
      },
      caption: 'Sequential AWBs and no throttling.',
    },
    impactText: 'Competitors could map merchants’ volumes and customer regions.',
    remediation: [
      'Rate-limit by IP and fingerprint.',
      'Require the destination PIN code alongside the AWB for details.',
    ],
    references: [{ name: 'OWASP API4:2023', href: apiTop10('0xa4-unrestricted-resource-consumption') }],
    retest: { status: 'Fixed', note: 'Rate limit and PIN check added.' },
  },
  {
    id: 'F-05',
    title: 'Verbose errors reveal internal hostnames and stack traces',
    risk: 'low',
    cvss: {
      score: 6.9,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N',
      severity: 'medium',
    },
    riskRationale: 'Lowered from Medium to Low: the details help reconnaissance but give no direct access.',
    likelihood: 3,
    impact: 1,
    asset: 'All /v3 endpoints on malformed JSON',
    category: 'OWASP API8:2023 Security Misconfiguration · CWE-209',
    description:
      'Malformed requests return framework stack traces with internal service names and library versions.',
    poc: {
      steps: ['Send a request body with a trailing comma.', 'The 500 response includes the stack trace.'],
      mockup: {
        kind: 'http',
        request: 'POST /v3/shipments HTTP/1.1\n\n{ "weight": 2, }',
        response:
          'HTTP/1.1 500 Internal Server Error\n\nSyntaxError: Unexpected token } in JSON\n  at parse (/srv/[[shipments-svc]]/node_modules/body-parser/…)\n  host: [[ip-10-0-4-17.internal]]',
      },
      caption: 'Stack trace in a production response.',
    },
    impactText: 'Gives attackers internal names and versions to plan further attacks.',
    remediation: ['Return generic error bodies with a correlation ID; log details server-side.'],
    references: [{ name: 'CWE-209: Error Message Containing Sensitive Information', href: cwe(209) }],
    retest: {
      status: 'Risk accepted',
      note: 'Accepted until the gateway migration in Q1; WAF rule strips traces meanwhile.',
    },
  },
]
