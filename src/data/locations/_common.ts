import { svc } from '../compliance/_links'

/** Shared link groups for location pages. Narrative copy is never shared (anti-doorway rule). */
export const puneServicePages = [
  { href: '/locations/pune/vapt', label: 'VAPT services in Pune' },
  { href: '/locations/pune/penetration-testing', label: 'Penetration testing company in Pune' },
  { href: '/locations/pune/iso-27001-consultant', label: 'ISO 27001 consultant in Pune' },
]

export const indiaCities = [
  { href: '/locations/pune', label: 'Pune (head office)' },
  { href: '/locations/mumbai', label: 'Mumbai' },
  { href: '/locations/bengaluru', label: 'Bengaluru' },
  { href: '/locations/delhi-ncr', label: 'Delhi NCR' },
  { href: '/locations/hyderabad', label: 'Hyderabad' },
  { href: '/locations/chennai', label: 'Chennai' },
  { href: '/locations/ahmedabad', label: 'Ahmedabad' },
]

export const countries = [
  { href: '/locations/uae', label: 'UAE' },
  { href: '/locations/usa', label: 'USA' },
  { href: '/locations/uk', label: 'UK' },
  { href: '/locations/australia', label: 'Australia' },
  { href: '/locations/singapore', label: 'Singapore' },
]

export const coreServices = [svc.vapt, svc.web, svc.api, svc.cloud, svc.internal, svc.llm]

export const without = (list: { href: string; label: string }[], href: string) => list.filter((l) => l.href !== href)
