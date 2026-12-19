import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { pageMetadata } from '@/lib/seo'
import { getPosts, tagIndex } from '@/lib/blog'
import { blogCategories, tagSlug } from '@/data/blog'
import { BlogHeader } from '@/components/blog/BlogHeader'
import { CategoryNav } from '@/components/blog/CategoryNav'
import { PostCard } from '@/components/blog/PostCard'
import { Band, H2 } from '@/components/landing/blocks'
import { Icon } from '@/components/ui/Icon'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { ORG_ID } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

export const metadata: Metadata = withFeed(
  pageMetadata({
    title: 'AI Security & Red Teaming Blog | Kunal Namdas',
    description:
      'Offensive security blog by Kunal Namdas: AI and LLM security, prompt injection, red teaming and penetration testing guides, with sources you can check.',
    path: '/blog',
    ogImage: '/og/blog.png',
  }),
)

function withFeed(m: Metadata): Metadata {
  return {
    ...m,
    alternates: {
      ...m.alternates,
      types: { 'application/rss+xml': [{ url: '/blog/rss.xml', title: 'Kunal Namdas security blog' }] },
    },
  }
}

const faqs = [
  {
    question: 'Who writes the Kunal Namdas security blog?',
    answer:
      'I do: Kunal Namdas, from my own AI security, red teaming and penetration testing work. Each post lists its sources, and I update posts when a standard changes.',
  },
  {
    question: 'How often do you publish?',
    answer:
      'When there is something worth saying, with AI and LLM security first. Topics come from questions teams ask about testing, such as prompt injection, agents, RAG, Active Directory and API access control.',
  },
  {
    question: 'Can I suggest a topic?',
    answer:
      'Yes. Send it through the contact page. If it is a question many teams share, I will write about it.',
  },
]

export default async function Page() {
  const posts = await getPosts()
  const [first, ...rest] = posts
  const tags = [...tagIndex(posts).entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 18)
  return (
    <>
      <BlogHeader
        crumbs={[{ name: 'Blog', path: '/blog' }]}
        eyebrow="Blog"
        title="AI security and red teaming notes from someone who tests for a living"
        highlight="AI security and red teaming"
        intro="Notes from my offensive security work: AI and LLM security, red teaming and penetration testing, explained clearly, with sources you can check and no invented statistics."
      >
        <CategoryNav />
      </BlogHeader>

      <Band id="latest" alt>
        <H2 id="latest" eyebrow="Latest">
          Latest from the cybersecurity blog
        </H2>
        <div className="mt-10">{first && <PostCard post={first} featured />}</div>
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </Band>

      <Band id="categories">
        <H2 id="categories" eyebrow="Categories">
          Browse by topic
        </H2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {blogCategories.map((c) => {
            const n = posts.filter((p) => p.category === c.slug).length
            return (
              <li key={c.slug}>
                <Link
                  href={`/blog/category/${c.slug}`}
                  className="group border-line bg-bg-1 flex h-full flex-col rounded-2xl border p-5 transition-colors hover:border-red-500/50"
                >
                  <Icon name={c.icon} className="h-6 w-6 text-red-400" />
                  <span className="text-text-0 mt-4 font-semibold group-hover:text-red-400">{c.name}</span>
                  <span className="text-text-2 mt-1 font-mono text-[0.68rem]">
                    {n} {n === 1 ? 'post' : 'posts'}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="mt-12">
          <p className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">Popular tags</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {tags.map(([t, list]) => (
              <li key={t}>
                <Link
                  href={`/blog/tag/${tagSlug(t)}`}
                  className="border-line text-text-1 hover:border-line-strong hover:text-text-0 block rounded-full border px-3 py-1.5 text-xs"
                >
                  {t} <span className="text-text-2">({list.length})</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <FaqSection faqs={faqs} title="About the blog" />
      <FinalCta />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': absoluteUrl('/blog#blog'),
          name: 'Kunal Namdas security blog',
          url: absoluteUrl('/blog'),
          publisher: { '@id': ORG_ID },
          inLanguage: 'en-IN',
          blogPost: posts.map((p) => ({
            '@type': 'BlogPosting',
            headline: p.title,
            url: absoluteUrl(`/blog/${p.slug}`),
            datePublished: p.published,
            dateModified: p.updated,
          })),
        }}
      />
    </>
  )
}
