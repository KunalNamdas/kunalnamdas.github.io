import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Link from '@/components/ui/SiteLink'
import { pageMetadata } from '@/lib/seo'
import { formatDate, getPost, getPosts, relatedPosts } from '@/lib/blog'
import { blogSlugs, getAuthor, getCategory, tagSlug } from '@/data/blog'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { Title } from '@/components/landing/blocks'
import { Toc } from '@/components/blog/Toc'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { AuthorBox } from '@/components/blog/AuthorBox'
import { PostCard } from '@/components/blog/PostCard'
import { Icon } from '@/components/ui/Icon'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { ORG_ID } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

export const dynamicParams = false

export function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPost((await params).slug)
  if (!p) return {}
  const path = `/blog/${p.meta.slug}`
  const base = pageMetadata({
    title: p.meta.seoTitle,
    description: p.meta.description,
    path,
    ogType: 'article',
    ogImage: `/og${path}.png`,
  })
  const author = getAuthor(p.meta.author)!
  return {
    ...base,
    authors: [{ name: author.name, url: absoluteUrl(`/blog/authors/${author.slug}`) }],
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: p.meta.published,
      modifiedTime: p.meta.updated,
      section: getCategory(p.meta.category)?.name,
      tags: p.meta.tags,
    },
  }
}

export default async function Page({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  const { meta, toc, Body } = post
  const category = getCategory(meta.category)!
  const author = getAuthor(meta.author)!
  const reviewer = meta.reviewer ? getAuthor(meta.reviewer) : undefined
  const related = relatedPosts(meta, await getPosts())
  const path = `/blog/${meta.slug}`
  const url = absoluteUrl(path)
  const tocItems = toc.filter((t) => t.level === 2)

  return (
    <>
      <section aria-labelledby="page-title" className="relative overflow-hidden pt-[var(--header-h)]">
        <GridBackground />
        <RedGlow className="top-0 right-[-20%] h-[36rem] w-[36rem]" intensity={0.22} />
        <div className="container-site relative grid grid-cols-1 items-center gap-10 pt-8 pb-12 md:pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-16">
          <div className="min-w-0 lg:col-span-7">
            <Breadcrumbs
              items={[
                { name: 'Blog', path: '/blog' },
                { name: category.name, path: `/blog/category/${category.slug}` },
                { name: meta.title.split(':')[0] ?? meta.title, path },
              ]}
            />
            <Link
              href={`/blog/category/${category.slug}`}
              className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-red-400 uppercase hover:text-red-300"
            >
              <Icon name={category.icon} className="h-4 w-4" />
              {category.name}
            </Link>
            <h1
              id="page-title"
              className="mt-4 text-[2.1rem] leading-[1.08] font-bold tracking-[-0.025em] sm:text-[2.75rem] lg:text-[3.1rem]"
            >
              <Title title={meta.title} highlight={meta.highlight} />
            </h1>
            <p className="text-text-1 mt-6 max-w-2xl text-base leading-relaxed md:text-lg">{meta.summary}</p>
            <dl className="border-line mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t pt-6 text-sm">
              <div>
                <dt className="text-text-2 font-mono text-[0.62rem] tracking-[0.18em] uppercase">
                  Written by
                </dt>
                <dd className="text-text-0 mt-1 font-medium">
                  <Link href={`/blog/authors/${author.slug}`} className="hover:text-red-400">
                    {author.name}
                  </Link>
                </dd>
              </div>
              {reviewer && (
                <div>
                  <dt className="text-text-2 font-mono text-[0.62rem] tracking-[0.18em] uppercase">
                    Reviewed by
                  </dt>
                  <dd className="text-text-0 mt-1 font-medium">
                    <Link href={`/blog/authors/${reviewer.slug}`} className="hover:text-red-400">
                      {reviewer.name}
                      {reviewer.certifications[0] ? `, ${reviewer.certifications[0]}` : ''}
                    </Link>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-text-2 font-mono text-[0.62rem] tracking-[0.18em] uppercase">Updated</dt>
                <dd className="text-text-0 mt-1 font-medium">
                  <time dateTime={meta.updated}>{formatDate(meta.updated)}</time>
                </dd>
              </div>
              <div>
                <dt className="text-text-2 font-mono text-[0.62rem] tracking-[0.18em] uppercase">
                  Reading time
                </dt>
                <dd className="text-text-0 mt-1 font-medium">{meta.readingMinutes} min</dd>
              </div>
            </dl>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <div className="border-line bg-bg-0 relative aspect-[1200/630] overflow-hidden rounded-2xl border shadow-2xl shadow-black/40">
              <Image
                src={`/og${path}.png`}
                alt={`${meta.keyword}: cover image for “${meta.title}”`}
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Article" className="border-line border-t py-14 md:py-20">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="Table of contents"
              className="sticky top-[calc(var(--header-h)+2rem)] max-h-[calc(100vh-var(--header-h)-4rem)] overflow-y-auto pr-2"
            >
              <p className="text-text-2 mb-4 font-mono text-[0.65rem] tracking-[0.2em] uppercase">
                On this page
              </p>
              <Toc items={tocItems} />
            </nav>
          </aside>
          <div className="min-w-0 lg:col-span-8 lg:col-start-5">
            <details className="border-line bg-bg-1 mb-10 rounded-xl border lg:hidden">
              <summary className="text-text-1 cursor-pointer px-5 py-4 font-mono text-xs tracking-[0.15em] uppercase">
                On this page ({tocItems.length})
              </summary>
              <nav aria-label="Table of contents (mobile)" className="px-5 pb-5">
                <Toc items={tocItems} />
              </nav>
            </details>
            <article className="max-w-[46rem]">
              <Body />
            </article>

            <div className="mt-14 max-w-[46rem] space-y-10">
              <section aria-labelledby="sources-title">
                <h2 id="sources-title" className="text-text-0 text-xl font-bold">
                  Sources
                </h2>
                <p className="text-text-2 mt-2 text-sm">
                  Checked when this post was last updated ({formatDate(meta.updated)}). Standards and
                  regulations change; confirm current versions at the source.
                </p>
                <ol className="mt-5 space-y-2.5">
                  {meta.sources.map((s, i) => (
                    <li key={s.href} className="flex gap-3 text-sm">
                      <span className="text-text-2 font-mono text-xs">[{i + 1}]</span>
                      <span className="min-w-0">
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-0 underline decoration-red-400/40 underline-offset-2 hover:text-red-400"
                        >
                          {s.name}
                        </a>
                        <span className="text-text-2"> · {s.publisher}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              <section
                aria-labelledby="services-title"
                className="border-line bg-bg-1 rounded-2xl border p-6 md:p-7"
              >
                <h2
                  id="services-title"
                  className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase"
                >
                  Related services
                </h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {meta.services.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="group text-text-0 flex items-center gap-2 text-sm font-medium hover:text-red-400"
                      >
                        <Icon
                          name="arrow"
                          className="h-4 w-4 shrink-0 text-red-400 transition-transform group-hover:translate-x-0.5"
                        />
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="border-line flex flex-col gap-5 border-y py-6 sm:flex-row sm:items-center sm:justify-between">
                <ShareButtons url={url} title={meta.title} />
              </div>

              <ul className="flex flex-wrap gap-2" aria-label="Tags">
                {meta.tags.map((t) => (
                  <li key={t}>
                    <Link
                      href={`/blog/tag/${tagSlug(t)}`}
                      className="border-line text-text-1 hover:border-line-strong hover:text-text-0 block rounded-full border px-3 py-1.5 font-mono text-[0.68rem]"
                    >
                      #{t}
                    </Link>
                  </li>
                ))}
              </ul>

              <AuthorBox author={author} />
              {reviewer && <AuthorBox author={reviewer} label="Reviewed by" />}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-line bg-bg-1/40 border-t py-20 md:py-24">
          <div className="container-site">
            <p className="font-mono text-xs tracking-[0.18em] text-red-400 uppercase">Keep reading</p>
            <h2 id="related-title" className="mt-3 text-3xl font-bold md:text-4xl">
              Related posts
            </h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FaqSection
        faqs={meta.faqs}
        title={`${meta.keyword.charAt(0).toUpperCase()}${meta.keyword.slice(1)}: FAQs`}
      />
      <FinalCta />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          '@id': `${url}#article`,
          headline: meta.title,
          description: meta.description,
          image: absoluteUrl(`/og${path}.png`),
          url,
          mainEntityOfPage: url,
          datePublished: meta.published,
          dateModified: meta.updated,
          inLanguage: 'en-IN',
          articleSection: category.name,
          keywords: [meta.keyword, ...meta.tags].join(', '),
          wordCount: meta.words,
          isPartOf: { '@id': absoluteUrl('/blog#blog') },
          author:
            author.kind === 'person'
              ? {
                  '@type': 'Person',
                  name: author.name,
                  jobTitle: author.role,
                  url: absoluteUrl(`/blog/authors/${author.slug}`),
                  ...(author.linkedin && { sameAs: [author.linkedin] }),
                }
              : { '@id': ORG_ID },
          ...(reviewer?.kind === 'person' && {
            reviewedBy: {
              '@type': 'Person',
              name: reviewer.name,
              url: absoluteUrl(`/blog/authors/${reviewer.slug}`),
            },
          }),
          publisher: { '@id': ORG_ID },
          citation: meta.sources.map((s) => ({
            '@type': 'CreativeWork',
            name: s.name,
            url: s.href,
            publisher: s.publisher,
          })),
        }}
      />
    </>
  )
}
