import type { ServiceContent } from './types'
import { cybersecurity } from './cybersecurity'
import { vapt } from './vapt'
import { penetrationTesting } from './penetration-testing'
import { webApplication } from './web-application'
import { api } from './api'
import { mobileApplication } from './mobile-application'
import { network } from './network'
import { networkInternal } from './network-internal'
import { networkExternal } from './network-external'
import { cloudPentest } from './cloud-pentest'
import { vulnerabilityAssessment } from './vulnerability-assessment'
import { cloudSecurityAssessment } from './cloud-security-assessment'
import { redTeaming } from './red-teaming'
import { secureCodeReview } from './secure-code-review'
import { virtualCiso } from './virtual-ciso'
import { aiSecurity } from './ai-security'
import { llmPenetrationTesting } from './llm-penetration-testing'
import { aiRedTeaming } from './ai-red-teaming'
import { agenticAiMcpSecurity } from './agentic-ai-mcp-security'
import { ragSecurity } from './rag-security'
import { aiGovernance } from './ai-governance'

/** Every service / AI-security landing page, keyed by path. */
export const services: ServiceContent[] = [
  cybersecurity,
  vapt,
  penetrationTesting,
  webApplication,
  api,
  mobileApplication,
  network,
  networkInternal,
  networkExternal,
  cloudPentest,
  vulnerabilityAssessment,
  cloudSecurityAssessment,
  redTeaming,
  secureCodeReview,
  virtualCiso,
  aiSecurity,
  llmPenetrationTesting,
  aiRedTeaming,
  agenticAiMcpSecurity,
  ragSecurity,
  aiGovernance,
]

const byPath = new Map(services.map((s) => [s.path, s]))

export function getService(path: string): ServiceContent | undefined {
  return byPath.get(path)
}

/** Metadata for a service page; OG image comes from the /og route handler. */
export function serviceMetadata(s: ServiceContent) {
  return { title: s.meta.title, description: s.meta.description, path: s.path, ogImage: `/og${s.path}` }
}
