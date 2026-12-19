/** Zod-free so the client form can import it without pulling the validator into the initial bundle. */
export const serviceOptions = [
  'Web application pentest',
  'API pentest',
  'Mobile app pentest',
  'Cloud pentest',
  'Network pentest',
  'AI / LLM security testing',
  'VAPT (multiple assets)',
  'Compliance readiness (ISO 27001 / SOC 2 / DPDP…)',
  'Virtual CISO',
  'Not sure yet',
] as const

/* ── Multi-step quote form (/contact). Zod-free for the same reason. ── */

export const scopeSizes = ['One application or target', 'Two or three', 'Four or more', 'Not sure yet'] as const

export const environments = ['Production', 'Staging / UAT', 'Both', 'Not sure yet'] as const

export const drivers = [
  'Customer or vendor security review',
  'Compliance audit (ISO 27001, SOC 2, PCI DSS…)',
  'Regulator (RBI, SEBI, IRDAI, CERT-In)',
  'Product launch or major release',
  'Investor due diligence',
  'Recent incident or suspicion',
  'Routine annual testing',
] as const

export const timelines = ['As soon as possible (within 2 weeks)', 'Within a month', 'In 1–3 months', 'Just exploring for now'] as const

export const countries = ['India', 'United Arab Emirates', 'United States', 'United Kingdom', 'Australia', 'Singapore', 'Other'] as const

export const enquiryTopics = ['Partnership', 'Careers', 'General question'] as const
