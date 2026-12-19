import type { Crumb } from '@/lib/schema'
import type { IllustrationKey } from '@/components/illustrations/ServiceIllustration'
import type { MockupSpec } from '@/components/service/ServiceMockup'
import type { serviceOptions } from '@/lib/lead-options'

/**
 * Content model for every service / AI-security landing page.
 * Section order follows spec 11.2:
 * hero → what it is → why it matters → what I test → methodology → tools →
 * deliverables → timeline → engagement models → related compliance →
 * case study → FAQ → CTA. Every string is page-specific (no shared filler).
 */

export type Para = string

export type ServiceContent = {
  path: string
  /** Primary keyword (one per page, see SEO_KEYWORD_MAP.md) */
  keyword: string
  /** Schema.org serviceType */
  serviceType: string
  category: 'Penetration testing' | 'Security assessment' | 'Security leadership' | 'AI security'
  crumbs: Crumb[]
  /** Short label used in cards, related links and OG category */
  shortName: string
  meta: { title: string; description: string; ogTitle?: string }
  /** Label for the context-aware CTA, e.g. "Get your API pentest quote" */
  ctaLabel: string
  /** Value preselected in the contact form */
  contactService: (typeof serviceOptions)[number]

  hero: {
    eyebrow: string
    /** Rendered as the H1; must contain the primary keyword */
    title: string
    /** Part of the title to render in red (must be a substring of title) */
    highlight?: string
    /** First paragraph; keyword within the first 100 words */
    intro: Para
    facts: { label: string; value: string }[]
    illustration: IllustrationKey
    illustrationAlt: string
  }

  overview: { title: string; body: Para[]; glance: { label: string; value: string }[] }

  risks: { title: string; intro: Para; items: { title: string; body: Para }[] }

  checklist: { title: string; intro: Para; groups: { title: string; items: string[] }[] }

  methodology: {
    title: string
    intro: Para
    steps: { title: string; body: Para }[]
    standards: { name: string; note: string; href?: string }[]
  }

  tools: { intro: Para; items: { name: string; use: string }[]; note?: Para }

  deliverables: {
    title: string
    intro: Para
    items: { title: string; body: Para }[]
    mockup: MockupSpec
    mockupCaption: string
  }

  timeline: { title: string; intro: Para; phases: { when: string; title: string; body: Para }[] }

  engagement: { intro: Para; models: { name: string; bestFor: string; body: Para }[] }

  compliance: { intro: Para; items: { name: string; href?: string; how: string }[] }

  /** Child pages, rendered as a card grid on hub pages */
  children?: { title: string; href: string; body: string }[]

  /** Interactive / extra blocks inserted after "what I test" */
  extras?: (
    'owasp-grid' | 'playground' | 'network-compare' | 'ai-architecture' | 'ai-expertise' | 'red-team-toolkit'
  )[]

  /** Attack scenarios: realistic chains I run, each step short, mapped to framework IDs */
  scenarios?: { title: string; setup: string; steps: string[]; impact: string; ids: string[] }[]

  caseStudy?: { title: string; slug: string; industry: string; summary: string; result: string }

  faqs: { question: string; answer: string }[]

  related: {
    services: string[]
    industries?: { name: string; href: string }[]
    posts: { title: string; href: string }[]
  }

  cta: { title: string; highlight: string; suffix?: string; description: string }
}
