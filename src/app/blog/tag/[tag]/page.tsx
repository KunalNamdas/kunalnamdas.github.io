import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/seo'
import { getPosts, tagIndex } from '@/lib/blog'
import { tagSlug } from '@/data/blog'
import { BlogHeader } from '@/components/blog/BlogHeader'
import { CategoryNav } from '@/components/blog/CategoryNav'
import { PostCard } from '@/components/blog/PostCard'
import { Band, H2 } from '@/components/landing/blocks'

/** Tag archives help navigation but are thin by nature: noindex, follow, and left out of sitemaps. */
export const dynamicParams = false

async function tags() {
  return [...tagIndex(await getPosts()).entries()].map(([name, posts]) => ({ name, slug: tagSlug(name), posts }))
}

export async function generateStaticParams() {
  return (await tags()).map((t) => ({ tag: t.slug }))
}

type Props = { params: Promise<{ tag: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).tag
  const t = (await tags()).find((x) => x.slug === slug)
  if (!t) return {}
  return pageMetadata({
    title: `${t.name}: Posts Tagged on the Blog | Zenforce`.slice(0, 60),
    description: `Every Zenforce blog post tagged “${t.name}”: practical security guides with cited sources on testing, AI security, cloud and compliance for Indian teams.`.slice(0, 160),
    path: `/blog/tag/${t.slug}`,
    noindex: true,
    follow: true,
    ogImage: '/og/blog',
  })
}

export default async function Page({ params }: Props) {
  const slug = (await params).tag
  const t = (await tags()).find((x) => x.slug === slug)
  if (!t) notFound()
  return (
    <>
      <BlogHeader
        crumbs={[
          { name: 'Blog', path: '/blog' },
          { name: `Tag: ${t.name}`, path: `/blog/tag/${t.slug}` },
        ]}
        eyebrow="Blog · Tag"
        title={`Posts tagged “${t.name}”`}
        intro={`${t.posts.length} ${t.posts.length === 1 ? 'post' : 'posts'} on this topic. Browse by category for the full list.`}
      >
        <CategoryNav />
      </BlogHeader>
      <Band id="posts" alt>
        <H2 id="posts" eyebrow="Tagged">
          {t.name}
        </H2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.posts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </Band>
    </>
  )
}
