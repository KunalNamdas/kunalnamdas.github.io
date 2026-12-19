import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/seo'
import { getPosts } from '@/lib/blog'
import { blogCategories, getCategory } from '@/data/blog'
import { BlogHeader } from '@/components/blog/BlogHeader'
import { CategoryNav } from '@/components/blog/CategoryNav'
import { PostCard } from '@/components/blog/PostCard'
import { Band, H2 } from '@/components/landing/blocks'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl } from '@/lib/utils'

export const dynamicParams = false

export function generateStaticParams() {
  return blogCategories.map((c) => ({ category: c.slug }))
}

type Props = { params: Promise<{ category: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).category)
  if (!c) return {}
  const path = `/blog/category/${c.slug}`
  return pageMetadata({ title: c.seoTitle, description: c.description, path, ogImage: `/og${path}.png` })
}

export default async function Page({ params }: Props) {
  const c = getCategory((await params).category)
  if (!c) notFound()
  const posts = (await getPosts()).filter((p) => p.category === c.slug)
  const path = `/blog/category/${c.slug}`
  return (
    <>
      <BlogHeader
        crumbs={[
          { name: 'Blog', path: '/blog' },
          { name: c.name, path },
        ]}
        eyebrow={`Blog · ${c.name}`}
        title={c.h1}
        intro={c.intro}
      >
        <CategoryNav current={c.slug} />
      </BlogHeader>
      <Band id="posts" alt>
        <H2 id="posts" eyebrow={`${posts.length} ${posts.length === 1 ? 'post' : 'posts'}`}>
          {`Posts in ${c.name}`}
        </H2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </Band>
      <FaqSection faqs={c.faqs} title={`${c.name}: FAQs`} />
      <FinalCta />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: c.h1,
          description: c.description,
          url: absoluteUrl(path),
          isPartOf: { '@id': absoluteUrl('/blog#blog') },
          hasPart: posts.map((p) => ({
            '@type': 'BlogPosting',
            headline: p.title,
            url: absoluteUrl(`/blog/${p.slug}`),
          })),
        }}
      />
    </>
  )
}
