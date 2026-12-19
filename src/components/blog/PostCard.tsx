import Image from 'next/image'
import Link from '@/components/ui/SiteLink'
import { getCategory } from '@/data/blog'
import { formatDate, type PostSummary } from '@/lib/blog'
import { cn } from '@/lib/utils'

/** Blog listing card: generated cover, category, title, excerpt and reading time. */
export function PostCard({
  post,
  featured = false,
  headingLevel = 'h3',
}: {
  post: PostSummary
  featured?: boolean
  headingLevel?: 'h2' | 'h3'
}) {
  const c = getCategory(post.category)!
  const H = headingLevel
  return (
    <article
      className={cn(
        'group border-line bg-bg-1 hover:border-line-strong relative flex h-full flex-col overflow-hidden rounded-2xl border transition-colors',
        featured && 'lg:flex-row',
      )}
    >
      <div
        className={cn(
          'border-line bg-bg-0 relative aspect-[1200/630] w-full shrink-0 overflow-hidden border-b',
          featured && 'lg:aspect-auto lg:w-[55%] lg:border-r lg:border-b-0',
        )}
      >
        <Image
          src={`/og/blog/${post.slug}.png`}
          alt={`Cover image: ${post.title}`}
          fill
          sizes={
            featured
              ? '(min-width: 1024px) 640px, 100vw'
              : '(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw'
          }
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-[0.65rem] tracking-[0.18em] text-red-400 uppercase">{c.name}</p>
        <H
          className={cn(
            'font-display text-text-0 mt-3 font-semibold group-hover:text-red-400',
            featured ? 'text-2xl md:text-3xl' : 'text-xl',
          )}
        >
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:z-[2]">
            {post.title}
          </Link>
        </H>
        <p className={cn('text-text-1 mt-3 flex-1 text-sm leading-relaxed', !featured && 'line-clamp-3')}>
          {post.summary}
        </p>
        <p className="text-text-2 mt-5 font-mono text-[0.68rem]">
          <time dateTime={post.updated}>{formatDate(post.updated)}</time> · {post.readingMinutes} min read
        </p>
      </div>
    </article>
  )
}
