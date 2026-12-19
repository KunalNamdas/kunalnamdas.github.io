import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/seo'
import { getPosts } from '@/lib/blog'
import { authors, getAuthor } from '@/data/blog'
import { BlogHeader } from '@/components/blog/BlogHeader'
import { AuthorBox } from '@/components/blog/AuthorBox'
import { PostCard } from '@/components/blog/PostCard'
import { Band, H2 } from '@/components/landing/blocks'
import { JsonLd } from '@/components/seo/JsonLd'
import { ORG_ID } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

export const dynamicParams = false

export function generateStaticParams() {
  return authors.map((a) => ({ author: a.slug }))
}

type Props = { params: Promise<{ author: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getAuthor((await params).author)
  if (!a) return {}
  const base = `Every post by ${a.name}: AI and LLM security, prompt injection, red teaming, Active Directory, penetration testing and cloud guides, with cited sources.`
  const description = base.length > 160 ? `${base.slice(0, 157).trimEnd()}...` : base
  return pageMetadata({
    title: `${a.name}: Author Profile | Kunal Namdas`.slice(0, 60),
    description,
    path: `/blog/authors/${a.slug}`,
    ogImage: '/og/blog.png',
  })
}

export default async function Page({ params }: Props) {
  const a = getAuthor((await params).author)
  if (!a) notFound()
  const posts = (await getPosts()).filter((p) => p.author === a.slug || p.reviewer === a.slug)
  const path = `/blog/authors/${a.slug}`
  return (
    <>
      <BlogHeader
        crumbs={[
          { name: 'Blog', path: '/blog' },
          { name: a.name, path },
        ]}
        eyebrow="Author"
        title={a.name}
        intro={a.role}
      >
        <div className="max-w-3xl">
          <AuthorBox author={a} label="About" />
        </div>
      </BlogHeader>
      <Band id="posts" alt>
        <H2 id="posts" eyebrow={`${posts.length} ${posts.length === 1 ? 'post' : 'posts'}`}>
          {`Posts by ${a.name}`}
        </H2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </Band>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: absoluteUrl(path),
          mainEntity:
            a.kind === 'person'
              ? {
                  '@type': 'Person',
                  '@id': ORG_ID,
                  name: a.name,
                  jobTitle: a.role,
                  description: a.bio,
                  ...(a.linkedin && { sameAs: [a.linkedin] }),
                  ...(a.certifications.length && {
                    hasCredential: a.certifications.map((c) => ({
                      '@type': 'EducationalOccupationalCredential',
                      name: c,
                    })),
                  }),
                }
              : { '@id': ORG_ID },
        }}
      />
    </>
  )
}
