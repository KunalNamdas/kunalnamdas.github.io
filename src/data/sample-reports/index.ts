/**
 * Sample VAPT reports, one per service. Each has a web version at
 * /resources/sample-security-report/{slug} and a PDF at /reports/{file}
 * (built by scripts/build-pdfs.mjs before `next build`).
 */
import type { Finding, SampleReport } from '@/data/sample-report'
import * as web from '@/data/sample-report'
import * as aiLlm from './ai-llm'
import * as api from './api'
import * as network from './network'
import * as cloud from './cloud'
import * as redTeam from './red-team'
import * as mobile from './mobile'

export type ReportEntry = {
  slug: string
  /** Short service name for cards and the form */
  service: string
  /** Service page this report belongs to */
  serviceHref: string
  /** One line for the card */
  tagline: string
  /** SEO title (≤ 60 chars) and description (140–160 chars) */
  seoTitle: string
  seoDescription: string
  /** Who the fictional client is, for the card */
  industry: string
  report: SampleReport
  findings: Finding[]
  file: string
}

const entry = (e: Omit<ReportEntry, 'file'>): ReportEntry => ({
  ...e,
  file: `kunal-namdas-sample-${e.slug}-report.pdf`,
})

export const sampleReports: ReportEntry[] = [
  entry({
    slug: 'ai-llm',
    service: 'AI / LLM security',
    serviceHref: '/ai-security/llm-penetration-testing',
    tagline:
      'Prompt injection, RAG leakage, system prompt leaks and agent tool abuse in an AI patient assistant.',
    industry: 'Healthcare · AI assistant with RAG and tools',
    seoTitle: 'Sample LLM Penetration Test Report (AI Security)',
    seoDescription:
      'Free sample AI/LLM penetration test report: prompt injection, RAG data leakage, excessive agency and system prompt leaks, mapped to OWASP LLM Top 10 2025.',
    ...aiLlm,
  }),
  entry({
    slug: 'web-application',
    service: 'Web application',
    serviceHref: '/cybersecurity/penetration-testing/web-application',
    tagline:
      'Broken access control, OTP account takeover, SSRF and business-logic flaws in a payments platform.',
    industry: 'Fintech · merchant dashboard and API',
    seoTitle: 'Sample Web Application Penetration Test Report',
    seoDescription:
      'Free sample web application VAPT report for a fintech: CVSS v4.0 findings with proof of concept, fixes, remediation roadmap and retest letter. Read or download.',
    report: web.report,
    findings: web.findings,
  }),
  entry({
    slug: 'api',
    service: 'API (REST & GraphQL)',
    serviceHref: '/cybersecurity/penetration-testing/api',
    tagline: 'BOLA, GraphQL data exposure and mass assignment in a shipping API used by 1,200 merchants.',
    industry: 'Logistics · public REST and GraphQL API',
    seoTitle: 'Sample API Penetration Test Report (REST/GraphQL)',
    seoDescription:
      'Free sample API penetration test report: BOLA, GraphQL data exposure, mass assignment and rate limiting, mapped to OWASP API Security Top 10 2023. Download PDF.',
    ...api,
  }),
  entry({
    slug: 'network',
    service: 'Network (external & internal)',
    serviceHref: '/cybersecurity/penetration-testing/network',
    tagline: 'Perimeter RCE, LLMNR relay and an AD CS path from a standard user to Domain Admin.',
    industry: 'Manufacturing · perimeter, AD and plant network',
    seoTitle: 'Sample Network Penetration Test Report (AD & VPN)',
    seoDescription:
      'Free sample external and internal network penetration test report: VPN RCE, LLMNR relay, AD CS ESC1 to Domain Admin and OT segmentation, mapped to ATT&CK.',
    ...network,
  }),
  entry({
    slug: 'cloud',
    service: 'Cloud (AWS)',
    serviceHref: '/cybersecurity/penetration-testing/cloud',
    tagline: 'SSRF to IMDS to every customer bucket, an over-trusting GitHub OIDC role and public snapshots.',
    industry: 'SaaS analytics · AWS organisation and EKS',
    seoTitle: 'Sample AWS Cloud Penetration Test Report',
    seoDescription:
      'Free sample AWS cloud penetration test report: SSRF to IMDS, GitHub OIDC trust, public S3 and EKS IRSA findings, mapped to CIS AWS and ATT&CK Cloud. Download.',
    ...cloud,
  }),
  entry({
    slug: 'red-team',
    service: 'Red teaming',
    serviceHref: '/cybersecurity/red-teaming',
    tagline: 'MFA-bypass phishing to payment approver rights, with a full attack and detection timeline.',
    industry: 'Banking · objective-based adversary simulation',
    seoTitle: 'Sample Red Team Report: Adversary Simulation',
    seoDescription:
      'Free sample red team engagement report: objective-based attack path, MFA-bypass phishing, AD escalation and a detection timeline mapped to MITRE ATT&CK.',
    ...redTeam,
  }),
  entry({
    slug: 'mobile',
    service: 'Mobile (Android & iOS)',
    serviceHref: '/cybersecurity/penetration-testing/mobile-application',
    tagline: 'Hard-coded secrets, unsafe deep links and insecure token storage in a fitness and wallet app.',
    industry: 'Consumer app · Android, iOS and API',
    seoTitle: 'Sample Mobile App Penetration Test Report',
    seoDescription:
      'Free sample mobile application penetration test report for Android and iOS: hard-coded secrets, deep links, token storage and pinning, mapped to OWASP MASVS.',
    ...mobile,
  }),
]

export const reportPath = (slug: string) => `/resources/sample-security-report/${slug}`
export const reportPdf = (e: ReportEntry) => `/reports/${e.file}`
export const getReport = (slug: string) => sampleReports.find((r) => r.slug === slug)
