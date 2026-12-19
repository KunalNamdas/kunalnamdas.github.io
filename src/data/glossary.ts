/**
 * Security glossary for /glossary. Definitions are written in plain English
 * for buyers and engineers; `href` links the term to the page that covers it
 * in depth. Each term gets its own anchor (#slug).
 */
export type Term = {
  term: string
  slug: string
  abbr?: string
  aka?: string
  definition: string
  href?: string
}

const t = (term: string, definition: string, extra: Partial<Term> = {}): Term => ({
  term,
  slug: (extra.abbr ?? term)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, ''),
  definition,
  ...extra,
})

export const glossary: Term[] = [
  t(
    'Active Directory Certificate Services',
    'The Windows role that issues certificates inside an Active Directory domain. Misconfigured certificate templates can let an ordinary user obtain a certificate that logs in as an administrator.',
    { abbr: 'AD CS', href: '/blog/active-directory-attack-paths' },
  ),
  t(
    'Agentic AI',
    'AI systems that plan and take actions through tools, APIs or other agents, rather than only answering questions. Their security risk comes from what they are allowed to do, so testing focuses on permissions, tool misuse and prompt injection.',
    { href: '/ai-security/agentic-ai-mcp-security' },
  ),
  t(
    'AS-REP roasting',
    'An Active Directory attack against accounts with Kerberos pre-authentication disabled: the attacker requests authentication data for the account and cracks its password offline.',
    { href: '/blog/active-directory-attack-paths' },
  ),
  t(
    'Attack surface',
    'Everything an attacker could try to reach: public IPs, domains, web apps, APIs, cloud accounts, employees and suppliers. Reducing and monitoring it is the first step in any security programme.',
  ),
  t(
    'Broken Object Level Authorization',
    'An API flaw where the server checks that a user is logged in but not that they own the object they request, so changing an ID returns someone else’s data. It is number one in the OWASP API Security Top 10.',
    { abbr: 'BOLA', href: '/case-studies/fintech-lending-api-bola' },
  ),
  t(
    'Black-box testing',
    'Testing with no inside knowledge, as an outside attacker would. It is realistic but slower to reach deep issues than grey-box testing, where testers get accounts and documentation.',
  ),
  t(
    'Business logic vulnerability',
    'A flaw in how an application’s rules work rather than in its code syntax, such as paying a negative amount or skipping a checkout step. Scanners rarely find these; manual testing does.',
    { href: '/case-studies/ecommerce-checkout-price-manipulation' },
  ),
  t(
    'CERT-In',
    'The Indian Computer Emergency Response Team under MeitY, the national agency for cyber incident response. Its 2022 Directions require organisations in India to report specified incidents within six hours and keep logs for 180 days.',
  ),
  t(
    'Cross-Origin Resource Sharing',
    'A browser mechanism that lets a server say which other websites may read its responses. Misconfigured CORS, such as reflecting any origin with credentials, can let a malicious site read a logged-in user’s data.',
    { abbr: 'CORS' },
  ),
  t(
    'Cross-Site Request Forgery',
    'An attack that tricks a logged-in user’s browser into sending an unwanted request, such as changing an email address. SameSite cookies and anti-CSRF tokens prevent it.',
    { abbr: 'CSRF' },
  ),
  t(
    'Cross-Site Scripting',
    'Injecting script into a web page so it runs in other users’ browsers, where it can steal sessions or act as the user. It is prevented by output encoding and a Content-Security-Policy.',
    { abbr: 'XSS', href: '/cybersecurity/penetration-testing/web-application' },
  ),
  t(
    'Common Vulnerability Scoring System',
    'An open standard from FIRST for rating the technical severity of vulnerabilities from 0 to 10. Version 4.0, released in 2023, adds clearer metrics for attack requirements and impact on downstream systems. Good reports pair CVSS with business impact.',
    { abbr: 'CVSS', href: '/resources/sample-security-report' },
  ),
  t(
    'Common Vulnerabilities and Exposures',
    'A public catalogue that gives each known vulnerability a unique ID such as CVE-2024-3400, so tools and teams can refer to the same issue.',
    { abbr: 'CVE' },
  ),
  t(
    'Common Weakness Enumeration',
    'A list of software weakness types maintained by MITRE, such as CWE-79 for cross-site scripting. Findings often reference a CWE to describe the underlying class of bug.',
    { abbr: 'CWE' },
  ),
  t(
    'Data Protection Board of India',
    'The body set up under the DPDP Act to inquire into personal data breaches and non-compliance and to impose penalties.',
    { aka: 'DPBI' },
  ),
  t(
    'DCSync',
    'An attack that uses directory replication rights to ask a domain controller for password hashes of any account, including krbtgt. It usually marks full domain compromise.',
    { href: '/blog/active-directory-attack-paths' },
  ),
  t(
    'Digital Personal Data Protection Act',
    'India’s data protection law, passed in 2023, with Rules notified in 2025. It covers notice and consent, children’s data, security safeguards, breach notification and the rights of individuals.',
    { abbr: 'DPDP Act' },
  ),
  t(
    'Domain admin',
    'The highest privilege level in a Windows Active Directory domain. An attacker with domain admin can control every joined computer, which is why internal tests aim to show the path to it.',
    { href: '/case-studies/manufacturing-network-domain-admin' },
  ),
  t(
    'Excessive agency',
    'An LLM application risk (OWASP LLM06) where a model has more tools, permissions or autonomy than its task needs, so a successful prompt injection can cause real damage.',
    { href: '/blog/mcp-security-risks' },
  ),
  t(
    'Exploit',
    'Code or a technique that takes advantage of a vulnerability. Ethical testers use exploits carefully to prove impact without causing damage.',
  ),
  t(
    'False positive',
    'A reported vulnerability that is not real. Automated scanners produce many; manual verification removes them before they waste developers’ time.',
  ),
  t(
    'Gap assessment',
    'A review that compares current practices with a standard such as ISO 27001 or SOC 2 and lists what is missing, with a plan to close each gap.',
  ),
  t(
    'Grey-box testing',
    'Testing with partial knowledge, such as user accounts and API documentation. It is the most efficient way to find authorisation and business-logic flaws within a fixed budget.',
  ),
  t(
    'Identity and Access Management',
    'The policies and tools that control who can access what, from employee SSO to cloud IAM roles. Over-permissive IAM is a leading cause of cloud breaches.',
    { abbr: 'IAM', href: '/case-studies/aws-ci-token-to-admin' },
  ),
  t(
    'Insecure Direct Object Reference',
    'Exposing an internal identifier, such as an order number, without checking that the user may access it. Often used interchangeably with BOLA for APIs.',
    { abbr: 'IDOR', href: '/blog/bola-vs-idor' },
  ),
  t(
    'Indirect prompt injection',
    'Hiding instructions for an AI model inside content it reads, such as a document, web page or email, so the model follows the attacker instead of the user.',
    { href: '/case-studies/llm-chatbot-indirect-prompt-injection' },
  ),
  t(
    'Infostealer',
    'Malware that harvests saved passwords, cookies and session tokens from an infected device. Stolen credentials from infostealers are a common starting point for cloud and SaaS breaches.',
    { href: '/resources/field-notes/snowflake-customer-breaches-infostealer-credentials' },
  ),
  t(
    'ISO/IEC 27001',
    'The international standard for an information security management system (ISMS). Organisations are certified against it by accredited certification bodies after an audit.',
    { abbr: 'ISO 27001' },
  ),
  t(
    'ISO/IEC 42001',
    'The international standard for an AI management system, published in 2023, covering governance, risk and controls for developing or using AI.',
    { abbr: 'ISO 42001', href: '/ai-security' },
  ),
  t(
    'Jailbreak',
    'A prompt crafted to make an AI model ignore its safety rules or instructions. Jailbreak resistance is one part of LLM security testing.',
    { href: '/ai-security/ai-red-teaming' },
  ),
  t(
    'Kerberoasting',
    'An Active Directory attack that requests service tickets for accounts with service principal names and cracks their passwords offline. Long random service account passwords defeat it.',
    { href: '/blog/active-directory-attack-paths' },
  ),
  t(
    'Large Language Model',
    'An AI model trained on large amounts of text to generate and understand language. Applications built on LLMs bring new risks such as prompt injection and data leakage.',
    { abbr: 'LLM', href: '/ai-security/llm-penetration-testing' },
  ),
  t(
    'Lateral movement',
    'Moving from one compromised system to others inside a network, for example using stolen credentials. Network segmentation limits how far an attacker can move.',
  ),
  t(
    'Mass assignment',
    'An API flaw where the server binds every field in a request to a data object, letting a user set fields they should not, such as role or balance.',
    { href: '/resources/sample-security-report' },
  ),
  t(
    'MITRE ATLAS',
    'A public knowledge base of adversary tactics and techniques against AI and machine learning systems, modelled on MITRE ATT&CK. Used to map AI red team findings.',
    { href: '/ai-security/ai-red-teaming' },
  ),
  t(
    'MITRE ATT&CK',
    'A public knowledge base of real-world adversary tactics and techniques, each with an ID such as T1558.003. Red teams use it to plan emulation and defenders use it to measure detection coverage.',
    { slug: 'mitre-attack', href: '/methodology#red-team' },
  ),
  t(
    'Model Context Protocol',
    'An open protocol for connecting AI applications to tools and data sources. Each MCP server extends what an agent can do, so each needs authentication, least privilege and review.',
    { abbr: 'MCP', href: '/ai-security/agentic-ai-mcp-security' },
  ),
  t(
    'Multi-factor authentication',
    'Requiring two or more kinds of proof to log in, such as a password plus an authenticator app or security key. It blocks most attacks that rely on stolen passwords.',
    { abbr: 'MFA' },
  ),
  t(
    'NTLM relay',
    'Forwarding a captured Windows NTLM authentication to another server so the attacker is logged in as the victim. Enforcing SMB and LDAP signing blocks most relay paths.',
    { href: '/blog/active-directory-attack-paths' },
  ),
  t(
    'OWASP',
    'The Open Worldwide Application Security Project, a non-profit that publishes free standards such as the OWASP Top 10, the API Security Top 10, the LLM Top 10 and the Web Security Testing Guide.',
  ),
  t(
    'Penetration testing',
    'An authorised, simulated attack on a system to find vulnerabilities and prove their impact. Unlike a scan, it involves manual exploitation and chaining of issues.',
    { aka: 'Pentest', href: '/cybersecurity/penetration-testing' },
  ),
  t(
    'Privilege escalation',
    'Gaining more permissions than intended, for example from a normal user to an administrator, or from a limited cloud role to full account access.',
  ),
  t(
    'Prompt injection',
    'Manipulating an AI model with crafted input so it ignores its instructions, leaks data or misuses its tools. It is number one in the OWASP Top 10 for LLM Applications.',
    { href: '/ai-security/llm-penetration-testing' },
  ),
  t(
    'Race condition',
    'A bug where the result depends on the timing of parallel requests, such as two refunds both passing a balance check. Locks and idempotency keys prevent it.',
  ),
  t(
    'Red teaming',
    'A goal-based exercise that emulates a real adversary across people, process and technology to test detection and response, not just find vulnerabilities.',
    { href: '/cybersecurity/red-teaming' },
  ),
  t(
    'Retrieval-Augmented Generation',
    'An AI pattern where the model retrieves relevant documents from a knowledge base before answering. Security depends on per-user access control in retrieval and on treating retrieved content as untrusted.',
    { abbr: 'RAG', href: '/ai-security/rag-security' },
  ),
  t(
    'Retest',
    'A follow-up test that verifies whether reported findings have been fixed, usually resulting in a retest letter used as evidence for customers and auditors.',
  ),
  t(
    'Rules of engagement',
    'The agreed boundaries of a security test: what is in scope, testing windows, permitted techniques, contacts and how critical findings are reported.',
    { abbr: 'RoE' },
  ),
  t(
    'SBOM',
    'Software Bill of Materials: a list of the components and versions inside a piece of software, used to track vulnerable dependencies and supply-chain risk.',
  ),
  t(
    'Secure code review',
    'Reviewing source code to find security flaws, often combining automated analysis with manual review of authentication, authorisation and data handling.',
    { href: '/cybersecurity/secure-code-review' },
  ),
  t(
    'Server-Side Request Forgery',
    'Tricking a server into making requests on the attacker’s behalf, often to internal services or cloud metadata endpoints that expose credentials.',
    { abbr: 'SSRF' },
  ),
  t(
    'SOC 2',
    'An attestation report on a service organisation’s controls against the AICPA Trust Services Criteria. Type I covers design at a point in time; Type II covers operating effectiveness over a period. Only licensed CPA firms issue SOC 2 reports.',
  ),
  t(
    'SQL injection',
    'Inserting database commands into input that is built into a query, letting an attacker read or change data. Parameterised queries prevent it.',
    { aka: 'SQLi' },
  ),
  t(
    'Supply-chain attack',
    'Compromising a supplier, library or build system to reach its customers. Examples include tampered software updates and malicious packages.',
    { href: '/resources/field-notes/bybit-hack-safe-wallet-supply-chain' },
  ),
  t(
    'Threat modelling',
    'A structured way to identify what could go wrong in a system, who might attack it and which controls matter most, ideally done during design.',
  ),
  t(
    'Tool poisoning',
    'Hiding instructions for an AI agent inside a tool’s name, description or schema, for example in a malicious MCP server, so the agent misuses its tools without the user seeing why.',
    { href: '/blog/mcp-security-risks' },
  ),
  t(
    'Vulnerability Assessment and Penetration Testing',
    'The combination of broad automated vulnerability scanning with manual penetration testing to confirm and exploit findings. In India, VAPT is the common term for security testing requested by regulators and customers.',
    { abbr: 'VAPT', href: '/cybersecurity/vapt' },
  ),
  t(
    'Vulnerability assessment',
    'A systematic scan and review of systems for known vulnerabilities and misconfigurations, without in-depth exploitation.',
    { href: '/cybersecurity/vulnerability-assessment' },
  ),
  t(
    'Zero trust',
    'A security model that never assumes trust based on network location: every user, device and request is verified and given only the access it needs.',
  ),
].sort((a, b) => (a.abbr ?? a.term).localeCompare(b.abbr ?? b.term, 'en', { sensitivity: 'base' }))
