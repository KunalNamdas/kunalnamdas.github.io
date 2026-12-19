import { footerNav, legalNav, mainNav } from '@/config/nav'
import { posts } from '@/data/link-index'

/**
 * Small client-side search index for the 404 terminal: navigation labels plus
 * blog titles. Client-safe (no page content), a few kilobytes at most.
 */
export type SearchItem = { title: string; href: string; hint?: string }

const items = new Map<string, SearchItem>()
const add = (i: SearchItem) => {
  if (!i.href.startsWith('/') || i.href.includes('#') || items.has(i.href)) return
  items.set(i.href, i)
}
for (const m of mainNav) {
  add({ title: m.label, href: m.href })
  for (const g of m.groups) for (const l of g.links) add({ title: l.label, href: l.href, hint: m.label })
}
for (const g of footerNav) for (const l of g.links) add({ title: l.label, href: l.href, hint: g.title })
for (const p of Object.values(posts)) add({ title: p.title, href: p.href, hint: 'Blog' })
for (const l of legalNav) add({ title: l.label, href: l.href, hint: 'Legal' })
add({ title: 'Pricing and engagement models', href: '/pricing', hint: 'Company' })
add({ title: 'Contact and quote request', href: '/contact', hint: 'Company' })

export const searchIndex = [...items.values()]

export function searchSite(query: string, limit = 7): SearchItem[] {
  const terms = query.toLowerCase().split(/[\s/_-]+/).filter((t) => t.length > 1)
  if (!terms.length) return []
  return searchIndex
    .map((i) => {
      const hay = `${i.title} ${i.href} ${i.hint ?? ''}`.toLowerCase()
      const hits = terms.filter((t) => hay.includes(t)).length
      const title = terms.filter((t) => i.title.toLowerCase().includes(t)).length
      return { i, score: hits * 2 + title - i.href.split('/').length * 0.05 }
    })
    .filter((r) => r.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.i)
}
