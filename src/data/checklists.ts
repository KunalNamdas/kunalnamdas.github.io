/**
 * Security checklists. The web page shows each checklist's summary and first
 * section; the full checklist is the gated PDF (scripts/build-pdfs.mjs).
 * Written for practitioners; references point to the public standards each
 * item comes from. Keep free of React and runtime imports (shared with PDFs).
 */

export type Checklist = {
  id: string
  anchor: string
  title: string
  audience: string
  summary: string
  basedOn: { name: string; href: string }[]
  sections: { title: string; items: string[] }[]
}

export const checklists: Checklist[] = [
  {
    id: 'checklist-llm',
    anchor: 'llm',
    title: 'LLM application security checklist',
    audience: 'Teams building chatbots, RAG systems and AI agents',
    summary:
      'Controls for prompt injection, data leakage, excessive agency, RAG and output handling, mapped to the OWASP Top 10 for LLM Applications (2025).',
    basedOn: [
      { name: 'OWASP Top 10 for LLM Applications (2025)', href: 'https://genai.owasp.org/llm-top-10/' },
    ],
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
  {
    id: 'checklist-web-app',
    anchor: 'web-application',
    title: 'Web application security checklist',
    audience: 'Developers, QA and engineering leads shipping web apps',
    summary:
      'Pre-release checks for authentication, sessions, access control, input handling, business logic and security headers, mapped to the OWASP Web Security Testing Guide.',
    basedOn: [
      {
        name: 'OWASP Web Security Testing Guide',
        href: 'https://owasp.org/www-project-web-security-testing-guide/',
      },
      {
        name: 'OWASP ASVS',
        href: 'https://owasp.org/www-project-application-security-verification-standard/',
      },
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
    summary:
      'Checks for object and property authorisation, authentication, rate limits, business flows and inventory, mapped to the OWASP API Security Top 10 (2023).',
    basedOn: [
      {
        name: 'OWASP API Security Top 10 (2023)',
        href: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/',
      },
    ],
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
    summary:
      'Identity, logging, network, storage and CI/CD checks that close the misconfigurations behind most cloud incidents, informed by the CIS Benchmarks.',
    basedOn: [
      { name: 'CIS Benchmarks', href: 'https://www.cisecurity.org/cis-benchmarks' },
      {
        name: 'AWS Security Reference Architecture',
        href: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/welcome.html',
      },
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
]

export const checklistItemCount = (c: Checklist) => c.sections.reduce((n, s) => n + s.items.length, 0)
