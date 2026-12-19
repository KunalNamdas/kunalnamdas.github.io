import type { Crumb } from '@/lib/schema'
import type { serviceOptions } from '@/lib/lead-options'
import type { CaseTeaser, Fact, Item, Ref } from '@/components/landing/blocks'

/**
 * Content types for compliance (spec 7.4), industry (7.5) and location (7.6)
 * pages. Every regulation claim in a data file must be backed by an entry in
 * `references` and in the source comment at the bottom of that file.
 */

type Faq = { question: string; answer: string }
type Post = { title: string; href: string }
type Cta = { title: string; highlight: string; suffix?: string; description: string }
type ContactService = (typeof serviceOptions)[number]

export type ComplianceContent = {
  path: string
  keyword: string
  shortName: string
  category:
    'Indian regulation' | 'International standard' | 'Assurance report' | 'Privacy law' | 'Advisory service'
  serviceType: string
  crumbs: Crumb[]
  meta: { title: string; description: string }
  contactService: ContactService
  hero: { eyebrow: string; title: string; highlight?: string; intro: string; facts: Fact[] }
  /** Short labels for the hero readiness card */
  heroControls: string[]
  /** Who certifies / enforces: shown in the hero card and the honesty note */
  issuer: string
  overview: { title: string; body: string[]; glance: Fact[] }
  whoNeeds: { title: string; intro: string; items: Item[] }
  auditor: { title: string; intro: string; items: Item[] }
  readiness: {
    title: string
    intro: string
    unit: 'Day' | 'Week'
    total: number
    phases: { start: number; end: number; title: string; body: string }[]
  }
  vaptMap: {
    title: string
    intro: string
    refLabel?: string
    rows: { ref: string; requirement: string; evidence: string }[]
    note?: string
  }
  deliverables: { title: string; intro: string; items: Item[] }
  failures: { title: string; intro: string; items: Item[] }
  /** Honest positioning sentence for this framework */
  honesty: string
  faqs: Faq[]
  related: {
    services: { href: string; label: string }[]
    compliance: string[]
    industries: { name: string; href: string }[]
    posts: Post[]
  }
  caseStudy?: CaseTeaser
  references: Ref[]
  cta: Cta
}

export type IndustryContent = {
  path: string
  keyword: string
  name: string
  meta: { title: string; description: string }
  contactService: ContactService
  hero: { eyebrow: string; title: string; highlight?: string; intro: string; facts: Fact[] }
  overview: { title: string; body: string[]; glance: Fact[] }
  regulations: {
    title: string
    intro: string
    items: { name: string; href?: string; external?: string; note: string; tag?: string }[]
  }
  attackPaths: { title: string; intro: string; paths: { title: string; steps: string[]; impact: string }[] }
  priorities: { title: string; intro: string; items: Item[] }
  services: { title: string; intro: string; items: { href: string; name: string; body: string }[] }
  caseStudy?: CaseTeaser
  faqs: Faq[]
  posts: Post[]
  references: Ref[]
  cta: Cta
}

export type LocationContent = {
  path: string
  keyword: string
  kind: 'pune' | 'india-hub' | 'india-city' | 'country' | 'service-city'
  place: string
  crumbs: Crumb[]
  meta: { title: string; description: string }
  /** OG locale, e.g. en_IN, en_AE, en_US */
  locale: string
  contactService: ContactService
  hero: { eyebrow: string; title: string; highlight?: string; intro: string; facts: Fact[] }
  /** Time zone shown in the hero overlap visual (omit for Pune/India pages) */
  zone?: { label: string; offsetMinutes: number }
  /** Unique narrative sections: local market, delivery, pricing, on-site model */
  sections: { id: string; eyebrow: string; title: string; body: string[]; glance?: Fact[] }[]
  regulations?: {
    title: string
    intro: string
    items: { name: string; href?: string; external?: string; note: string; tag?: string }[]
  }
  industries?: { title: string; intro: string; items: Item[] }
  process?: { title: string; intro: string; items: Item[] }
  services: { title: string; intro: string; items: { href: string; name: string; body: string }[] }
  areas?: { title: string; intro: string; items: Item[] }
  caseStudy?: CaseTeaser
  faqs: Faq[]
  related: { label: string; links: { href: string; label: string }[] }[]
  references: Ref[]
  cta: Cta
}

/** "By challenge" solution pages: a business problem mapped to a plan and services. */
export type SolutionContent = {
  path: string
  keyword: string
  /** Short label used in nav, hub cards and breadcrumbs */
  name: string
  meta: { title: string; description: string }
  contactService: ContactService
  hero: { eyebrow: string; title: string; highlight?: string; intro: string; facts: Fact[] }
  /** Hero card: where teams usually start and where they end up */
  visual: { today: string[]; after: string[]; span: string }
  situation: { title: string; body: string[]; glance: Fact[] }
  signs: { title: string; intro: string; items: Item[] }
  plan: {
    title: string
    intro: string
    unit: 'Day' | 'Week'
    total: number
    phases: { start: number; end: number; title: string; body: string }[]
  }
  deliverables: { title: string; intro: string; items: Item[] }
  services: { title: string; intro: string; items: { href: string; name: string; body: string }[] }
  /** Honest limits of what we deliver for this challenge */
  honesty: string
  caseStudy?: CaseTeaser
  faqs: Faq[]
  posts: Post[]
  references: Ref[]
  cta: Cta
}
