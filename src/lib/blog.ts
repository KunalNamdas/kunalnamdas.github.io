import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { ComponentType } from 'react'
import { blogPostMetaSchema, type BlogPostMeta } from '@/content/schema'
import { blogSlugs, getAuthor } from '@/data/blog'
import { headingId } from '@/lib/heading-id'

/**
 * Blog loader (server only: reads MDX source for the TOC and reading time).
 * Every post's `meta` is validated with zod at build time, and its author,
 * reviewer and slug are checked, so a typo fails the build.
 */

export type TocItem = { id: string; text: string; level: 2 | 3 }
export type PostSummary = BlogPostMeta & { readingMinutes: number; words: number }
export type Post = { meta: PostSummary; toc: TocItem[]; Body: ComponentType }

const WPM = 220

function analyse(slug: string) {
  const src = readFileSync(join(process.cwd(), 'src/content/blog', `${slug}.mdx`), 'utf8')
  // Body only: drop the `export const meta = {...}` block and import lines.
  const body = src.replace(/^export const meta[\s\S]*?\n}\n/m, '').replace(/^import .*$/gm, '')
  const toc: TocItem[] = []
  for (const m of body.matchAll(/^(##|###) (.+)$/gm)) {
    const text = (m[2] ?? '').trim()
    toc.push({ id: headingId(text), text, level: m[1] === '##' ? 2 : 3 })
  }
  const prose = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`>|[\]()-]/g, ' ')
  const words = prose.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length
  return { toc, words }
}

function validate(slug: string, raw: unknown): BlogPostMeta {
  const parsed = blogPostMetaSchema.safeParse(raw)
  if (!parsed.success) throw new Error(`[blog] invalid meta in ${slug}.mdx: ${parsed.error.message}`)
  const meta = parsed.data
  if (meta.slug !== slug) throw new Error(`[blog] ${slug}.mdx declares slug "${meta.slug}"`)
  if (!getAuthor(meta.author)) throw new Error(`[blog] ${slug}.mdx: unknown author "${meta.author}"`)
  if (meta.reviewer && !getAuthor(meta.reviewer)) throw new Error(`[blog] ${slug}.mdx: unknown reviewer "${meta.reviewer}"`)
  return meta
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!(blogSlugs as readonly string[]).includes(slug)) return null
  const mod = (await import(`@/content/blog/${slug}.mdx`)) as { default: ComponentType; meta?: unknown }
  const meta = validate(slug, mod.meta)
  const { toc, words } = analyse(slug)
  return { meta: { ...meta, words, readingMinutes: Math.max(1, Math.round(words / WPM)) }, toc, Body: mod.default }
}

let cache: Promise<PostSummary[]> | undefined

/** All posts, newest first (by published date, then title). */
export function getPosts(): Promise<PostSummary[]> {
  cache ??= Promise.all(blogSlugs.map((s) => getPost(s))).then((all) =>
    all.map((p) => p!.meta).sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title)),
  )
  return cache
}

/** Up to `n` related posts: same category weighs most, then shared tags, then recency. */
export function relatedPosts(post: PostSummary, all: PostSummary[], n = 3): PostSummary[] {
  return all
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: (p.category === post.category ? 3 : 0) + p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || b.p.published.localeCompare(a.p.published))
    .slice(0, n)
    .map((x) => x.p)
}

/** Every tag in use with its posts, alphabetical. */
export function tagIndex(all: PostSummary[]): Map<string, PostSummary[]> {
  const map = new Map<string, PostSummary[]>()
  for (const p of all) for (const t of p.tags) map.set(t, [...(map.get(t) ?? []), p])
  return new Map([...map.entries()].sort((a, b) => a[0].localeCompare(b[0])))
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}
