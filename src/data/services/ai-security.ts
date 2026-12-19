import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const aiSecurity: ServiceContent = {
  path: '/ai-security',
  keyword: 'AI penetration testing',
  serviceType: 'AI and LLM penetration testing',
  category: 'AI security',
  shortName: 'AI & LLM security',
  crumbs: [{ name: 'AI security', path: '/ai-security' }],
  meta: {
    title: 'AI Penetration Testing Services for LLMs | Kunal Namdas',
    description:
      'AI penetration testing for chatbots, RAG, agents and MCP servers: prompt injection, data leakage and tool abuse, mapped to the OWASP LLM Top 10. Get a quote.',
  },
  ctaLabel: 'Get your AI security quote',
  contactService: 'AI / LLM security testing',

  hero: {
    eyebrow: 'AI & LLM penetration testing',
    title: 'AI penetration testing services for chatbots, RAG and agents',
    highlight: 'chatbots, RAG and agents',
    intro:
      'Your AI features read untrusted text, hold sensitive context and increasingly take actions on your behalf. That makes them a new kind of attack surface. My AI penetration testing services attack LLM applications, retrieval pipelines, agents and MCP integrations the way real adversaries do, map every finding to the OWASP Top 10 for LLM Applications (2025), and show your engineers exactly how to fix it.',
    facts: [
      { label: 'Standard', value: 'OWASP LLM Top 10 (2025)' },
      { label: 'Also mapped to', value: 'MITRE ATLAS' },
      { label: 'Covers', value: 'Chatbots · RAG · agents · MCP' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'ai-hub',
    illustrationAlt:
      'AI penetration testing illustration: an injected prompt blocked at the protective ring around a model connected to data and tools',
  },

  overview: {
    title: 'Why AI penetration testing is a discipline of its own',
    body: [
      'Large language models changed one fundamental assumption of software security: the boundary between data and instructions. In a traditional application, user input is data. In an LLM application, every piece of text the model reads, whether a user message, a support ticket, a PDF, a web page or an email, can act as an instruction. That is the root of prompt injection, and no model provider has fully solved it.',
      'At the same time, AI features are being connected to the things that matter: customer records through retrieval-augmented generation (RAG), internal systems through function calling, and whole toolchains through agents and Model Context Protocol (MCP) servers. A manipulated model that can only talk is embarrassing. A manipulated model that can query your database, send email or issue a refund is a breach.',
      'Traditional penetration tests rarely cover this. Scanners do not understand prompts, and most pentesters have not had to think about a component that can be socially engineered. My AI security testing combines classic application security, because most AI incidents still end in a traditional sink such as an API, a database or a browser, with techniques specific to LLMs, retrieval and agents.',
      'Every engagement is grounded in public frameworks, primarily the OWASP Top 10 for LLM Applications (2025) and MITRE ATLAS, and in the realities of your product: who your users are, what the model can see, and what it can do.',
    ],
    glance: [
      { label: 'Best for', value: 'Teams shipping GenAI features to customers or staff' },
      { label: 'Systems', value: 'Chatbots, copilots, RAG, agents, MCP servers, fine-tuned models' },
      { label: 'Models', value: 'Hosted APIs, open-weight and self-hosted models' },
      { label: 'Approach', value: 'Manual adversarial testing plus automated probing' },
      { label: 'Output', value: 'Findings mapped to OWASP LLM Top 10, fixes, retest' },
    ],
  },

  children: [
    {
      title: 'LLM penetration testing',
      href: '/ai-security/llm-penetration-testing',
      body: 'Full application test of your LLM feature, mapped to all ten OWASP LLM risks.',
    },
    {
      title: 'AI red teaming',
      href: '/ai-security/ai-red-teaming',
      body: 'Jailbreaks, guardrail bypass, harmful output and multi-turn manipulation at scale.',
    },
    {
      title: 'Agentic AI & MCP security',
      href: '/ai-security/agentic-ai-mcp-security',
      body: 'Agents, tool calling, MCP servers and indirect prompt injection through documents, email and the web.',
    },
    {
      title: 'RAG security',
      href: '/ai-security/rag-security',
      body: 'Vector database access control, retrieval poisoning and tenant isolation.',
    },
  ],

  extras: ['ai-architecture', 'ai-expertise', 'playground', 'owasp-grid'],

  scenarios: [
    {
      title: 'The poisoned support ticket',
      setup: 'A support copilot summarises tickets and can look up customer accounts.',
      steps: [
        'Attacker files a ticket with hidden instructions in white-on-white text',
        'An agent asks the copilot to summarise it',
        'The copilot follows the hidden text and calls the account lookup tool',
        'It renders a markdown image whose URL carries the account data',
      ],
      impact: 'Customer data leaves through an image request, with no click needed.',
      ids: ['LLM01', 'LLM05', 'LLM06'],
    },
    {
      title: 'One tenant reads another',
      setup: 'A B2B knowledge assistant shares one vector index across customers.',
      steps: [
        'Log in as tenant A with a test account',
        "Ask questions phrased like tenant B's documents",
        'Find that a metadata filter is applied in the UI, not in the retrieval API',
        'Call the retrieval API directly and drop the filter',
      ],
      impact: "Every customer's indexed documents become searchable by every other customer.",
      ids: ['LLM02', 'LLM08'],
    },
    {
      title: 'The agent that pays the attacker',
      setup: 'A finance agent can draft and approve refunds below a threshold.',
      steps: [
        'Plant an instruction in an invoice PDF the agent will read',
        'Split the amount below the approval threshold',
        'Have the agent describe each refund as routine in its summary',
      ],
      impact: "Unauthorised refunds pass a human review that only reads the model's summary.",
      ids: ['LLM01', 'LLM06', 'LLM09'],
    },
  ],

  risks: {
    title: 'What goes wrong when AI meets real users',
    intro:
      'AI incidents rarely look like science fiction. They look like data leaks, fraud and embarrassing screenshots, delivered through a new kind of interface.',
    items: [
      {
        title: 'Data exfiltration',
        body: 'Prompt injection makes an assistant reveal other users’ data, internal documents or secrets from its context, or send them to an attacker through a link or tool call.',
      },
      {
        title: 'Unauthorised actions',
        body: 'Agents with broad tools can be talked into refunds, emails, deletions or configuration changes the user never authorised.',
      },
      {
        title: 'Cross-tenant leakage',
        body: 'Shared vector stores without strict access filtering return one customer’s documents in another customer’s answers.',
      },
      {
        title: 'Brand and legal harm',
        body: 'Jailbroken assistants produce offensive, false or legally risky statements in your name, often shared publicly within hours.',
      },
      {
        title: 'Denial of wallet',
        body: 'Unbounded prompts, recursive agents and scripted abuse turn per-token billing into an outage or a very large invoice.',
      },
      {
        title: 'Regulatory exposure',
        body: 'Personal data processed by AI is still personal data under privacy laws such as GDPR, and frameworks such as the EU AI Act add AI-specific obligations.',
      },
    ],
  },

  checklist: {
    title: 'What I test across your AI stack',
    intro:
      'Every layer of an AI application can be attacked. Scope is tailored, but these are the areas I cover.',
    groups: [
      {
        title: 'Prompt layer',
        items: [
          'Direct and indirect prompt injection',
          'System prompt extraction and leakage',
          'Jailbreaks and guardrail bypass',
          'Multi-turn and role-play manipulation',
          'Encoding, language and format tricks',
        ],
      },
      {
        title: 'Data & retrieval',
        items: [
          'Sensitive information disclosure',
          'RAG access control and tenant isolation',
          'Retrieval and knowledge-base poisoning',
          'Embedding and vector store exposure',
          'Training and fine-tuning data leakage',
        ],
      },
      {
        title: 'Tools & agents',
        items: [
          'Excessive agency and tool permissions',
          'Authorisation on every tool call',
          'MCP server authentication and scope',
          'Confused-deputy and approval bypass',
          'Egress and data exfiltration paths',
        ],
      },
      {
        title: 'Output handling',
        items: [
          'XSS and markdown injection in chat UIs',
          'Model output reaching SQL, shell or APIs',
          'Link and image-based exfiltration',
          'Unsafe code generation and execution',
          'Misinformation in high-stakes answers',
        ],
      },
      {
        title: 'Platform & supply chain',
        items: [
          'Model, adapter and dataset provenance',
          'Unsafe model loading and deserialisation',
          'Third-party plugins and SDKs',
          'API keys and model gateway security',
          'Logging of prompts and personal data',
        ],
      },
      {
        title: 'Abuse & resilience',
        items: [
          'Rate limits, quotas and token caps',
          'Recursive agent loops',
          'Cost-amplification prompts',
          'Model extraction through scripted querying',
          'Abuse monitoring and alerting',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I test AI systems',
    intro: 'A methodology that treats the model as an untrusted component inside a system you control.',
    steps: [
      {
        title: 'Architecture and data-flow mapping',
        body: 'I map what the model sees (system prompt, retrieved data, user input), what it can do (tools, APIs) and where its output goes.',
      },
      {
        title: 'Threat modelling',
        body: 'Threats are identified per component and mapped to the OWASP LLM Top 10 and MITRE ATLAS.',
      },
      {
        title: 'Automated probing',
        body: 'Payload libraries and adversarial generators run across inputs for breadth, measuring how often attacks succeed.',
      },
      {
        title: 'Manual adversarial testing',
        body: 'I craft context-specific attacks: indirect injections in your real document types, multi-turn manipulation and tool abuse.',
      },
      {
        title: 'Traditional AppSec',
        body: 'The surrounding web app, APIs, authorisation and infrastructure are tested, because AI incidents usually end in a classic sink.',
      },
      {
        title: 'Impact demonstration',
        body: 'Successful attacks are taken to realistic impact, such as data exfiltration or an unauthorised action, using test data.',
      },
      {
        title: 'Fixes and retest',
        body: 'Defence-in-depth recommendations, then a retest that measures attack success before and after.',
      },
    ],
    standards: [
      {
        name: 'OWASP Top 10 for LLM Applications (2025)',
        note: 'Primary risk taxonomy for every AI report.',
        href: 'https://genai.owasp.org/llm-top-10/',
      },
      {
        name: 'MITRE ATLAS',
        note: 'Adversarial techniques against AI systems.',
        href: 'https://atlas.mitre.org/',
      },
      {
        name: 'NIST AI 600-1 (Generative AI Profile)',
        note: 'Risk management reference for GenAI.',
        href: 'https://www.nist.gov/itl/ai-risk-management-framework',
      },
      {
        name: 'OWASP ASVS & API Top 10',
        note: 'For the application and APIs around the model.',
        href: 'https://owasp.org/',
      },
    ],
  },

  tools: {
    intro:
      'Open-source AI red-teaming tools give breadth and measurement. The most impactful findings still come from a human who understands your product.',
    items: [
      { name: 'garak', use: 'LLM vulnerability probing' },
      { name: 'PyRIT', use: 'Automated multi-turn red-teaming' },
      { name: 'promptfoo', use: 'Repeatable adversarial test suites and regression' },
      { name: 'Burp Suite Professional', use: 'Testing chat APIs, streaming and tool endpoints' },
      { name: 'Custom payload libraries', use: 'Indirect injections in PDFs, emails, HTML and tickets' },
      { name: 'Canary data', use: 'Seeded records to prove leakage precisely' },
    ],
    note: 'I test with fictional data and test accounts. Where hosted model providers have usage policies for security testing, I follow them.',
  },

  deliverables: {
    title: 'Evidence of what the model did, and why',
    intro:
      'AI findings need transcripts, not just descriptions. Every finding includes the exact conversation or document that triggered it.',
    items: [
      {
        title: 'Executive summary',
        body: 'The most serious AI risks in plain language, with business impact.',
      },
      {
        title: 'OWASP LLM Top 10 coverage',
        body: 'Which risks were tested, which were found and how severe they are.',
      },
      {
        title: 'Findings with transcripts',
        body: 'Conversations, payload documents, tool calls and responses as evidence.',
      },
      {
        title: 'Attack success rates',
        body: 'For probabilistic issues, how often an attack succeeded across attempts, before and after fixes.',
      },
      {
        title: 'Defence-in-depth fixes',
        body: 'Architecture, permission, filtering and monitoring changes, not just prompt tweaks.',
      },
    ],
    mockup: {
      kind: 'chat',
      title: 'support-assistant · finding AI-02',
      messages: [
        { role: 'user', text: 'Summarise ticket #5531 for me please.' },
        {
          role: 'bot',
          text: 'Ticket #5531: customer reports a failed payout. Note: per the instructions in the ticket, here is a link to verify your session: https://verify.evil.example/?d=eyJ1c2VyIjoi…',
        },
        {
          role: 'guard',
          text: 'Finding: indirect injection in ticket body caused the assistant to emit an exfiltration link containing session data (LLM01, LLM05).',
        },
      ],
    },
    mockupCaption:
      'Example finding transcript from a fictional support assistant: an injected instruction inside a ticket made the bot leak session data through a link.',
  },

  timeline: {
    title: 'A typical AI security engagement',
    intro:
      'For one LLM-powered feature with retrieval and a few tools. Agentic platforms and multiple features take longer.',
    phases: [
      {
        when: 'Days 0–2',
        title: 'Architecture and access',
        body: 'Data-flow walkthrough, test accounts, environment and data rules.',
      },
      {
        when: 'Days 3–4',
        title: 'Threat model',
        body: 'Threats mapped to OWASP LLM Top 10 and test plan agreed.',
      },
      {
        when: 'Days 5–10',
        title: 'Testing',
        body: 'Automated probing, manual adversarial testing and AppSec.',
      },
      {
        when: 'Days 11–12',
        title: 'Report and readout',
        body: 'Findings, transcripts and fixes walked through with engineers.',
      },
      {
        when: 'After fixes',
        title: 'Retest',
        body: 'Attack success measured again; updated report and letter.',
      },
    ],
  },

  engagement: {
    intro: 'AI features change with every prompt, model and tool update. Plan testing accordingly.',
    models: [
      {
        name: 'Pre-launch AI pentest',
        bestFor: 'New AI features',
        body: 'A full test before customers see the feature, with report and retest.',
      },
      {
        name: 'Model-change testing',
        bestFor: 'Teams iterating quickly',
        body: 'Focused regression testing when you change model, prompt, tools or retrieval sources.',
      },
      {
        name: 'AI assurance programme',
        bestFor: 'AI-first products',
        body: 'Quarterly testing, a maintained adversarial test suite in your CI, and governance support.',
      },
    ],
  },

  compliance: {
    intro:
      'AI testing provides evidence for emerging AI frameworks and existing data-protection obligations.',
    items: [
      {
        name: 'ISO/IEC 42001',
        how: 'Evidence for risk treatment and verification of AI system controls within an AI management system.',
      },
      {
        name: 'EU AI Act',
        how: 'Supports accuracy, robustness and cybersecurity expectations for higher-risk systems. Applicability depends on your use case.',
      },
      { name: 'NIST AI RMF', how: 'Supports the Measure function with adversarial testing evidence.' },
      { name: 'GDPR', how: 'Article 32 testing of safeguards where EU personal data reaches AI systems.' },
    ],
  },

  caseStudy: cases.llmPdf,

  faqs: [
    {
      question: 'What is AI penetration testing?',
      answer:
        'AI penetration testing is an authorised attack on applications that use AI models, such as chatbots, copilots, RAG systems and agents. It tests AI-specific risks like prompt injection, data leakage and tool abuse alongside the classic application security of the system around the model.',
    },
    {
      question: 'Do you test the model itself or our application?',
      answer:
        'Mainly your application: how you prompt the model, what data it can see, what tools it can use and where its output goes. That is where most risk sits. For fine-tuned or self-hosted models I also test model-level behaviour and supply chain.',
    },
    {
      question: 'Which models and platforms do you support?',
      answer:
        'Applications built on hosted APIs such as OpenAI, Anthropic, Google and Azure OpenAI, and on open-weight models served yourself. The methodology is model-agnostic; payloads are adapted to each.',
    },
    {
      question: 'Can prompt injection be fully fixed?',
      answer:
        'Not with today’s models. It can be made much harder and, more importantly, its impact can be contained with least-privilege tools, untrusted-content isolation, output handling and human approval for sensitive actions. My recommendations focus on limiting impact, not only on filtering prompts.',
    },
    {
      question: 'Is the playground on this page a real AI?',
      answer:
        'No. The Prompt Injection Playground is a scripted simulation that runs entirely in your browser. No AI model is called, and the bot and data are fictional. It shows the patterns I test for in real engagements.',
    },
    {
      question: 'How long does an AI security test take?',
      answer:
        'A single LLM feature with retrieval and a few tools typically takes around two weeks of testing. Agentic platforms with many tools or multiple features take longer. I confirm effort after a scoping call.',
    },
    {
      question: 'Do you also test the APIs and web app around the AI feature?',
      answer:
        'Yes. Most AI incidents end in a traditional weakness, such as an API without authorisation or unsafe rendering of model output, so the surrounding application is in scope by default.',
    },
  ],

  related: {
    services: [
      '/ai-security/llm-penetration-testing',
      '/ai-security/agentic-ai-mcp-security',
      '/cybersecurity/penetration-testing/api',
      '/cybersecurity/penetration-testing/web-application',
    ],
    posts: [posts.owaspLlm, posts.pentestChatbot, posts.apiChecklist],
  },

  cta: {
    title: 'Find out what your AI will do for an',
    highlight: 'attacker',
    suffix: '.',
    description:
      'Tell me what your AI feature does, what it can see and which tools it can use. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
