import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { Toc } from '@/components/blog/Toc'
import { GridBackground } from '@/components/backgrounds/Backgrounds'
import { FaqSection } from '@/components/sections/FaqSection'
import { DevPlaceholder } from '@/components/ui/DevPlaceholder'
import { headingId } from '@/lib/heading-id'
import { site } from '@/config/site'

export type LegalSection = { title: string; body: ReactNode }

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

/** Typography for long-form policy text (descendant selectors keep the JSX plain). */
export const proseClass =
  'text-[1.02rem] leading-relaxed text-text-1 [&_a]:text-red-400 [&_a]:underline [&_a]:decoration-red-400/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-red-400 [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-text-0 [&_li]:mt-2 [&_li]:pl-1 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-text-0 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li::marker]:text-red-400 [&_code]:rounded [&_code]:bg-bg-2 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.88em] [&_code]:text-text-0'

/**
 * Policy page layout: hero, sticky contents, numbered sections, FAQ.
 * Legal wording must be reviewed by counsel before launch (dev-only reminder).
 */
export function LegalPage({
  path,
  crumbs,
  eyebrow,
  title,
  intro,
  sections,
  faqs,
  updated = site.legal.lastUpdated,
  legalReview = true,
  aside,
}: {
  path: string
  crumbs?: { name: string; path: string }[]
  eyebrow: string
  title: string
  intro: ReactNode
  sections: LegalSection[]
  faqs: { question: string; answer: string }[]
  updated?: string
  legalReview?: boolean
  aside?: ReactNode
}) {
  const items = sections.map((s) => ({ id: headingId(s.title), text: s.title, level: 2 as const }))
  return (
    <>
      <section aria-labelledby="page-title" className="relative overflow-hidden pt-[var(--header-h)]">
        <GridBackground />
        <div className="container-site relative pt-8 pb-12 md:pt-12 md:pb-16">
          <Breadcrumbs items={crumbs ?? [{ name: title, path }]} />
          <p className="mt-8 font-mono text-xs font-medium tracking-[0.18em] text-red-400 uppercase">
            {eyebrow}
          </p>
          <h1
            id="page-title"
            className="mt-4 max-w-4xl text-[2.3rem] leading-[1.05] font-bold tracking-[-0.025em] sm:text-5xl lg:text-6xl"
          >
            {title}
          </h1>
          <div className="text-text-1 mt-6 max-w-3xl text-base leading-relaxed md:text-lg">{intro}</div>
          <p className="text-text-2 mt-6 font-mono text-xs">
            Last updated: <time dateTime={updated}>{fmt(updated)}</time>
          </p>
          {legalReview && (
            <DevPlaceholder
              label="LEGAL REVIEW: have counsel check this page before launch"
              className="mt-6"
            />
          )}
        </div>
      </section>

      <section aria-label={title} className="border-line border-t py-14 md:py-20">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="Contents"
              className="sticky top-[calc(var(--header-h)+2rem)] max-h-[calc(100vh-var(--header-h)-4rem)] overflow-y-auto pr-2"
            >
              <p className="text-text-2 mb-4 font-mono text-[0.65rem] tracking-[0.2em] uppercase">Contents</p>
              <Toc items={items} />
            </nav>
          </aside>
          <div className="min-w-0 lg:col-span-8 lg:col-start-5">
            <details className="border-line bg-bg-1 mb-10 rounded-xl border lg:hidden">
              <summary className="text-text-1 cursor-pointer px-5 py-4 font-mono text-xs tracking-[0.15em] uppercase">
                Contents ({items.length})
              </summary>
              <nav aria-label="Contents (mobile)" className="px-5 pb-5">
                <Toc items={items} />
              </nav>
            </details>
            <div className="max-w-[46rem]">
              {sections.map((s, i) => (
                <section key={s.title} aria-labelledby={items[i]!.id} className="mt-14 first:mt-0">
                  <h2 id={items[i]!.id} className="text-text-0 scroll-mt-32 text-2xl font-bold md:text-3xl">
                    <span className="mr-3 font-mono text-base text-red-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s.title}
                  </h2>
                  <div className={proseClass}>{s.body}</div>
                </section>
              ))}
              {aside}
            </div>
          </div>
        </div>
      </section>
      <FaqSection faqs={faqs} title="Common questions" />
    </>
  )
}
