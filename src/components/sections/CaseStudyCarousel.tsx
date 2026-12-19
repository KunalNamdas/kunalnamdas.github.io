'use client'

import Link from '@/components/ui/SiteLink'
import { useRef } from 'react'
import { featuredCases, type CaseTeaser } from '@/data/home'
import { Eyebrow } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'

const sevColors = {
  critical: 'var(--sev-critical)',
  high: 'var(--sev-high)',
  medium: 'var(--sev-medium)',
  low: 'var(--sev-low)',
} as const

function SeverityBars({ s }: { s: CaseTeaser['severity'] }) {
  const max = Math.max(...Object.values(s))
  return (
    <div
      className="space-y-1.5"
      aria-label={`Findings: ${s.critical} critical, ${s.high} high, ${s.medium} medium, ${s.low} low`}
      role="img"
    >
      {(Object.keys(s) as (keyof typeof s)[]).map((k) => (
        <div key={k} className="flex items-center gap-2">
          <span className="text-text-2 w-14 font-mono text-[0.62rem] uppercase">{k}</span>
          <div className="bg-bg-3 h-1.5 flex-1 overflow-hidden rounded-full">
            <div
              className="h-full origin-left rounded-full transition-transform duration-1000 ease-out"
              style={{ width: `${(s[k] / max) * 100}%`, background: sevColors[k] }}
            />
          </div>
          <span className="text-text-1 w-4 text-right font-mono text-[0.68rem]">{s[k]}</span>
        </div>
      ))}
    </div>
  )
}

/** Section 8.12: featured case studies (illustrative, clearly labelled) in a scroll-snap carousel. */
export function CaseStudyCarousel() {
  const track = useRef<HTMLUListElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 16), behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="cases-title" className="relative py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Case studies</Eyebrow>
            <h2 id="cases-title" className="mt-4 max-w-2xl text-3xl font-bold md:text-5xl">
              What I find, and how it gets fixed
            </h2>
            <p className="text-text-2 mt-4 max-w-2xl text-sm">
              Illustrative engagements, anonymised and representative of typical findings. Not attributable to
              any specific client.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous case study"
              className="border-line text-text-0 grid h-11 w-11 place-items-center rounded-full border hover:border-red-400/60"
            >
              <Icon name="arrow" className="h-4 w-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next case study"
              className="border-line text-text-0 grid h-11 w-11 place-items-center rounded-full border hover:border-red-400/60"
            >
              <Icon name="arrow" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={track}
        className="mt-10 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-4 md:scroll-px-8 md:px-8 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent-horizontal
      >
        {featuredCases.map((c) => (
          <li key={c.slug} className="w-[85vw] max-w-[26rem] shrink-0 snap-start sm:w-[24rem]">
            <article className="group border-line bg-bg-2/80 relative flex h-full flex-col rounded-2xl border p-6 transition-colors hover:border-red-500/40">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{c.industry}</Badge>
                <Badge>{c.service}</Badge>
              </div>
              <h3 className="mt-5 text-xl font-semibold">
                <Link
                  href={`/case-studies/${c.slug}`}
                  className="after:absolute after:inset-0 after:rounded-2xl"
                >
                  {c.title}
                </Link>
              </h3>
              <p className="text-text-1 mt-3 flex-1 text-sm leading-relaxed">{c.summary}</p>
              <div className="border-line bg-bg-1 mt-6 rounded-xl border p-4">
                <SeverityBars s={c.severity} />
              </div>
              <p className="text-text-0 mt-4 flex items-start gap-2 text-sm">
                <Icon name="check" className="text-success mt-0.5 h-4 w-4" /> {c.outcome}
              </p>
              <p className="text-text-2 mt-4 font-mono text-[0.6rem] tracking-wider uppercase">
                Illustrative engagement · anonymised
              </p>
            </article>
          </li>
        ))}
        <li className="w-[70vw] max-w-[20rem] shrink-0 snap-start sm:w-[18rem]">
          <Link
            href="/case-studies"
            className="border-line-strong flex h-full min-h-60 flex-col justify-between rounded-2xl border border-dashed p-6 transition-colors hover:border-red-400/60"
          >
            <span className="text-text-2 font-mono text-xs tracking-[0.2em] uppercase">8 case studies</span>
            <span className="font-display text-text-0 flex items-center gap-2 text-xl font-semibold">
              View all <Icon name="arrow" className="h-5 w-5" />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  )
}
