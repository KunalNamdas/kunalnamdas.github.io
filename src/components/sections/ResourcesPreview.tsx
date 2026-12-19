import { SectionHeading } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { PostCard } from '@/components/blog/PostCard'
import { getPosts } from '@/lib/blog'

/** Section 8.16: the latest 3 blog posts plus the sample-report CTA. */
export async function ResourcesPreview() {
  const posts = (await getPosts()).slice(0, 3)
  return (
    <section aria-labelledby="resources-title" className="relative py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="From the blog"
            title={<span id="resources-title">Field-tested security writing</span>}
          />
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button href="/resources/sample-security-report" variant="ghost">
              See a sample report
            </Button>
            <Button href="/blog" variant="ghost">
              All posts
            </Button>
          </div>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
