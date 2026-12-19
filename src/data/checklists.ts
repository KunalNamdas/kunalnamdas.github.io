/**
 * Security checklists. The web page shows each checklist's summary and first
 * section; the full checklist is the gated PDF (scripts/build-pdfs.mjs).
 * Written for practitioners; references point to the public standards each
 * item comes from. Keep free of React and runtime imports (shared with PDFs).
 */
import type { DownloadId } from '@/lib/downloads'

export type Checklist = {
  id: DownloadId
  anchor: string
  title: string
  audience: string
  summary: string
  basedOn: { name: string; href: string }[]
  sections: { title: string; items: string[] }[]
}

export const checklists: Checklist[] = [
  {
    id: 'checklist-web-app',
    anchor: 'web-application',
    title: 'Web application security checklist',
    audience: 'Developers, QA and engineering leads shipping web apps',
    summary: 'Pre-release checks for authentication, sessions, access control, input handling, business logic and security headers, mapped to the OWASP Web Security Testing Guide.',
    basedOn: [
      { name: 'OWASP Web Security Testing Guide', href: 'https://owasp.org/www-project-web-security-testing-guide/' },
      { name: 'OWASP ASVS', href: 'https://owasp.org/www-project-application-security-verification-standard/' },
    ],
    sections: [
      {
        title: 'Authentication',
        items: [
          'MFA is available for all users and enforced for admins.',
          'Login, OTP and password reset are rate-limited per account and per IP.',
          'Passwords are hashed with a modern algorithm (Argon2id, scrypt or bcrypt).',
          'Login and reset responses do not reveal whether an account exists.',
          'Password reset tokens are single-use, random and expire within an hour.',
        ],
      },
      {
        title: 'Sessions',
        items: [
          'Session cookies use Secure, HttpOnly and an appropriate SameSite value.',
          'Sessions rotate on login and privilege change, and end on logout server-side.',
          'Idle and absolute session timeouts match the data’s sensitivity.',
          'State-changing requests are protected against CSRF.',
        ],
      },
      {
        title: 'Access control',
        items: [
          'Every request checks that the user may access that specific object (no IDOR).',
          'Role checks run on the server for every privileged function, not just in the UI.',
          'Tested with at least two users per role and across tenants.',
          'Admin interfaces are separated and restricted by network or strong auth.',
        ],
      },
      {
        title: 'Input and output',
        items: [
          'All database access uses parameterised queries or a safe ORM.',
          'Output is encoded for its context; raw HTML rendering is avoided or sanitised.',
          'File uploads check type by content, limit size and are stored outside the web root.',
          'Server-side URL fetches are restricted to an allowlist (SSRF).',
          'Errors return a generic message; details go to logs only.',
        ],
      },
      {
        title: 'Business logic',
        items: [
          'Prices, totals and limits are calculated on the server.',
          'Negative, zero and extreme values are rejected where they make no sense.',
          'Multi-step flows cannot be skipped or replayed out of order.',
          'Money-moving actions are idempotent and safe against race conditions.',
        ],
      },
      {
        title: 'Platform and headers',
        items: [
          'HTTPS only, with HSTS.',
          'A Content-Security-Policy is set and tested.',
          'X-Content-Type-Options, Referrer-Policy and frame-ancestors are configured.',
          'Dependencies are scanned and patched on a schedule.',
          'Secrets are kept out of the code repository and front-end bundles.',
        ],
      },
    ],
  },
  {
    id: 'checklist-api',
    anchor: 'api',
    title: 'API security checklist',
    audience: 'Backend and platform teams running REST or GraphQL APIs',
    summary: 'Checks for object and property authorisation, authentication, rate limits, business flows and inventory, mapped to the OWASP API Security Top 10 (2023).',
    basedOn: [{ name: 'OWASP API Security Top 10 (2023)', href: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/' }],
    sections: [
      {
        title: 'Authorisation (API1, API3, API5)',
        items: [
          'Every object access is checked against the caller’s identity and tenant.',
          'Responses return only the fields the caller may see; no “select *” serialisation.',
          'Request bodies are bound to an allowlist of writable fields (no mass assignment).',
          'Admin and internal functions are not reachable with ordinary user tokens.',
        ],
      },
      {
        title: 'Authentication (API2)',
        items: [
          'Tokens are validated for signature, issuer, audience and expiry on every call.',
          'The “none” algorithm and weak signing keys are rejected.',
          'Authentication endpoints are rate-limited and lock out on repeated failures.',
          'API keys can be scoped, rotated and revoked.',
        ],
      },
      {
        title: 'Resource and flow abuse (API4, API6)',
        items: [
          'Rate limits and quotas apply per user, per key and per IP.',
          'Pagination, payload size and query depth or complexity are capped.',
          'Sensitive business flows such as sign-up, checkout and OTP have abuse controls.',
        ],
      },
      {
        title: 'Server-side requests and integrations (API7, API10)',
        items: [
          'Outbound requests to user-supplied URLs are allowlisted and block internal ranges.',
          'Data from third-party APIs is validated like user input.',
          'Webhooks are signed and verified.',
        ],
      },
      {
        title: 'Configuration and inventory (API8, API9)',
        items: [
          'Every API version and environment is documented and owned.',
          'Old versions and debug endpoints are retired or protected.',
          'CORS uses an explicit origin allowlist.',
          'Errors do not leak stack traces or internal hostnames.',
          'API access is logged with user, object and outcome for investigation.',
        ],
      },
    ],
  },
  {
    id: 'checklist-cloud',
    anchor: 'cloud',
    title: 'Cloud security checklist',
    audience: 'DevOps, platform and security teams on AWS, Azure or GCP',
    summary: 'Identity, logging, network, storage and CI/CD checks that close the misconfigurations behind most cloud incidents, informed by the CIS Benchmarks.',
    basedOn: [
      { name: 'CIS Benchmarks', href: 'https://www.cisecurity.org/cis-benchmarks' },
      { name: 'AWS Security Reference Architecture', href: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/welcome.html' },
    ],
    sections: [
      {
        title: 'Identity and access',
        items: [
          'Root or owner accounts have MFA, no access keys and are used only for break-glass.',
          'People sign in through SSO with MFA; no long-lived personal access keys.',
          'Workloads use roles or managed identities, not static keys.',
          'Permissions are least-privilege and reviewed quarterly.',
          'Permission boundaries or SCPs prevent privilege escalation through IAM changes.',
        ],
      },
      {
        title: 'Logging and detection',
        items: [
          'Audit logging (CloudTrail, Activity Log, Cloud Audit Logs) is on in every region and account.',
          'Logs are stored centrally and protected from deletion.',
          'Alerts fire on root use, IAM changes, logging changes and public exposure.',
          'Threat detection (GuardDuty, Defender, Security Command Center) is enabled.',
        ],
      },
      {
        title: 'Storage and data',
        items: [
          'Account-level public access blocks are on for object storage.',
          'Buckets and disks are encrypted, with customer-managed keys for sensitive data.',
          'Snapshots and backups are not shared publicly.',
          'Database endpoints are private.',
        ],
      },
      {
        title: 'Network and compute',
        items: [
          'No management ports (SSH, RDP) open to the internet.',
          'Instance metadata requires session tokens (e.g. IMDSv2).',
          'Images and containers are scanned and patched.',
          'Egress from sensitive workloads is restricted.',
        ],
      },
      {
        title: 'CI/CD and secrets',
        items: [
          'Pipelines use short-lived federated credentials (OIDC), not stored keys.',
          'Secrets live in a secrets manager and never appear in logs.',
          'Infrastructure as code is scanned before deployment.',
          'Production deploys require review and are traceable to a commit.',
        ],
      },
    ],
  },
  {
    id: 'checklist-iso-27001',
    anchor: 'iso-27001',
    title: 'ISO 27001 readiness checklist',
    audience: 'Founders, compliance owners and IT leads preparing for certification',
    summary: 'The management-system clauses and Annex A themes to have in place before a certification audit, with the evidence auditors typically ask for.',
    basedOn: [{ name: 'ISO/IEC 27001:2022 (overview)', href: 'https://www.iso.org/standard/27001' }],
    sections: [
      {
        title: 'Context and leadership (clauses 4–5)',
        items: [
          'ISMS scope is defined, including locations, teams and systems.',
          'Interested parties and their requirements are documented.',
          'Top management has approved the information security policy.',
          'Roles and responsibilities for the ISMS are assigned.',
        ],
      },
      {
        title: 'Planning and risk (clause 6)',
        items: [
          'A risk assessment method is defined and applied.',
          'A risk treatment plan exists with owners and dates.',
          'The Statement of Applicability covers all 93 Annex A controls with justifications.',
          'Measurable security objectives are set.',
        ],
      },
      {
        title: 'Support and operation (clauses 7–8)',
        items: [
          'Staff have completed security awareness training, with records.',
          'Documented information is controlled (versions, approvals, access).',
          'Risk assessments are repeated at planned intervals and on change.',
        ],
      },
      {
        title: 'Annex A highlights',
        items: [
          'Asset inventory and acceptable use rules (5.9–5.10).',
          'Supplier security requirements and reviews (5.19–5.22).',
          'Incident management process, tested (5.24–5.28).',
          'Access control, privileged access and joiner/mover/leaver (5.15–5.18, 8.2).',
          'Vulnerability management, including penetration testing (8.8).',
          'Logging, monitoring and backup (8.13, 8.15–8.16).',
          'Secure development lifecycle (8.25–8.29).',
        ],
      },
      {
        title: 'Performance and improvement (clauses 9–10)',
        items: [
          'An internal audit has been completed against the full standard.',
          'A management review has been held and minuted.',
          'Nonconformities have corrective actions tracked to closure.',
        ],
      },
    ],
  },
  {
    id: 'checklist-soc-2',
    anchor: 'soc-2',
    title: 'SOC 2 readiness checklist',
    audience: 'SaaS teams preparing for a SOC 2 Type I or Type II audit',
    summary: 'Readiness steps across the Trust Services Criteria common criteria: governance, access, change, operations and vendors, plus the evidence a CPA firm will test.',
    basedOn: [{ name: 'AICPA Trust Services Criteria', href: 'https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022' }],
    sections: [
      {
        title: 'Before you start',
        items: [
          'Decide Type I or Type II with your customers, and the observation period.',
          'Choose which criteria are in scope (Security is mandatory).',
          'Define the system boundary: product, infrastructure, people and vendors.',
          'Shortlist licensed CPA firms; only they can issue the report.',
        ],
      },
      {
        title: 'Governance (CC1–CC3)',
        items: [
          'Policies are approved and acknowledged by staff.',
          'Background checks and security training are recorded.',
          'A risk assessment is performed and updated at least yearly.',
          'An org chart and security responsibilities are documented.',
        ],
      },
      {
        title: 'Access and change (CC6, CC8)',
        items: [
          'SSO and MFA cover production, cloud consoles and code hosting.',
          'Access is reviewed quarterly, and leavers are removed promptly with evidence.',
          'Code changes are peer-reviewed and tested before deployment.',
          'Production access is limited and logged.',
        ],
      },
      {
        title: 'Operations (CC7)',
        items: [
          'Logging and alerting cover production systems.',
          'Vulnerability scanning and an annual penetration test are performed.',
          'An incident response plan exists and has been exercised.',
          'Backups are taken and restores are tested.',
        ],
      },
      {
        title: 'Vendors and evidence (CC9)',
        items: [
          'A vendor inventory with risk ratings and reviewed SOC reports exists.',
          'Evidence is organised by control and collected throughout the period.',
          'A readiness walkthrough is done before fieldwork.',
        ],
      },
    ],
  },
  {
    id: 'checklist-dpdp',
    anchor: 'dpdp',
    title: 'DPDP Act readiness checklist',
    audience: 'Data fiduciaries in India: product, legal, privacy and security owners',
    summary: 'Practical readiness steps for the Digital Personal Data Protection Act 2023 and the DPDP Rules 2025: data mapping, notice, consent, children’s data, safeguards, breaches and rights.',
    basedOn: [
      { name: 'MeitY: DPDP Rules explanatory material', href: 'https://www.meity.gov.in/static/uploads/2026/01/a49c50414777afc2af0b8d59dafacd60.pdf' },
    ],
    sections: [
      {
        title: 'Know your data',
        items: [
          'Map personal data by system, purpose, source, retention and recipients.',
          'Identify processors and the contracts that govern them.',
          'Identify children’s data and data of persons with disabilities.',
          'Check whether you may be notified as a Significant Data Fiduciary.',
        ],
      },
      {
        title: 'Notice and consent',
        items: [
          'Notices are clear, itemised by purpose and can be accessed in English or any Eighth Schedule language.',
          'Consent is free, specific, informed, unambiguous and as easy to withdraw as to give.',
          'Records show what each person consented to and when.',
          'Legitimate uses other than consent are documented where relied on.',
        ],
      },
      {
        title: 'Children’s data',
        items: [
          'Verifiable consent of a parent or lawful guardian is obtained before processing a child’s data.',
          'No tracking, behavioural monitoring or targeted advertising directed at children (subject to notified exemptions).',
        ],
      },
      {
        title: 'Security safeguards and breaches',
        items: [
          'Reasonable security safeguards are in place: encryption, access control, logging, backups.',
          'Processors are bound to equivalent safeguards.',
          'A breach response plan covers notification to the Data Protection Board and affected persons.',
          'Logs are kept to support investigation.',
        ],
      },
      {
        title: 'Rights and retention',
        items: [
          'People can access, correct and erase their data and nominate someone.',
          'A grievance contact is published and responds within the period the Rules set.',
          'Data is erased when the purpose is served, per a retention schedule.',
        ],
      },
    ],
  },
  {
    id: 'checklist-llm',
    anchor: 'llm',
    title: 'LLM application security checklist',
    audience: 'Teams building chatbots, RAG systems and AI agents',
    summary: 'Controls for prompt injection, data leakage, excessive agency, RAG and output handling, mapped to the OWASP Top 10 for LLM Applications (2025).',
    basedOn: [{ name: 'OWASP Top 10 for LLM Applications (2025)', href: 'https://genai.owasp.org/llm-top-10/' }],
    sections: [
      {
        title: 'Prompt injection (LLM01)',
        items: [
          'Assume the model can be manipulated; security never depends on the prompt alone.',
          'Content from documents, web pages and emails is treated as untrusted data.',
          'Injection tests (direct and indirect) run in CI when prompts, models or tools change.',
        ],
      },
      {
        title: 'Data and prompts (LLM02, LLM07)',
        items: [
          'No secrets, keys or internal URLs in system prompts.',
          'Responses are filtered for sensitive data where needed.',
          'Training and fine-tuning data is reviewed for personal and confidential data.',
        ],
      },
      {
        title: 'Agency and tools (LLM06)',
        items: [
          'Tools run with the end user’s permissions, never a broad service account.',
          'Each tool has the minimum capability; no generic shell or HTTP tools without allowlists.',
          'High-impact actions (payments, deletes, outbound messages) need human confirmation.',
        ],
      },
      {
        title: 'RAG and vectors (LLM08)',
        items: [
          'Retrieval enforces document-level access control per user.',
          'Ingestion validates and labels sources; poisoned or untrusted sources are isolated.',
        ],
      },
      {
        title: 'Output and operations (LLM05, LLM10)',
        items: [
          'Model output is encoded before rendering (no raw HTML or markdown images from external hosts).',
          'Output passed to code, SQL or shells is validated like user input.',
          'Rate limits and cost caps prevent unbounded consumption.',
          'Prompts, tool calls and outputs are logged for investigation.',
        ],
      },
    ],
  },
]

export const checklistItemCount = (c: Checklist) => c.sections.reduce((n, s) => n + s.items.length, 0)
