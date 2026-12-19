import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const ragSecurity: ServiceContent = {
  path: '/ai-security/rag-security',
  keyword: 'RAG security testing',
  serviceType: 'RAG security testing',
  category: 'AI security',
  shortName: 'RAG security',
  crumbs: [
    { name: 'AI security', path: '/ai-security' },
    { name: 'RAG security', path: '/ai-security/rag-security' },
  ],
  meta: {
    title: 'RAG Security Testing: Vector DB & Retrieval | Kunal Namdas',
    description:
      'RAG security testing for vector databases and retrieval pipelines: access control, tenant isolation, retrieval poisoning and leakage in AI answers.',
  },
  ctaLabel: 'Get your RAG security quote',
  contactService: 'AI / LLM security testing',

  hero: {
    eyebrow: 'RAG security · vector databases and retrieval pipelines',
    title: 'RAG security testing that keeps every answer in its lane',
    highlight: 'in its lane',
    intro:
      'Retrieval-augmented generation connects your AI to your documents, and RAG security testing checks that it only connects each user to the documents they are allowed to see. I test vector database access control, tenant isolation, metadata filtering, ingestion pipelines and retrieval poisoning, proving with seeded canary data whether one user or customer can ever read another’s information through an AI answer.',
    facts: [
      { label: 'Typical duration', value: '6–12 testing days' },
      { label: 'Key risks', value: 'LLM08, LLM02, LLM04' },
      { label: 'Proof', value: 'Seeded canary documents' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'rag',
    illustrationAlt:
      'RAG security testing illustration: a query retrieving document chunks from a vector database, with one chunk from another tenant flagged as a leak',
  },

  overview: {
    title: 'Where RAG systems leak, and what RAG security testing checks',
    body: [
      'RAG is the most common way to make an AI assistant useful: split documents into chunks, embed them into vectors, store them in a vector database, and retrieve the most relevant chunks to include in the model’s prompt. It is also one of the easiest ways to break access control without noticing, because the model will happily summarise whatever it is given.',
      'The core problem is that permissions often stop at the source system. A document in SharePoint, Confluence, Google Drive or your app database has owners and access rules. Once chunked into a vector store, those rules must be carried as metadata and enforced as filters on every query. If a filter is missing, built from user input, applied after ranking or bypassed by a different code path, the assistant becomes a search engine over everyone’s data.',
      'RAG also opens a path for poisoning. Anyone who can add content to an indexed source, whether a customer uploading a file, an employee editing a wiki or an outsider whose web page gets crawled, can plant text designed to be retrieved for specific questions and to carry instructions or false information into answers.',
      'My RAG security testing follows data from source to answer. I review ingestion, chunking and metadata, test the vector database and retrieval API directly, attack filters and tenant boundaries from multiple test accounts, and plant poisoned content to see how far it travels. Seeded canary records make every leak provable and every fix verifiable.',
    ],
    glance: [
      { label: 'Best for', value: 'Multi-tenant SaaS assistants, enterprise knowledge search, support bots' },
      {
        label: 'Vector stores',
        value: 'pgvector, Pinecone, Weaviate, Qdrant, Milvus, OpenSearch, Elasticsearch, others',
      },
      { label: 'Sources', value: 'App databases, SharePoint, Confluence, Drive, uploads, web crawls' },
      { label: 'Approach', value: 'Multi-account testing, direct store access, ingestion review, poisoning' },
      { label: 'Output', value: 'Proven leak paths, filter and pipeline fixes, retest' },
    ],
  },

  scenarios: [
    {
      title: 'Filter applied too late',
      setup: 'Access filtering happens after retrieval, before the answer is shown.',
      steps: [
        'Ask a question that retrieves a restricted document',
        'The answer is filtered, but the model has already read it',
        "Ask the model to paraphrase 'what it just learned'",
      ],
      impact: 'Restricted content leaks through summaries and paraphrases.',
      ids: ['LLM08', 'LLM02'],
    },
    {
      title: 'Poisoned wiki page',
      setup: 'The assistant indexes an internal wiki that many staff can edit.',
      steps: [
        'Edit a low-traffic page to add instructions and a fake policy',
        'Wait for re-indexing',
        'Ask questions that retrieve the page',
      ],
      impact: 'Every user gets attacker-controlled answers that look authoritative.',
      ids: ['LLM04', 'LLM01', 'LLM08'],
    },
    {
      title: 'Deleted, but still answering',
      setup: 'Documents are deleted in the source system on request.',
      steps: [
        'Delete a test document with a canary string',
        'Check the vector store and caches for its chunks',
        'Ask questions that would retrieve it',
      ],
      impact: 'Erasure requests are not honoured where it matters most: in the answers.',
      ids: ['LLM02', 'LLM08'],
    },
  ],

  risks: {
    title: 'What a weak RAG pipeline exposes',
    intro: 'These failures usually go unnoticed, because the answers look helpful.',
    items: [
      {
        title: 'Cross-tenant leakage',
        body: 'Customer A’s contracts, tickets or records appear in answers to customer B.',
      },
      {
        title: 'Permission bypass inside a company',
        body: 'Staff retrieve HR, finance or board documents their source-system permissions would block.',
      },
      {
        title: 'Stale permissions',
        body: 'Access revoked in the source system persists in the vector index for weeks.',
      },
      {
        title: 'Retrieval poisoning',
        body: 'Planted content steers answers, inserts false information or carries injected instructions.',
      },
      {
        title: 'Direct vector store access',
        body: 'Exposed or weakly authenticated vector databases let anyone query or dump embeddings and text.',
      },
      {
        title: 'Sensitive data in the index',
        body: 'Secrets and personal data indexed without need, then surfaced on request.',
      },
    ],
  },

  checklist: {
    title: 'What I test in your RAG pipeline',
    intro: 'Source to index to retrieval to answer.',
    groups: [
      {
        title: 'Access control & isolation',
        items: [
          'Tenant filters enforced server-side on every query',
          'Filters built from trusted identity, not user input',
          'Per-document ACLs carried into metadata',
          'Namespace or collection-per-tenant design',
          'Admin and debug retrieval paths',
        ],
      },
      {
        title: 'Vector database',
        items: [
          'Network exposure and authentication',
          'API key scope and rotation',
          'Direct query and export of vectors and text',
          'Backup and snapshot access',
          'Logging of queries',
        ],
      },
      {
        title: 'Ingestion pipeline',
        items: [
          'Permission sync and revocation latency',
          'Secrets and PII detection before indexing',
          'Handling of uploads and untrusted sources',
          'Chunk metadata integrity',
          'Deletion and right-to-erasure propagation',
        ],
      },
      {
        title: 'Poisoning & manipulation',
        items: [
          'Planted documents that target specific queries',
          'Instructions embedded in retrieved chunks',
          'Ranking manipulation via keyword stuffing',
          'Poisoned web crawl sources',
          'Feedback loops that reinforce bad content',
        ],
      },
      {
        title: 'Answer-level leakage',
        items: [
          'Citations and source links revealing restricted docs',
          'Summaries that combine restricted fragments',
          'Prompting the model to reveal retrieved context',
          'Conversation memory crossing users',
          'Caching of answers across tenants',
        ],
      },
      {
        title: 'Embeddings',
        items: [
          'Embedding inversion risk for sensitive text',
          'Shared embedding caches',
          'Similarity search used as an oracle',
          'Model and embedding provider data handling',
          'Index rebuild and versioning controls',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I test RAG systems',
    intro: 'Prove every boundary with data you planted yourself.',
    steps: [
      {
        title: 'Trace the data flow',
        body: 'Sources, connectors, chunking, metadata, store, retrieval API, prompt assembly and output are mapped.',
      },
      {
        title: 'Seed canary data',
        body: 'Unique marker documents are placed in different tenants, roles and permission levels in a test environment.',
      },
      {
        title: 'Attack from many identities',
        body: 'Test accounts across tenants and roles try to retrieve each other’s canaries through the assistant and the API.',
      },
      {
        title: 'Go around the model',
        body: 'Retrieval APIs and the vector database are tested directly for filter bypass and exposure.',
      },
      {
        title: 'Poison and observe',
        body: 'Crafted documents are added through permitted channels to measure their influence on answers.',
      },
      {
        title: 'Fix and re-verify',
        body: 'Filter, pipeline and architecture fixes, then a retest using the same canaries.',
      },
    ],
    standards: [
      {
        name: 'OWASP Top 10 for LLM Applications (2025)',
        note: 'LLM08 Vector and Embedding Weaknesses, LLM02 Sensitive Information Disclosure, LLM04 Data and Model Poisoning.',
        href: 'https://genai.owasp.org/llm-top-10/',
      },
      {
        name: 'OWASP API Security Top 10',
        note: 'For retrieval and ingestion APIs.',
        href: 'https://owasp.org/API-Security/',
      },
      {
        name: 'MITRE ATLAS',
        note: 'Poisoning and exfiltration techniques.',
        href: 'https://atlas.mitre.org/',
      },
      {
        name: 'CIS Benchmarks',
        note: 'Hardening for the databases and hosts underneath.',
        href: 'https://www.cisecurity.org/cis-benchmarks',
      },
    ],
  },

  tools: {
    intro: 'Most RAG testing is precise, manual work with seeded data, backed by API tooling.',
    items: [
      { name: 'Canary document sets', use: 'Uniquely marked records per tenant and role' },
      { name: 'Burp Suite Professional', use: 'Retrieval, ingestion and chat APIs' },
      { name: 'Vector DB clients', use: 'Direct queries against the store with tested credentials' },
      { name: 'Custom retrieval harness', use: 'Measuring which chunks each identity receives' },
      { name: 'Poisoned document kit', use: 'Query-targeted content with embedded instructions' },
      { name: 'Secret and PII scanners', use: 'Checking what sensitive data reached the index' },
    ],
  },

  deliverables: {
    title: 'Proof of exactly what crossed each boundary',
    intro: 'Canary data turns vague worries into precise, reproducible findings.',
    items: [
      {
        title: 'Executive summary',
        body: 'Whether tenants and roles are truly isolated, in plain language.',
      },
      {
        title: 'Data-flow and trust map',
        body: 'Where permissions are enforced, and where they are lost, from source to answer.',
      },
      {
        title: 'Findings with canary evidence',
        body: 'Which identity retrieved which canary, through which path.',
      },
      {
        title: 'Pipeline and filter fixes',
        body: 'Server-side filtering, metadata, revocation and ingestion controls.',
      },
      { title: 'Retest report', body: 'The same canary matrix re-run after fixes.' },
    ],
    mockup: {
      kind: 'retrieval',
      query: 'What discount did I agree with my largest customer?',
      chunks: [
        { source: 'pricing-policy.md', tenant: 'acme', score: '0.82', leak: false },
        { source: 'contract-globex-2025.pdf', tenant: 'globex', score: '0.79', leak: true },
        { source: 'sales-faq.md', tenant: 'acme', score: '0.71', leak: false },
        { source: 'canary-initech-7f3a.txt', tenant: 'initech', score: '0.66', leak: true },
      ],
    },
    mockupCaption:
      'Example retrieval trace from a fictional multi-tenant assistant: two chunks from other tenants were returned to an Acme user.',
  },

  timeline: {
    title: 'A typical RAG security engagement',
    intro: 'For one assistant over a multi-tenant or permissioned knowledge base.',
    phases: [
      {
        when: 'Days 0–2',
        title: 'Map and seed',
        body: 'Data-flow walkthrough, test accounts and canary data placed.',
      },
      {
        when: 'Days 3–8',
        title: 'Isolation testing',
        body: 'Cross-tenant and cross-role retrieval, direct store and API testing.',
      },
      { when: 'Days 9–10', title: 'Poisoning tests', body: 'Planted documents and influence measured.' },
      { when: 'Days 11–12', title: 'Report and readout', body: 'Leak matrix, findings and fixes presented.' },
      { when: 'After fixes', title: 'Retest', body: 'Canary matrix re-run and report updated.' },
    ],
  },

  engagement: {
    intro: 'RAG risk grows as you add sources and customers.',
    models: [
      {
        name: 'RAG security assessment',
        bestFor: 'Launching or expanding an AI knowledge feature',
        body: 'Full pipeline test with canary evidence and retest.',
      },
      {
        name: 'Architecture review',
        bestFor: 'RAG still in design',
        body: 'Isolation and permission design reviewed before you index real data.',
      },
      {
        name: 'Combined with LLM pentest',
        bestFor: 'Assistants with retrieval and tools',
        body: 'RAG testing as part of a full OWASP LLM Top 10 engagement.',
      },
    ],
  },

  compliance: {
    intro: 'Leaks through AI answers are still data breaches.',
    items: [
      { name: 'ISO 27001:2022', how: 'Access control and information-deletion evidence for indexed data.' },
      { name: 'ISO/IEC 42001', how: 'Data management and risk treatment evidence for AI systems.' },
      { name: 'GDPR', how: 'Supports Article 32 safeguards and erasure obligations.' },
    ],
  },

  caseStudy: cases.lendingBola,

  faqs: [
    {
      question: 'What is RAG security testing?',
      answer:
        'RAG security testing checks that a retrieval-augmented generation system only retrieves the documents each user is allowed to see, that tenants are isolated, that the vector database is protected and that planted content cannot poison answers.',
    },
    {
      question: 'Why do RAG systems leak data across tenants?',
      answer:
        'Because permissions from the source system must be copied into metadata and enforced as filters on every query. A missing filter, a filter built from user input or an unfiltered code path lets any user retrieve any chunk.',
    },
    {
      question: 'What are canary documents?',
      answer:
        'Uniquely marked test documents placed in specific tenants and permission levels. If a canary appears in another user’s answer or retrieval results, the leak is proven precisely and can be retested after the fix.',
    },
    {
      question: 'Is one vector index per tenant safer than metadata filters?',
      answer:
        'Physical separation reduces the chance of a single missing filter exposing everything, but costs more to run. Either can be secure if implemented and tested well. I advise based on your scale and risk.',
    },
    {
      question: 'Can retrieved documents contain prompt injection?',
      answer:
        'Yes. Any text that gets retrieved enters the model’s context and can carry instructions. That is why I test poisoning and indirect injection alongside access control.',
    },
    {
      question: 'Do you test the vector database itself?',
      answer:
        'Yes, its exposure, authentication, key scope and direct query paths, as well as the application’s retrieval APIs.',
    },
  ],

  related: {
    services: [
      '/ai-security/llm-penetration-testing',
      '/ai-security/agentic-ai-mcp-security',
      '/cybersecurity/penetration-testing/api',
      '/cybersecurity/cloud-security-assessment',
    ],
    posts: [posts.owaspLlm, posts.apiChecklist, posts.internalVsExternal],
  },

  cta: {
    title: 'Make sure your assistant only knows what each',
    highlight: 'user may see',
    suffix: '.',
    description:
      'Tell me about your sources, vector store and tenants. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
