/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ZENFORCE: SINGLE SOURCE OF TRUTH FOR BUSINESS FACTS
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  HONESTY RULES (spec section 6):
 *  • Never invent certifications, empanelments, clients, testimonials, awards,
 *    ratings or statistics.
 *  • Every list below defaults to EMPTY, and every scalar that is not yet
 *    confirmed defaults to null. Sections that read these fields render
 *    ONLY when real data exists (see `has()` at the bottom).
 *  • Fill in the fields marked [REQUIRED] with real, verifiable values.
 */

/* ───────────────────────────── Types ───────────────────────────── */

export type PostalAddress = {
  streetAddress: string
  addressLocality: string // e.g. "Pune"
  addressRegion: string // e.g. "Maharashtra"
  postalCode: string
  addressCountry: string // ISO 3166-1 alpha-2, e.g. "IN"
  /** Decimal degrees, used for LocalBusiness schema + map pin */
  geo?: { latitude: number; longitude: number }
  /** Public Google Maps link to the office */
  mapUrl?: string
}

export type Certification = {
  /** e.g. "OSCP", "ISO/IEC 27001:2022", "CERT-In Empanelled" */
  name: string
  issuer: string
  /** Only for company-level certs: certificate number / empanelment ID */
  credentialId?: string
  /** Public verification URL (strongly recommended) */
  verifyUrl?: string
  /** Path under /public, e.g. /images/real/certs/oscp.svg */
  badge?: string
}

export type TeamMember = {
  name: string
  role: string
  bio: string
  /** Path under /public/images/real/team/ */
  photo?: string
  certifications: string[]
  linkedin?: string
  /** Shown as blog author / reviewer (E-E-A-T) */
  isAuthor?: boolean
  slug?: string
}

export type Client = {
  name: string
  /** Path under /public/images/real/clients/ */
  logo: string
  url?: string
  /** Must be true: written permission to display the logo */
  permissionOnFile: true
}

export type Testimonial = {
  quote: string
  name: string
  title: string
  company: string
  /** Must be true: written approval to publish this quote with attribution */
  approved: true
}

export type Stat = {
  value: number
  suffix?: string
  label: string
  /** Where the number comes from (internal record / date), kept for audits */
  source: string
}

export type Review = {
  author: string
  rating: 1 | 2 | 3 | 4 | 5
  text: string
  date: string // ISO
  platform: 'Google' | 'Clutch' | 'G2' | 'Other'
  url?: string
}

export type PricePoint = {
  model: string // e.g. "Web application pentest"
  startingFrom: number
  currency: 'INR' | 'USD' | 'AED' | 'AUD' | 'GBP' | 'SGD'
  note?: string
}

export type JobOpening = {
  slug: string
  title: string
  /** e.g. "Pune (hybrid)" or "Remote, India" */
  location: string
  employmentType: 'FULL_TIME' | 'PART_TIME' | 'CONTRACTOR' | 'INTERN'
  summary: string
  responsibilities: string[]
  requirements: string[]
  /** ISO date the role was opened (JobPosting schema) */
  posted: string
  /** ISO date the listing closes (JobPosting schema requires one when known) */
  validThrough?: string
}

export type Office = {
  label: string // e.g. "Pune (Head office)"
  address: PostalAddress
  phone?: string
}

/* ───────────────────────────── Data ───────────────────────────── */

export const site = {
  /* Identity */
  name: 'Zenforce',
  /** [REQUIRED] Registered legal entity, e.g. "Zenforce Technologies Pvt. Ltd." */
  legalName: null as string | null,
  tagline: 'Offensive security. Practical compliance.',
  heroLine: 'Built for trust. Tested against real attacks.',
  description:
    'Zenforce is a Pune-based offensive security and compliance company: manual-first VAPT, penetration testing, AI/LLM security and audit readiness.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gozenforce.com',
  /** [OPTIONAL] Year founded, e.g. 2024 */
  foundingYear: null as number | null,
  /** [OPTIONAL] GSTIN / CIN shown in the footer if provided */
  gstin: null as string | null,
  cin: null as string | null,

  /* NAP: Name, Address, Phone. Must be identical everywhere. */
  /** [REQUIRED] Pune office. Only a real, visitable address may go here. */
  address: null as PostalAddress | null,
  /** [REQUIRED] E.164 format, e.g. "+9120XXXXXXXX" */
  phone: null as string | null,
  /** [REQUIRED] WhatsApp number, digits only with country code, e.g. "919XXXXXXXXX" */
  whatsapp: null as string | null,
  /** Markets served (remote delivery; on-site on request). Spec 1 + 7.6. Edit if not accurate. */
  areaServed: ['India', 'United Arab Emirates', 'United States', 'United Kingdom', 'Australia', 'Singapore'],
  /** Additional offices. Leave empty unless a physical office exists. */
  offices: [] as Office[],

  /** Inboxes. CONFIRM THESE EXIST BEFORE LAUNCH (spec: move off Gmail). */
  email: {
    general: 'hello@gozenforce.com',
    sales: 'sales@gozenforce.com',
    /** Used in /.well-known/security.txt and the responsible-disclosure page */
    security: null as string | null,
  },

  /** Business hours (IST). Shown on contact page and used in schema. */
  hours: {
    timezone: 'Asia/Kolkata',
    /** [REQUIRED] e.g. [{ days: ['Mo','Tu','We','Th','Fr'], opens: '09:30', closes: '18:30' }] */
    schedule: [] as { days: ('Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su')[]; opens: string; closes: string }[],
    /** Time zones we deliver into (a service fact, not an office claim) */
    servedTimezones: ['IST', 'GST (GMT+4)', 'GMT/BST', 'EST/EDT', 'AEST', 'SGT'],
  },

  /** Promises we make. These are service commitments, not statistics. */
  promises: {
    /** Reply time shown near forms ("Reply within 4 business hours") */
    replyWithinBusinessHours: 4,
    quoteTurnaroundHours: 24,
    freeRetest: true,
    ndaBeforeScoping: true,
  },

  /* Social & listings: leave null to hide */
  socials: {
    linkedin: null as string | null,
    x: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
    github: null as string | null,
  },
  /** Google Business Profile URL (Pune) */
  googleBusinessProfile: null as string | null,

  /* Trust data: ALL EMPTY until real, verifiable data is supplied */
  certifications: {
    /** e.g. ISO 27001 certificate of Zenforce itself, CERT-In empanelment */
    company: [] as Certification[],
    /** Team-held certifications (OSCP, OSWE, CEH, CISSP...) */
    team: [] as Certification[],
  },
  clients: [] as Client[],
  testimonials: [] as Testimonial[],
  stats: [] as Stat[],
  reviews: [] as Review[],
  team: [] as TeamMember[],
  pricing: [] as PricePoint[],

  /** Newsletter: footer signup only renders when a provider is wired */
  newsletter: { enabled: false },

  /** Careers page. Openings render (with JobPosting schema) only when listed here. */
  careers: {
    /** Inbox for CVs. Falls back to email.general when null. */
    email: null as string | null,
    openings: [] as JobOpening[],
  },

  /**
   * Trust page facts. Leave null until the practice is confirmed in writing:
   * the page then describes the practice without the specific number.
   */
  trust: {
    /** Default days evidence and test data are kept after the final report, e.g. 90 */
    evidenceRetentionDays: null as number | null,
    /** Default days the final report is kept for re-issue, e.g. 365 */
    reportRetentionDays: null as number | null,
  },

  /** Responsible disclosure (/responsible-disclosure and /.well-known/security.txt). */
  disclosure: {
    /** [CONFIRM] Business days to acknowledge a report */
    acknowledgeBusinessDays: 3,
    /** Public key URL for encrypted reports. Leave null until a real key is published. */
    pgpKeyUrl: null as string | null,
    /** Researchers thanked publicly, with their permission */
    acknowledgements: [] as { name: string; date: string; url?: string }[],
  },

  /** Legal pages. Have counsel review the wording before launch. */
  legal: {
    lastUpdated: '2026-12-10',
    /** DPDP Act: contact for privacy questions and grievances. Falls back to email.general. */
    grievanceOfficer: null as { name: string; email: string } | null,
    /** Courts named in the terms. Confirm with counsel. */
    jurisdiction: 'Pune, Maharashtra, India',
  },
} as const

/* ───────────────────────────── Helpers ───────────────────────────── */

/** True when a config value holds real data (non-null, non-empty). */
export function has<T>(value: T | null | undefined | readonly unknown[]): boolean {
  if (value == null) return false
  if (Array.isArray(value)) return value.length > 0
  if (typeof value === 'string') return value.trim().length > 0
  return true
}

export const isProduction = process.env.NODE_ENV === 'production'

/** Display format for the phone number (falls back to raw). */
export function formatPhone(e164: string): string {
  const m = e164.match(/^\+91(\d{5})(\d{5})$/)
  return m ? `+91 ${m[1]} ${m[2]}` : e164
}

export function whatsappLink(message?: string): string | null {
  if (!site.whatsapp) return null
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${site.whatsapp}${text}`
}

export function telLink(): string | null {
  return site.phone ? `tel:${site.phone}` : null
}

/** Inboxes with fallbacks, so pages never render an empty address. */
export const inbox = {
  privacy: site.legal.grievanceOfficer?.email ?? site.email.general,
  security: site.email.security ?? site.email.general,
  careers: site.careers.email ?? site.email.general,
}

/** Legal entity name when configured, otherwise the brand. */
export const entityName = site.legalName ?? site.name

/** One-line postal address, or null until a real one is configured. */
export function addressLine(): string | null {
  const a = site.address
  return a ? `${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}, ${a.addressCountry === 'IN' ? 'India' : a.addressCountry}` : null
}
