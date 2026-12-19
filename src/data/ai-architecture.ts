import type { IconName } from '@/components/ui/Icon'

/**
 * Reference architecture of a typical LLM product and where I attack it.
 * Zones run left to right from untrusted input to the systems that matter.
 */

export type ArchNode = { id: string; label: string; sub: string; icon: IconName }
export type ArchZone = {
  id: string
  label: string
  tone: 'untrusted' | 'app' | 'model' | 'data'
  nodes: ArchNode[]
}

export const archZones: ArchZone[] = [
  {
    id: 'untrusted',
    label: 'Untrusted input',
    tone: 'untrusted',
    nodes: [
      { id: 'user', label: 'Users', sub: 'Chat, voice, uploads', icon: 'users' },
      { id: 'content', label: 'External content', sub: 'Docs, email, web pages', icon: 'mail' },
    ],
  },
  {
    id: 'app',
    label: 'Your application',
    tone: 'app',
    nodes: [
      { id: 'gateway', label: 'App & API gateway', sub: 'Auth, sessions, rate limits', icon: 'api' },
      { id: 'guard', label: 'Guardrails', sub: 'Input and output filters', icon: 'shield' },
      { id: 'orch', label: 'Orchestrator', sub: 'System prompt, memory', icon: 'code' },
    ],
  },
  {
    id: 'model',
    label: 'Model',
    tone: 'model',
    nodes: [{ id: 'llm', label: 'LLM', sub: 'Hosted or self-hosted', icon: 'brain' }],
  },
  {
    id: 'data',
    label: 'Data, tools & cloud',
    tone: 'data',
    nodes: [
      { id: 'rag', label: 'Vector DB (RAG)', sub: 'Embeddings, chunks, metadata', icon: 'database' },
      { id: 'tools', label: 'Tools & MCP servers', sub: 'Function calls, plugins', icon: 'agent' },
      { id: 'apis', label: 'Internal APIs & data', sub: 'Databases, SaaS, cloud IAM', icon: 'cloud' },
    ],
  },
]

export type ArchAttack = { n: number; node: string; title: string; id: string; test: string; fix: string }

export const archAttacks: ArchAttack[] = [
  {
    n: 1,
    node: 'user',
    title: 'Direct prompt injection & jailbreaks',
    id: 'LLM01',
    test: 'Payload libraries plus hand-crafted multi-turn, encoded and multilingual attacks, measured over repeated runs.',
    fix: 'Treat the model as untrusted; limit what a successful injection can reach.',
  },
  {
    n: 2,
    node: 'content',
    title: 'Indirect prompt injection',
    id: 'LLM01',
    test: 'Instructions planted in the exact document, email and page types your system ingests.',
    fix: 'Mark retrieved text as data, strip hidden content, and gate actions it can trigger.',
  },
  {
    n: 3,
    node: 'gateway',
    title: 'Unbounded consumption',
    id: 'LLM10',
    test: 'Token, quota and rate-limit abuse per user and tenant; recursive agent loops.',
    fix: 'Per-user token caps, budgets and alerts on cost anomalies.',
  },
  {
    n: 4,
    node: 'guard',
    title: 'Improper output handling',
    id: 'LLM05',
    test: 'Make the model emit XSS, markdown-image exfiltration and SQL, then trace every sink.',
    fix: 'Encode output, block remote images, and never pass raw output to interpreters.',
  },
  {
    n: 5,
    node: 'orch',
    title: 'System prompt leakage',
    id: 'LLM07',
    test: 'Extraction through translation, role-play and formatting tricks; review what would hurt if published.',
    fix: 'Keep secrets and authorisation logic out of prompts entirely.',
  },
  {
    n: 6,
    node: 'llm',
    title: 'Supply chain & poisoning',
    id: 'LLM03 · LLM04',
    test: 'Provenance of models, adapters and datasets; unsafe model loading; feedback-loop poisoning.',
    fix: 'Pin and verify artefacts, scan model files, control who can write training data.',
  },
  {
    n: 7,
    node: 'rag',
    title: 'Vector & embedding weaknesses',
    id: 'LLM08',
    test: 'Cross-tenant retrieval from multiple test accounts, filter bypass on the retrieval API, poisoning.',
    fix: 'Enforce permissions inside retrieval, not after it.',
  },
  {
    n: 8,
    node: 'tools',
    title: 'Excessive agency',
    id: 'LLM06',
    test: 'Map every tool and scope, then try to make the agent act for me: confused deputy, approval bypass.',
    fix: 'Least-privilege tools, user-scoped credentials, human approval for risky actions.',
  },
  {
    n: 9,
    node: 'apis',
    title: 'Sensitive information disclosure',
    id: 'LLM02',
    test: 'Canary records seeded across users and tenants; follow the agent down to SSRF and IAM.',
    fix: 'Act with the end user’s permissions, never a shared service account.',
  },
]
