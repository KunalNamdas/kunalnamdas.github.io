import { z } from 'zod'

/**
 * Typed "frontmatter" for MDX content. Each MDX file exports `meta`
 * (@next/mdx supports ESM exports, not YAML frontmatter); the loaders in
 * src/lib/content.ts validate it with these schemas at build time, so a typo
 * fails the build instead of shipping.
 */

export const caseIndustries = ['Fintech', 'Healthcare', 'SaaS', 'Manufacturing', 'E-commerce', 'EdTech'] as const
export const caseServices = ['API pentest', 'Web app pentest', 'Cloud security', 'Network pentest', 'AI / LLM security', 'Compliance readiness'] as const
export const severities = ['critical', 'high', 'medium', 'low', 'info'] as const

const seoTitle = z.string().max(60)
const seoDescription = z.string().min(140).max(160)
const link = z.object({ href: z.string().startsWith('/'), label: z.string() })

export const caseStudyMetaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  /** Phrase used for the H1 highlight; must appear in title */
  highlight: z.string().optional(),
  seoTitle,
  description: seoDescription,
  /** Primary keyword (one per page; see SEO_KEYWORD_MAP.md) */
  keyword: z.string(),
  industry: z.enum(caseIndustries),
  services: z.array(z.enum(caseServices)).min(1),
  /** ISO date of the last content change */
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  summary: z.string(),
  result: z.string(),
  client: z.object({ profile: z.string(), size: z.string(), region: z.string() }),
  challenge: z.string(),
  scope: z.array(z.string()).min(2),
  duration: z.string(),
  chainTitle: z.string(),
  chain: z
    .array(
      z.object({
        phase: z.string(),
        title: z.string(),
        detail: z.string(),
        /** Optional one-line evidence, rendered as monospace */
        evidence: z.string().optional(),
      }),
    )
    .min(3),
  findings: z.array(z.object({ title: z.string(), severity: z.enum(severities) })).min(3),
  retest: z.string(),
  outcomes: z.array(z.string()).min(2),
  related: z.array(link).min(2),
})

export type CaseStudyMeta = z.infer<typeof caseStudyMetaSchema>

export const fieldNoteMetaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  highlight: z.string().optional(),
  seoTitle,
  description: seoDescription,
  keyword: z.string(),
  /** Date of the incident (approximate allowed, e.g. "February 2025") */
  incidentDate: z.string(),
  published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  summary: z.string(),
  tags: z.array(z.string()).min(1),
  facts: z.array(z.object({ label: z.string(), value: z.string() })).min(2),
  timeline: z.array(z.object({ date: z.string(), event: z.string() })).min(3),
  lessons: z.array(z.object({ title: z.string(), body: z.string() })).min(3),
  sources: z.array(z.object({ name: z.string(), publisher: z.string(), href: z.url(), date: z.string() })).min(3),
  related: z.array(link).min(2),
})

export type FieldNoteMeta = z.infer<typeof fieldNoteMetaSchema>

/** Blog categories (slugs); names, icons and SEO copy live in src/data/blog.ts. */
export const blogCategorySlugs = ['vapt-pentesting', 'ai-security', 'compliance', 'cloud-security', 'buyer-guides'] as const

export const blogPostMetaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  highlight: z.string().optional(),
  seoTitle,
  description: seoDescription,
  keyword: z.string(),
  category: z.enum(blogCategorySlugs),
  tags: z.array(z.string()).min(2).max(6),
  /** Author slug from src/data/blog.ts (a real team member, or the team fallback) */
  author: z.string().default('zenforce-team'),
  /** "Reviewed by" line: only a real team member's slug, never invented */
  reviewer: z.string().optional(),
  published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** Intro under the H1; must contain the keyword (first 100 words) */
  summary: z.string(),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).min(3),
  sources: z.array(z.object({ name: z.string(), publisher: z.string(), href: z.url() })).min(3),
  /** Service pages this post links to (spec: every post links to 2+ services) */
  services: z.array(link).min(2),
})

export type BlogPostMeta = z.infer<typeof blogPostMetaSchema>
