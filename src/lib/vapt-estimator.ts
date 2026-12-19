/**
 * VAPT effort estimator: a transparent rule of thumb that turns six answers
 * into an effort range in testing (person) days. It never produces a price.
 * Client-safe and pure, so it can be unit-tested and reused.
 */

export type AssetType = 'web' | 'api' | 'mobile' | 'external' | 'internal' | 'cloud' | 'llm'

export const assetTypes: { id: AssetType; label: string; hint: string; unit: string; sizes: { label: string; days: number }[] }[] = [
  { id: 'web', label: 'Web applications', hint: 'Portals, dashboards, SaaS front-ends', unit: 'How many web apps?', sizes: [{ label: '1', days: 4 }, { label: '2', days: 8 }, { label: '3–4', days: 13 }, { label: '5+', days: 20 }] },
  { id: 'api', label: 'APIs', hint: 'REST, GraphQL or gRPC', unit: 'How many endpoints in total?', sizes: [{ label: 'Under 20', days: 3 }, { label: '20–50', days: 5 }, { label: '50–100', days: 7 }, { label: '100+', days: 10 }] },
  { id: 'mobile', label: 'Mobile apps', hint: 'Android and/or iOS builds', unit: 'How many app builds (count each platform)?', sizes: [{ label: '1', days: 4 }, { label: '2', days: 7 }, { label: '3–4', days: 12 }, { label: '5+', days: 18 }] },
  { id: 'external', label: 'External network', hint: 'Public IPs, VPNs, exposed services', unit: 'How many public IPs?', sizes: [{ label: '1–10', days: 1 }, { label: '11–50', days: 2 }, { label: '51–200', days: 4 }, { label: '200+', days: 6 }] },
  { id: 'internal', label: 'Internal network', hint: 'Office/plant LAN, Active Directory', unit: 'How many internal hosts?', sizes: [{ label: 'Under 100', days: 3 }, { label: '100–500', days: 5 }, { label: '500–2,000', days: 8 }, { label: '2,000+', days: 12 }] },
  { id: 'cloud', label: 'Cloud accounts', hint: 'AWS, Azure or GCP configuration', unit: 'How many accounts or subscriptions?', sizes: [{ label: '1', days: 3 }, { label: '2–3', days: 5 }, { label: '4–10', days: 8 }, { label: '10+', days: 12 }] },
  { id: 'llm', label: 'AI / LLM apps', hint: 'Chatbots, RAG, agents with tools', unit: 'How many AI applications?', sizes: [{ label: '1', days: 4 }, { label: '2', days: 7 }, { label: '3+', days: 11 }] },
]

export const roleOptions = [
  { label: '1 role', hint: 'Everyone sees the same thing', factor: 1 },
  { label: '2–3 roles', hint: 'e.g. user and admin', factor: 1.15 },
  { label: '4–6 roles', hint: 'e.g. customer, staff, manager, admin', factor: 1.3 },
  { label: '7+ roles or multi-tenant', hint: 'Complex permission model', factor: 1.5 },
]

export const environmentOptions = [
  { label: 'Staging / UAT', hint: 'Safest for deep testing', factor: 1 },
  { label: 'Production', hint: 'Tested with extra care and agreed windows', factor: 1.05 },
  { label: 'Both', hint: 'Staging in depth, production verification', factor: 1.15 },
]

export const complianceOptions = [
  { label: 'No specific driver', extra: 0 },
  { label: 'ISO 27001', extra: 0.5 },
  { label: 'SOC 2', extra: 0.5 },
  { label: 'PCI DSS', extra: 1 },
  { label: 'RBI / SEBI / IRDAI', extra: 1 },
  { label: 'CERT-In audit requirement', extra: 0.5 },
  { label: 'Customer or partner request', extra: 0.5 },
]

export const timelineOptions = [
  { label: 'Flexible', hint: 'Best value', testers: 1 },
  { label: 'Within 4 weeks', hint: 'Standard', testers: 2 },
  { label: 'Within 2 weeks', hint: 'Urgent: more testers in parallel', testers: 3 },
]

export type Answers = {
  assets: AssetType[]
  sizes: Partial<Record<AssetType, number>>
  roles?: number
  environment?: number
  compliance?: number
  timeline?: number
}

const appLike: AssetType[] = ['web', 'api', 'mobile', 'llm']
const half = (n: number) => Math.round(n * 2) / 2

export type Estimate = {
  testing: [number, number]
  reporting: number
  retest: [number, number]
  calendarWeeks: [number, number]
  testers: number
  breakdown: { label: string; days: number }[]
}

export function estimate(a: Answers): Estimate | null {
  if (!a.assets.length || a.roles === undefined || a.environment === undefined || a.compliance === undefined || a.timeline === undefined) return null
  const roleF = roleOptions[a.roles]!.factor
  const envF = environmentOptions[a.environment]!.factor
  const breakdown = a.assets.map((id) => {
    const type = assetTypes.find((t) => t.id === id)!
    const size = type.sizes[a.sizes[id] ?? 0]!
    const days = size.days * (appLike.includes(id) ? roleF : 1) * envF
    return { label: `${type.label} (${size.label})`, days: half(days) }
  })
  const core = breakdown.reduce((n, b) => n + b.days, 0)
  const reporting = 1 + complianceOptions[a.compliance]!.extra
  const low = Math.max(1, half(core * 0.85))
  const high = Math.max(low + 0.5, half(core * 1.15))
  const testers = Math.min(timelineOptions[a.timeline]!.testers, Math.max(1, Math.ceil(high / 5)))
  const weeks = (d: number) => Math.max(1, Math.ceil((d + reporting) / testers / 5))
  return {
    testing: [low, high],
    reporting,
    retest: [Math.max(0.5, half(low * 0.15)), Math.max(1, half(high * 0.25))],
    calendarWeeks: [weeks(low), weeks(high)],
    testers,
    breakdown,
  }
}

/** Plain-text summary used in the quote request. */
export function summarise(a: Answers, e: Estimate): string {
  const lines = [
    `Assets: ${a.assets.map((id) => { const t = assetTypes.find((x) => x.id === id)!; return `${t.label} – ${t.sizes[a.sizes[id] ?? 0]!.label}` }).join('; ')}`,
    `Roles: ${roleOptions[a.roles!]!.label}`,
    `Environment: ${environmentOptions[a.environment!]!.label}`,
    `Compliance driver: ${complianceOptions[a.compliance!]!.label}`,
    `Timeline: ${timelineOptions[a.timeline!]!.label}`,
    `Estimate: ${e.testing[0]}–${e.testing[1]} testing days + ${e.reporting} reporting; retest ${e.retest[0]}–${e.retest[1]} days; ${e.calendarWeeks[0]}–${e.calendarWeeks[1]} calendar weeks`,
  ]
  return lines.join('\n')
}
