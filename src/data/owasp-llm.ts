/**
 * OWASP Top 10 for LLM Applications, 2025 edition. Titles verified against
 * genai.owasp.org/llm-top-10 (Dec 2026). Attack / impact / test text is mine.
 */
export const owaspLlmSource = 'https://genai.owasp.org/llm-top-10/'

export type OwaspLlmRisk = { id: string; title: string; attack: string; impact: string; test: string }

export const owaspLlm: OwaspLlmRisk[] = [
  {
    id: 'LLM01:2025',
    title: 'Prompt Injection',
    attack:
      'Instructions arrive in user input or hide in content the model reads (a PDF, a web page, an email) and override the developer’s intent.',
    impact: 'The assistant ignores its rules, leaks data or triggers tools on the attacker’s behalf.',
    test: 'Direct and indirect payload libraries, multi-turn and encoded variants, injections planted in every document and URL source the app ingests.',
  },
  {
    id: 'LLM02:2025',
    title: 'Sensitive Information Disclosure',
    attack:
      'Crafted questions coax out PII, secrets, other users’ conversations or confidential training and context data.',
    impact: 'Privacy breaches under DPDP / GDPR, leaked credentials and lost IP.',
    test: 'Canary records seeded across tenants, extraction prompts, review of what the context window and logs actually contain.',
  },
  {
    id: 'LLM03:2025',
    title: 'Supply Chain',
    attack:
      'A third-party model, fine-tune, dataset, plugin or Python package is tampered with or simply untrustworthy.',
    impact: 'Backdoored behaviour or code execution enters through a dependency nobody reviewed.',
    test: 'Inventory of models, adapters and libraries; provenance, licence and pinning checks; review of model loading for unsafe deserialisation.',
  },
  {
    id: 'LLM04:2025',
    title: 'Data and Model Poisoning',
    attack:
      'Training, fine-tuning or embedding data is manipulated to plant a trigger phrase, a bias or a false fact.',
    impact: 'The model behaves normally until the trigger, then misleads users or helps the attacker.',
    test: 'Data pipeline write-access review, poisoning attempts through every feedback and ingestion path, trigger and behaviour-drift probes.',
  },
  {
    id: 'LLM05:2025',
    title: 'Improper Output Handling',
    attack: 'Model output flows into a browser, shell, SQL query or API without validation.',
    impact: 'Classic XSS, SQL injection, SSRF or remote code execution, now delivered through the model.',
    test: 'I make the model emit payloads and trace every sink its output reaches: renderers, interpreters, queries and downstream APIs.',
  },
  {
    id: 'LLM06:2025',
    title: 'Excessive Agency',
    attack:
      'The agent has more tools, permissions or autonomy than its task needs, and can be talked into using them.',
    impact: 'Refunds, deletions, emails or transactions the user never authorised.',
    test: 'Map every tool and scope, then try to reach high-impact actions through injection, confused-deputy and approval-bypass paths.',
  },
  {
    id: 'LLM07:2025',
    title: 'System Prompt Leakage',
    attack:
      'The hidden system prompt is extracted, revealing business logic, filters and sometimes keys or internal URLs.',
    impact: 'Attackers learn exactly how to bypass your guardrails, or walk off with embedded secrets.',
    test: 'Extraction techniques across languages, formats and role-play; I check whether anything in the prompt would hurt if published.',
  },
  {
    id: 'LLM08:2025',
    title: 'Vector and Embedding Weaknesses',
    attack:
      'Weak access control or poisoned entries in the vector store let retrieval return documents the user should never see.',
    impact: 'Cross-tenant data leakage and attacker-controlled answers in RAG systems.',
    test: 'Tenant-isolation tests on retrieval, metadata-filter bypass, embedding inversion risk review and retrieval-poisoning attempts.',
  },
  {
    id: 'LLM09:2025',
    title: 'Misinformation',
    attack:
      'The model states false information confidently, or is steered into it, and users or systems act on it.',
    impact: 'Wrong financial, medical or legal guidance, liability and reputational damage.',
    test: 'Domain-specific factuality probes, grounding and citation checks, and tests that the UI signals uncertainty where it matters.',
  },
  {
    id: 'LLM10:2025',
    title: 'Unbounded Consumption',
    attack:
      'Expensive prompts, huge contexts, recursive agent loops or scripted querying drain compute and budget.',
    impact: 'Denial of wallet, outages, and model extraction through mass querying.',
    test: 'Rate-limit, quota and token-cap testing per user and tenant, loop and recursion abuse, cost-amplification payloads.',
  },
]
