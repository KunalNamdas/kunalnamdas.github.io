import { reviews, reviewsFor, ratedReviews, sourceLabel, type Review, type ReviewArea } from '@/data/reviews'
import { SectionHeading } from '@/components/ui/Section'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { MediaThumbs } from '@/components/ui/MediaThumbs'
import { VideoTestimonial } from '@/components/sections/VideoTestimonial'

function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span aria-hidden className="tracking-[0.15em] text-red-400">
        {'★'.repeat(Math.round(rating))}
      </span>
      <span className="text-text-1 font-mono text-xs">{rating.toFixed(1)}</span>
      <span className="sr-only">{rating} out of 5 stars</span>
    </span>
  )
}

function ReviewCard({ r, big = false }: { r: Review; big?: boolean }) {
  return (
    <SpotlightCard className="border-line bg-bg-0 h-full rounded-2xl border">
      <figure className={cn('flex h-full flex-col p-6', big && 'md:p-9')}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {r.rating != null ? (
            <Stars rating={r.rating} />
          ) : (
            <span className="font-mono text-[0.65rem] tracking-[0.18em] text-red-400 uppercase">
              Client words
            </span>
          )}
          {r.when && <span className="text-text-2 font-mono text-[0.65rem] tracking-wide">{r.when}</span>}
        </div>
        <span
          aria-hidden
          className={cn(
            'font-display mt-5 block leading-none text-red-500/70',
            big ? 'text-6xl' : 'text-4xl',
          )}
        >
          “
        </span>
        <blockquote
          className={cn(
            'text-text-0 -mt-2 flex-1 leading-relaxed',
            big ? 'text-lg md:text-2xl md:leading-snug' : 'text-[0.95rem]',
          )}
        >
          {r.quote}
        </blockquote>
        {r.tags && big && (
          <ul aria-label="Skills the client endorsed" className="mt-6 flex flex-wrap gap-2">
            {r.tags.map((t) => (
              <li key={t} className="border-line text-text-1 rounded-full border px-3 py-1 text-xs">
                {t}
              </li>
            ))}
          </ul>
        )}
        <figcaption className="border-line mt-6 border-t pt-4">
          <p className="text-text-0 text-sm font-semibold">{r.project}</p>
          <p className="text-text-2 mt-1 text-xs">
            {r.client} · {sourceLabel[r.source]}
          </p>
          {r.image && (
            <a
              href={r.image.src}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-block text-xs text-red-400 hover:underline"
            >
              See the original ↗
            </a>
          )}
        </figcaption>
      </figure>
    </SpotlightCard>
  )
}

/**
 * Client reviews. Full: featured quote + grid (home, about). Compact: three reviews
 * matched to a service area (service pages). Words are the clients' own (data/reviews.ts).
 */
export function ClientReviews({
  areas,
  compact = false,
  title,
}: {
  areas?: ReviewArea[]
  compact?: boolean
  title?: string
}) {
  const rated = ratedReviews.length
  const description = `${rated} rated reviews, all five stars, plus thank-you notes from clients. Quoted word for word; clients stay anonymous because their reviews and emails were private to them.`

  if (compact) {
    const list = reviewsFor(areas ?? [], 3)
    return (
      <section aria-labelledby="reviews-title" className="cv-auto border-line border-t py-20 md:py-24">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Client reviews"
              title={<span id="reviews-title">{title ?? 'What clients say after the report'}</span>}
            />
            <Stars rating={5} className="border-line shrink-0 rounded-full border px-4 py-2" />
          </div>
          <Stagger className="mt-10 grid gap-4 md:grid-cols-3">
            {list.map((r) => (
              <StaggerItem key={r.project} className="h-full">
                <ReviewCard r={r} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    )
  }

  const featured = reviews.find((r) => r.featured) ?? reviews[0]!
  const rest = reviews.filter((r) => r !== featured)
  const originals = reviews.flatMap((r) => (r.image ? [r.image] : []))
  return (
    <section aria-labelledby="reviews-title" className="border-line relative border-t py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Client reviews"
            title={<span id="reviews-title">{title ?? 'Clients hire me again'}</span>}
            description={description}
          />
          <div className="border-line bg-bg-1 flex shrink-0 items-center gap-4 rounded-2xl border px-5 py-4">
            <span className="font-display text-text-0 text-4xl font-bold">5.0</span>
            <span className="text-text-2 text-xs leading-snug">
              <span aria-hidden className="block text-base tracking-[0.15em] text-red-400">
                ★★★★★
              </span>
              across {rated} rated client reviews
            </span>
          </div>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-5">
          <VideoTestimonial className="lg:col-span-3" />
          <div className="lg:col-span-2">
            <ReviewCard r={featured} />
          </div>
        </div>
        <Stagger className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((r) => (
            <StaggerItem key={r.project} className="h-full">
              <ReviewCard r={r} />
            </StaggerItem>
          ))}
        </Stagger>

        {originals.length > 0 && (
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
              <h3 className="text-text-0 text-2xl font-semibold">The originals, as clients sent them</h3>
              <p className="text-text-2 text-sm">
                Client names, email addresses and domains are blurred. Click to see full size.
              </p>
            </div>
            <div className="mt-6 columns-1 gap-4 md:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
              {originals.map((img) => (
                <MediaThumbs key={img.src} images={[img]} aspect="" fit="contain" />
              ))}
            </div>
          </div>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/contact" size="lg" arrow data-event="cta_click">
            Start your security review
          </Button>
          <Button href="/case-studies" size="lg" variant="ghost">
            See how engagements run
          </Button>
        </div>
      </div>
    </section>
  )
}
