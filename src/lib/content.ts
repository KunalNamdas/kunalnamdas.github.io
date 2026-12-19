import type { ComponentType } from 'react'
import { caseStudyMetaSchema, fieldNoteMetaSchema, type CaseStudyMeta, type FieldNoteMeta } from '@/content/schema'

/**
 * MDX content loaders. Slugs are listed statically (Turbopack resolves the
 * template import against this folder at build time); every file's `meta`
 * export is validated with zod and must match its file name.
 */

export const caseStudySlugs = [
  'fintech-lending-api-bola',
  'healthcare-saas-s3-phi-exposure',
  'saas-soc2-type1-90-days',
  'llm-chatbot-indirect-prompt-injection',
  'aws-ci-token-to-admin',
  'pune-manufacturing-network-domain-admin',
  'ecommerce-checkout-price-manipulation',
  'edtech-dpdp-readiness',
] as const

export const fieldNoteSlugs = ['bybit-hack-safe-wallet-supply-chain', 'snowflake-customer-breaches-infostealer-credentials'] as const

type Loaded<T> = { meta: T; Body: ComponentType }

function check<T>(slug: string, parsed: { success: true; data: T & { slug: string } } | { success: false; error: { message: string } }, kind: string): T {
  if (!parsed.success) throw new Error(`[content] invalid ${kind} meta in ${slug}.mdx: ${parsed.error.message}`)
  if (parsed.data.slug !== slug) throw new Error(`[content] ${kind} ${slug}.mdx declares slug "${parsed.data.slug}"`)
  return parsed.data
}

export async function getCaseStudy(slug: string): Promise<Loaded<CaseStudyMeta> | null> {
  if (!(caseStudySlugs as readonly string[]).includes(slug)) return null
  const mod = (await import(`@/content/case-studies/${slug}.mdx`)) as { default: ComponentType; meta?: unknown }
  return { meta: check(slug, caseStudyMetaSchema.safeParse(mod.meta), 'case study'), Body: mod.default }
}

export async function getCaseStudies(): Promise<CaseStudyMeta[]> {
  const all = await Promise.all(caseStudySlugs.map((s) => getCaseStudy(s)))
  return all.map((c) => c!.meta)
}

export async function getFieldNote(slug: string): Promise<Loaded<FieldNoteMeta> | null> {
  if (!(fieldNoteSlugs as readonly string[]).includes(slug)) return null
  const mod = (await import(`@/content/field-notes/${slug}.mdx`)) as { default: ComponentType; meta?: unknown }
  return { meta: check(slug, fieldNoteMetaSchema.safeParse(mod.meta), 'field note'), Body: mod.default }
}

export async function getFieldNotes(): Promise<FieldNoteMeta[]> {
  const all = await Promise.all(fieldNoteSlugs.map((s) => getFieldNote(s)))
  return all.map((n) => n!.meta).sort((a, b) => b.published.localeCompare(a.published))
}
