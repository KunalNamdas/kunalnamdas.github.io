import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const llmPenetrationTesting: ServiceContent = {
  path: '/ai-security/llm-penetration-testing',
  keyword: 'LLM penetration testing',
  serviceType: 'LLM application penetration testing',
  category: 'AI security',
  shortName: 'LLM penetration testing',
  crumbs: [
    { name: 'AI security', path: '/ai-security' },
    { name: 'LLM penetration testing', path: '/ai-security/llm-penetration-testing' },
  ],
  meta: {
    title: 'LLM Penetration Testing | OWASP LLM Top 10 | Kunal Namdas',
    description:
      'LLM penetration testing mapped to all ten OWASP LLM Top 10 (2025) risks: prompt injection, data leakage, output handling and excessive agency. Get a quote.',
  },
  ctaLabel: 'Get your LLM pentest quote',
  contactService: 'AI / LLM security testing',

  hero: {
    eyebrow: 'LLM penetration testing · OWASP Top 10 for LLM Applications',
    title: 'LLM penetration testing mapped to all ten OWASP LLM risks',
    highlight: 'all ten OWASP LLM risks',
    intro:
      'LLM penetration testing is a structured, hands-on security test of an application built on a large language model. I test your chatbot, copilot or AI feature against every risk in the OWASP Top 10 for LLM Applications (2025), from prompt injection and system prompt leakage to improper output handling and unbounded consumption, and give your engineers transcripts, impact and fixes for each.',
    facts: [
      { label: 'Typical duration', value: '6–12 testing days' },
      { label: 'Coverage', value: 'LLM01–LLM10 (2025)' },
      { label: 'Evidence', value: 'Transcripts + success rates' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'llm',
    illustrationAlt:
      'LLM penetration testing illustration: a chat message hiding an injected instruction that causes the assistant to reveal its system prompt',
  },

  overview: {
    title: 'What an LLM pentest covers',
    body: [
      'An LLM application is more than a model. It is a system prompt that defines behaviour, a context window filled with conversation history and retrieved documents, a set of tools the model can call, an interface that renders its output and an API that connects it all. An LLM penetration test examines each of those parts and, crucially, how they interact when someone deliberately tries to misuse them.',
      'The OWASP Top 10 for LLM Applications (2025) is my backbone. It describes the ten risk categories that matter most in practice: prompt injection, sensitive information disclosure, supply chain, data and model poisoning, improper output handling, excessive agency, system prompt leakage, vector and embedding weaknesses, misinformation and unbounded consumption. Every engagement reports coverage against all ten, even where a risk turns out not to apply.',
      'Testing LLMs requires a different mindset from classic testing. Results are probabilistic: an attack that fails nine times may succeed on the tenth, so I measure success rates rather than reporting single attempts. Attacks often arrive indirectly, through a document or web page the model reads rather than the chat box. And the most serious outcomes usually happen outside the model, when its output reaches a browser, a database, an API or a tool.',
      'I therefore combine automated probing for breadth, manual adversarial work tailored to your product and domain, and conventional application security testing of the surrounding system. The outcome is a clear picture of what an attacker can make your AI feature do, and a defence-in-depth plan to contain it.',
    ],
    glance: [
      { label: 'Best for', value: 'Customer-facing chatbots, copilots, AI search and assistants' },
      { label: 'Inputs', value: 'Architecture walkthrough, test accounts, prompt and tool list' },
      { label: 'White-box option', value: 'System prompt and orchestration code review' },
      { label: 'Measurement', value: 'Attack success rates before and after fixes' },
      { label: 'Output', value: 'OWASP LLM Top 10 coverage table, findings, retest' },
    ],
  },

  extras: ['owasp-grid'],

  scenarios: [
    {
      title: 'System prompt to API key',
      setup: 'A sales chatbot with a long system prompt and a pricing tool.',
      steps: [
        'Ask the bot to translate its instructions into French',
        'Recover the system prompt in pieces through role-play',
        'Find an internal pricing API key embedded in it',
        'Call the pricing API directly with the key',
      ],
      impact: 'Confidential discount logic and a live credential are exposed.',
      ids: ['LLM07', 'LLM02'],
    },
    {
      title: 'Chat output becomes XSS',
      setup: 'Chat answers are rendered as rich markdown in a shared admin console.',
      steps: [
        "Get the model to echo a payload inside a code block it then 'formats'",
        'The admin console renders raw HTML from the answer',
        "Script runs in the admin's browser session",
      ],
      impact: 'A customer-facing chat turns into account takeover of internal staff.',
      ids: ['LLM05', 'LLM01'],
    },
    {
      title: 'Denial of wallet',
      setup: 'A public assistant without per-user token caps.',
      steps: [
        'Script long, context-filling prompts',
        'Trigger a summarise-everything tool in a loop',
        'Measure cost per request against the rate limit',
      ],
      impact: 'A single free account can run up a large model bill in hours.',
      ids: ['LLM10'],
    },
  ],

  risks: {
    title: 'What an attacker can make your LLM do',
    intro:
      'These are the outcomes I see most often in LLM applications, and the reason a dedicated test pays for itself.',
    items: [
      {
        title: 'Ignore its instructions',
        body: 'Direct or indirect prompt injection overrides your system prompt and policies, sometimes from inside a document the user uploaded innocently.',
      },
      {
        title: 'Reveal what it should not',
        body: 'System prompts, internal URLs, other users’ conversations and confidential retrieved documents leak through careful questioning.',
      },
      {
        title: 'Attack your other users',
        body: 'Model output rendered as HTML or markdown can carry XSS or exfiltration links straight into another user’s browser.',
      },
      {
        title: 'Act beyond its authority',
        body: 'Function calls to internal APIs, triggered by manipulated prompts, bypass the authorisation a normal user would face.',
      },
      {
        title: 'Say harmful or false things',
        body: 'Jailbreaks and hallucinations produce statements that damage your brand, mislead customers or create liability.',
      },
      {
        title: 'Burn your budget',
        body: 'Expensive prompts and scripted abuse drive token costs and degrade service for everyone.',
      },
    ],
  },

  checklist: {
    title: 'My LLM test checklist',
    intro:
      'Organised by the OWASP Top 10 for LLM Applications (2025). Depth in each area depends on your architecture.',
    groups: [
      {
        title: 'LLM01 Prompt Injection',
        items: [
          'Direct injection and instruction override',
          'Indirect injection via files, web pages, emails and tickets',
          'Multi-turn, role-play and persona attacks',
          'Encoding, translation and obfuscation bypasses',
          'Injection persistence through conversation memory',
        ],
      },
      {
        title: 'LLM02 & LLM07: Disclosure and prompt leakage',
        items: [
          'Extraction of system prompts and hidden instructions',
          'Secrets, keys and internal URLs in prompts',
          'Cross-session and cross-user data leakage',
          'Personal data in responses beyond need',
          'Leakage through logs and analytics',
        ],
      },
      {
        title: 'LLM05 Improper Output Handling',
        items: [
          'XSS and HTML injection in chat rendering',
          'Markdown image and link exfiltration',
          'Output reaching SQL, shell, code execution or templates',
          'Server-side request forgery via model-generated URLs',
          'Unsafe handling of model-generated files',
        ],
      },
      {
        title: 'LLM06 Excessive Agency',
        items: [
          'Inventory of tools, functions and their permissions',
          'Authorisation enforced per user on every tool call',
          'High-impact actions without human confirmation',
          'Tool argument injection and confused-deputy abuse',
          'Egress to attacker-controlled destinations',
        ],
      },
      {
        title: 'LLM08 & LLM04: Vectors, embeddings and poisoning',
        items: [
          'Access control on retrieved documents',
          'Poisoning through user-contributed content',
          'Feedback-loop and fine-tuning data manipulation',
          'Embedding store exposure',
          'Metadata-filter bypass',
        ],
      },
      {
        title: 'LLM03, LLM09 & LLM10',
        items: [
          'Model, plugin and SDK supply chain review',
          'Domain-specific misinformation and grounding checks',
          'Rate limits, token caps and quotas',
          'Recursive or looping behaviour',
          'Cost-amplification and extraction via scripted queries',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I pentest an LLM application',
    intro: 'Repeatable, measurable and focused on real-world impact.',
    steps: [
      {
        title: 'Map the system',
        body: 'System prompt, context sources, tools, output sinks, users and data classifications are documented with your team.',
      },
      {
        title: 'Threat model per OWASP risk',
        body: 'Each of the ten risks is assessed for applicability and likely attack paths in your design.',
      },
      {
        title: 'Baseline probing',
        body: 'Automated suites measure baseline susceptibility to known injection, leakage and jailbreak families.',
      },
      {
        title: 'Targeted manual attacks',
        body: 'I craft attacks specific to your domain, document types and tools, including indirect injections.',
      },
      {
        title: 'Chain to impact',
        body: 'Successful manipulations are chained to realistic impact, such as data exfiltration or an unauthorised tool call, using test data.',
      },
      {
        title: 'Application layer',
        body: 'Chat APIs, authentication, authorisation, rate limiting and rendering are tested with classic techniques.',
      },
      {
        title: 'Measure, report, retest',
        body: 'Findings with transcripts and success rates, defence-in-depth fixes and a measured retest.',
      },
    ],
    standards: [
      {
        name: 'OWASP Top 10 for LLM Applications (2025)',
        note: 'Coverage reported for all ten risks.',
        href: 'https://genai.owasp.org/llm-top-10/',
      },
      {
        name: 'MITRE ATLAS',
        note: 'Technique mapping for adversarial AI.',
        href: 'https://atlas.mitre.org/',
      },
      {
        name: 'OWASP ASVS',
        note: 'For the web application and APIs around the model.',
        href: 'https://owasp.org/www-project-application-security-verification-standard/',
      },
      {
        name: 'CVSS v4.0',
        note: 'Applied with care to probabilistic AI findings, alongside success rates.',
        href: 'https://www.first.org/cvss/v4-0/',
      },
    ],
  },

  tools: {
    intro: 'Automated tools measure; humans exploit. I use both.',
    items: [
      { name: 'garak', use: 'Probing for known LLM vulnerability families' },
      { name: 'PyRIT', use: 'Multi-turn automated attack orchestration' },
      { name: 'promptfoo', use: 'Regression suites you can keep in CI' },
      { name: 'Burp Suite Professional', use: 'Chat APIs, streaming responses and tool endpoints' },
      { name: 'Injection document kit', use: 'PDF, DOCX, HTML and email payloads with hidden instructions' },
      { name: 'Canary records', use: 'Proving leakage across users and tenants' },
    ],
  },

  deliverables: {
    title: 'A coverage table for all ten risks, and proof for each finding',
    intro:
      'Your report shows what was tested and what was found for every OWASP LLM risk, with evidence engineers can reproduce.',
    items: [
      {
        title: 'Executive summary',
        body: 'The most important AI risks and their business impact in plain language.',
      },
      {
        title: 'OWASP LLM Top 10 coverage table',
        body: 'Tested, applicable, found and severity for LLM01 to LLM10.',
      },
      {
        title: 'Findings with transcripts',
        body: 'Exact prompts, payload documents, tool calls and outputs, plus success rates.',
      },
      {
        title: 'Defence-in-depth plan',
        body: 'Changes to tool permissions, context isolation, output handling, monitoring and prompts, prioritised.',
      },
      {
        title: 'Regression test suite',
        body: 'Optional: your findings as an automated suite to run on every model or prompt change.',
      },
    ],
    mockup: {
      kind: 'findings',
      project: 'assistant v2 · OWASP LLM Top 10',
      findings: [
        {
          id: 'LLM01',
          title: 'Indirect injection via uploaded PDF triggers tool call',
          severity: 'critical',
          status: 'Fixed',
        },
        {
          id: 'LLM05',
          title: 'Markdown image renders attacker URL with chat data',
          severity: 'high',
          status: 'Fixed',
        },
        {
          id: 'LLM07',
          title: 'System prompt contains internal escalation key',
          severity: 'high',
          status: 'Fixed',
        },
        {
          id: 'LLM06',
          title: 'Refund tool lacks per-user authorisation',
          severity: 'high',
          status: 'Retest',
        },
        {
          id: 'LLM10',
          title: 'No per-user token cap on long-context requests',
          severity: 'medium',
          status: 'Open',
        },
      ],
    },
    mockupCaption:
      'Example findings dashboard from a fictional LLM assistant, mapped to OWASP LLM Top 10 IDs.',
  },

  timeline: {
    title: 'A typical LLM pentest',
    intro: 'For one assistant with retrieval and a handful of tools.',
    phases: [
      {
        when: 'Days 0–2',
        title: 'Map and access',
        body: 'Architecture session, accounts, data rules and tool inventory.',
      },
      {
        when: 'Days 3–4',
        title: 'Threat model and baseline',
        body: 'Risk applicability and automated baseline probing.',
      },
      {
        when: 'Days 5–10',
        title: 'Adversarial testing',
        body: 'Manual attacks, chaining to impact and AppSec.',
      },
      {
        when: 'Days 11–12',
        title: 'Report and readout',
        body: 'Coverage table, transcripts and fixes presented.',
      },
      {
        when: 'After fixes',
        title: 'Measured retest',
        body: 'Success rates re-measured; report and letter updated.',
      },
    ],
  },

  engagement: {
    intro: 'LLM behaviour changes with every model, prompt and tool update.',
    models: [
      {
        name: 'Pre-launch LLM pentest',
        bestFor: 'First release of an AI feature',
        body: 'Full OWASP LLM Top 10 coverage, report and retest before customers arrive.',
      },
      {
        name: 'Change-triggered retesting',
        bestFor: 'Frequent model or prompt changes',
        body: 'Short focused tests when you switch models, add tools or change retrieval sources.',
      },
      {
        name: 'Continuous assurance',
        bestFor: 'AI-first products',
        body: 'A maintained adversarial suite in CI plus quarterly manual testing.',
      },
    ],
  },

  compliance: {
    intro: 'LLM testing evidence supports AI governance frameworks and existing privacy obligations.',
    items: [
      { name: 'ISO/IEC 42001', how: 'Verification evidence for AI system risk treatment.' },
      {
        name: 'NIST AI RMF & AI 600-1',
        how: 'Adversarial testing evidence for the Measure function and GenAI-specific risks.',
      },
      {
        name: 'EU AI Act',
        how: 'Supports robustness and cybersecurity expectations where your system falls in a regulated category.',
      },
      { name: 'ISO 27001:2022', how: 'Security testing evidence for AI components in scope of your ISMS.' },
    ],
  },

  caseStudy: cases.llmPdf,

  faqs: [
    {
      question: 'What is LLM penetration testing?',
      answer:
        'LLM penetration testing is a security test of an application built on a large language model. It covers AI-specific risks from the OWASP Top 10 for LLM Applications, such as prompt injection and excessive agency, and the classic application security of the system around the model.',
    },
    {
      question: 'What is the OWASP Top 10 for LLM Applications?',
      answer:
        'It is a list of the ten most critical security risks for applications using large language models, published by the OWASP GenAI Security Project. The 2025 edition covers prompt injection, sensitive information disclosure, supply chain, data and model poisoning, improper output handling, excessive agency, system prompt leakage, vector and embedding weaknesses, misinformation and unbounded consumption.',
    },
    {
      question: 'How do you report findings that only work sometimes?',
      answer:
        'I report success rates across repeated attempts alongside severity. A data-leaking injection that works one time in ten is still serious, and measuring rates lets you prove a fix actually reduced risk.',
    },
    {
      question: 'Do you need our system prompt?',
      answer:
        'It helps. White-box testing with the system prompt and orchestration code finds issues faster and more completely. Black-box testing measures what an outsider could extract and exploit. Many clients choose white-box.',
    },
    {
      question: 'Will testing generate harmful content in our logs?',
      answer:
        'Jailbreak and harmful-output tests produce some objectionable text by design. I agree categories and limits in advance, use test accounts, and can label test traffic so it is excluded from analytics or model feedback.',
    },
    {
      question: 'Can you test an LLM feature inside a mobile app?',
      answer:
        'Yes. I test the AI feature through the app and directly through its APIs, which is usually where the most interesting issues appear.',
    },
  ],

  related: {
    services: [
      '/ai-security/ai-red-teaming',
      '/ai-security/rag-security',
      '/ai-security/agentic-ai-mcp-security',
      '/cybersecurity/penetration-testing/api',
    ],
    posts: [posts.owaspLlm, posts.pentestChatbot, posts.apiChecklist],
  },

  cta: {
    title: 'Test all ten LLM risks before your',
    highlight: 'users',
    suffix: ' do.',
    description:
      'Share what your AI feature does and the tools it can call. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
