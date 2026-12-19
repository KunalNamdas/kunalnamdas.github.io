import type { ReactNode } from 'react'
import Link from '@/components/ui/SiteLink'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Eyebrow } from '@/components/ui/Section'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import type { Crumb } from '@/lib/schema'
import { cn } from '@/lib/utils'

/**
 * Shared building blocks for compliance, industry and location pages.
 * Server components; only Reveal/Stagger/Spotlight hydrate.
 */

export type Item = { title: string; body: string }
export type Fact = { label: string; value: string }
export type Ref = { name: string; href: string }

export function Title({ title, highlight }: { title: string; highlight?: string }) {
  if (!highlight || !title.includes(highlight)) return <>{title}</>
  const [a, b] = title.split(highlight)
  return (
    <>
      {a}
      <span className="text-gradient-red">{highlight}</span>
      {b}
    </>
  )
}

export function H2({
  id,
  eyebrow,
  children,
  description,
}: {
  id: string
  eyebrow: string
  children: ReactNode
  description?: string
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-4 text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">
        {children}
      </h2>
      {description && <p className="text-text-1 mt-5 text-lg leading-relaxed">{description}</p>}
    </div>
  )
}

export function Band({
  id,
  alt,
  children,
  className,
}: {
  id: string
  alt?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn('border-line scroll-mt-32 border-t py-20 md:py-24', alt && 'bg-bg-1', className)}
    >
      <div className="container-site">{children}</div>
    </section>
  )
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  highlight,
  intro,
  facts,
  primary,
  secondary,
  visual,
}: {
  crumbs: Crumb[]
  eyebrow: string
  title: string
  highlight?: string
  intro: string
  facts: Fact[]
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
  visual: ReactNode
}) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden pt-[var(--header-h)]">
      <GridBackground />
      <RedGlow className="top-0 right-[-20%] h-[38rem] w-[38rem]" intensity={0.25} />
      <div className="container-site relative grid grid-cols-1 items-center gap-10 pt-8 pb-14 md:pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        <div className="min-w-0 lg:col-span-7">
          <Breadcrumbs items={crumbs} />
          <p className="mt-8 font-mono text-xs font-medium tracking-[0.18em] text-red-400 uppercase">
            {eyebrow}
          </p>
          <h1
            id="page-title"
            className="mt-4 text-[2.3rem] leading-[1.05] font-bold tracking-[-0.025em] sm:text-5xl lg:text-6xl"
          >
            <Title title={title} highlight={highlight} />
          </h1>
          <p className="text-text-1 mt-6 max-w-2xl text-base leading-relaxed md:text-lg">{intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={primary.href} size="lg" arrow className="w-full sm:w-auto" data-event="cta_click">
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} size="lg" variant="ghost" className="w-full sm:w-auto">
                {secondary.label}
              </Button>
            )}
          </div>
          <dl className="border-line mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-6 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-text-2 font-mono text-[0.62rem] tracking-[0.18em] uppercase">
                  {f.label}
                </dt>
                <dd className="text-text-0 mt-1.5 text-sm font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-w-0 lg:col-span-5">{visual}</div>
      </div>
    </section>
  )
}

/** Long-form prose with an optional "at a glance" aside. */
export function ProseSection({
  id,
  eyebrow,
  title,
  body,
  glance,
  alt,
}: {
  id: string
  eyebrow: string
  title: string
  body: string[]
  glance?: Fact[]
  alt?: boolean
}) {
  return (
    <Band id={id} alt={alt}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className={cn('min-w-0', glance ? 'lg:col-span-7' : 'lg:col-span-9')}>
          <H2 id={id} eyebrow={eyebrow}>
            {title}
          </H2>
          <div className="text-text-1 mt-8 space-y-5 text-[1.05rem] leading-relaxed">
            {body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        {glance && (
          <aside className="min-w-0 lg:col-span-5">
            <div className="border-line bg-bg-1 rounded-2xl border p-6 lg:sticky lg:top-32">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-red-400 uppercase">At a glance</p>
              <dl className="divide-line mt-4 divide-y">
                {glance.map((g) => (
                  <div key={g.label} className="grid grid-cols-[8.5rem_1fr] gap-3 py-3 text-sm">
                    <dt className="text-text-2">{g.label}</dt>
                    <dd className="text-text-0 min-w-0 [overflow-wrap:anywhere]">{g.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        )}
      </div>
    </Band>
  )
}

/** Numbered card grid. */
export function CardGrid({
  id,
  eyebrow,
  title,
  intro,
  items,
  alt,
  numbered = true,
  cols = 3,
}: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  items: Item[]
  alt?: boolean
  numbered?: boolean
  cols?: 2 | 3
}) {
  return (
    <Band id={id} alt={alt}>
      <H2 id={id} eyebrow={eyebrow} description={intro}>
        {title}
      </H2>
      <Stagger className={cn('mt-12 grid gap-4 md:grid-cols-2', cols === 3 && 'lg:grid-cols-3')}>
        {items.map((r, i) => (
          <StaggerItem key={r.title}>
            <div className={cn('border-line h-full rounded-2xl border p-6', alt ? 'bg-bg-0' : 'bg-bg-1')}>
              {numbered && (
                <span className="font-mono text-xs text-red-400">{String(i + 1).padStart(2, '0')}</span>
              )}
              <h3 className={cn('text-text-0 text-lg font-semibold', numbered && 'mt-3')}>{r.title}</h3>
              <p className="text-text-1 mt-2.5 text-sm leading-relaxed">{r.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Band>
  )
}

/** Readiness plan drawn as a proportional Gantt-style timeline (stacked on mobile). */
export function ReadinessTimeline({
  id,
  eyebrow = 'Readiness timeline',
  title,
  intro,
  unit,
  total,
  phases,
}: {
  id: string
  eyebrow?: string
  title: string
  intro: string
  unit: 'Day' | 'Week'
  total: number
  phases: { start: number; end: number; title: string; body: string }[]
}) {
  const ticks =
    unit === 'Day'
      ? [0, 30, 60, 90].filter((t) => t <= total)
      : Array.from({ length: Math.floor(total / 4) + 1 }, (_, i) => i * 4)
  if (ticks[ticks.length - 1] !== total) ticks.push(total)
  return (
    <Band id={id} alt>
      <H2 id={id} eyebrow={eyebrow} description={intro}>
        {title}
      </H2>
      <figure className="border-line bg-bg-0 mt-12 rounded-2xl border p-5 md:p-8">
        <div className="relative hidden md:block" aria-hidden>
          <div className="border-line relative h-6 border-b">
            {ticks.map((t) => (
              <span
                key={t}
                className={cn(
                  'text-text-2 absolute font-mono text-[0.65rem] whitespace-nowrap',
                  t === 0 ? '' : t === total ? '-translate-x-full' : '-translate-x-1/2',
                )}
                style={{ left: `${(t / total) * 100}%` }}
              >
                {unit} {t}
              </span>
            ))}
          </div>
          <div className="mt-4 space-y-2.5">
            {phases.map((p, i) => {
              const left = (p.start / total) * 100
              const width = Math.max(((p.end - p.start) / total) * 100, 6)
              // Bars too narrow for their label show it beside the bar instead of clipping it.
              const narrow = width < p.title.length * 0.9 + 3
              const labelRight = left + width < 70
              return (
                <div key={p.title} className="relative h-9">
                  <div
                    className={cn(
                      'absolute inset-y-0 flex items-center overflow-hidden rounded-lg border px-3 text-xs font-medium whitespace-nowrap',
                      i === phases.length - 1
                        ? 'border-success/50 bg-success/10 text-[#86efac]'
                        : 'text-text-0 border-red-500/40 bg-red-500/10',
                    )}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  >
                    {!narrow && p.title}
                  </div>
                  {narrow && (
                    <span
                      className="text-text-1 absolute inset-y-0 flex items-center text-xs font-medium whitespace-nowrap"
                      style={
                        labelRight
                          ? { left: `calc(${left + width}% + 0.6rem)` }
                          : { right: `calc(${100 - left}% + 0.6rem)` }
                      }
                    >
                      {p.title}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
        <ol className="grid gap-4 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {phases.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 0.05}
              className="border-line bg-bg-1 rounded-xl border p-5"
            >
              <span className="font-mono text-xs text-red-400">
                {unit}s {p.start}–{p.end}
              </span>
              <h3 className="text-text-0 mt-1.5 font-semibold">{p.title}</h3>
              <p className="text-text-1 mt-1.5 text-sm leading-relaxed">{p.body}</p>
            </Reveal>
          ))}
        </ol>
        <figcaption className="text-text-2 mt-5 text-xs">
          Typical plan. Actual duration depends on scope, existing maturity and how quickly evidence can be
          produced.
        </figcaption>
      </figure>
    </Band>
  )
}

/** Control → requirement → how VAPT evidences it. Scrolls horizontally on small screens. */
export function ControlMap({
  id,
  title,
  intro,
  rows,
  note,
  refLabel = 'Control',
}: {
  id: string
  title: string
  intro: string
  rows: { ref: string; requirement: string; evidence: string }[]
  note?: string
  refLabel?: string
}) {
  return (
    <Band id={id}>
      <H2 id={id} eyebrow="Control-to-VAPT mapping" description={intro}>
        {title}
      </H2>
      <div
        className="border-line mt-10 overflow-x-auto rounded-2xl border"
        tabIndex={0}
        role="region"
        aria-label={title}
      >
        <table className="w-full min-w-[42rem] text-left text-sm">
          <thead className="bg-bg-1 text-text-2 font-mono text-[0.68rem] tracking-[0.14em] uppercase">
            <tr>
              <th scope="col" className="w-[22%] px-5 py-4 font-medium">
                {refLabel}
              </th>
              <th scope="col" className="w-[36%] px-5 py-4 font-medium">
                What it asks for
              </th>
              <th scope="col" className="px-5 py-4 font-medium">
                How my testing evidences it
              </th>
            </tr>
          </thead>
          <tbody className="divide-line divide-y">
            {rows.map((r) => (
              <tr key={r.ref} className="align-top">
                <th scope="row" className="px-5 py-4 font-mono text-xs font-medium text-red-400">
                  {r.ref}
                </th>
                <td className="text-text-1 px-5 py-4">{r.requirement}</td>
                <td className="text-text-0 px-5 py-4">{r.evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="text-text-2 mt-5 max-w-3xl text-xs leading-relaxed">{note}</p>}
    </Band>
  )
}

/** Attack path drawn as a chain of steps ending in business impact. */
export function AttackPaths({
  id,
  title,
  intro,
  paths,
}: {
  id: string
  title: string
  intro: string
  paths: { title: string; steps: string[]; impact: string }[]
}) {
  return (
    <Band id={id} alt>
      <H2 id={id} eyebrow="Typical attack paths" description={intro}>
        {title}
      </H2>
      <div className="mt-12 space-y-5">
        {paths.map((p) => (
          <Reveal key={p.title} className="border-line bg-bg-0 rounded-2xl border p-6">
            <h3 className="font-display text-text-0 text-lg font-semibold">{p.title}</h3>
            <ol className="mt-5 flex flex-col gap-2 lg:flex-row lg:items-stretch">
              {p.steps.map((s, i) => (
                <li key={s} className="flex items-stretch gap-2 lg:flex-1">
                  <span className="border-line bg-bg-1 text-text-1 flex flex-1 items-start gap-2.5 rounded-xl border p-3.5 text-sm">
                    <span className="font-mono text-[0.68rem] text-red-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s}
                  </span>
                  <Icon name="arrow" className="text-text-2 hidden h-4 w-4 shrink-0 self-center lg:block" />
                </li>
              ))}
              <li className="text-text-0 flex items-start gap-2.5 rounded-xl border border-red-500/50 bg-red-500/10 p-3.5 text-sm font-medium lg:flex-1">
                <Icon name="target" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                {p.impact}
              </li>
            </ol>
          </Reveal>
        ))}
      </div>
    </Band>
  )
}

/** Regulation / framework list. Internal links go to our compliance pages; external ones to the official source. */
export function RegulationList({
  id,
  eyebrow = 'Regulations',
  title,
  intro,
  items,
  alt,
}: {
  id: string
  eyebrow?: string
  title: string
  intro: string
  items: { name: string; href?: string; external?: string; note: string; tag?: string }[]
  alt?: boolean
}) {
  return (
    <Band id={id} alt={alt}>
      <H2 id={id} eyebrow={eyebrow} description={intro}>
        {title}
      </H2>
      <ul className="mt-10 grid gap-3 md:grid-cols-2">
        {items.map((c) => (
          <li key={c.name} className={cn('border-line rounded-xl border p-5', alt ? 'bg-bg-0' : 'bg-bg-1')}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              {c.href ? (
                <Link
                  href={c.href}
                  className="font-display text-text-0 text-lg font-semibold hover:text-red-400"
                >
                  {c.name}
                </Link>
              ) : c.external ? (
                <a
                  href={c.external}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-text-0 text-lg font-semibold hover:text-red-400"
                >
                  {c.name} <Icon name="external" className="text-text-2 inline h-3 w-3" />
                </a>
              ) : (
                <span className="font-display text-text-0 text-lg font-semibold">{c.name}</span>
              )}
              {c.tag && (
                <span className="font-mono text-[0.62rem] tracking-[0.14em] text-red-400 uppercase">
                  {c.tag}
                </span>
              )}
            </div>
            <p className="text-text-1 mt-1.5 text-sm leading-relaxed">{c.note}</p>
          </li>
        ))}
      </ul>
    </Band>
  )
}

/** Linked cards (services, sub-pages, cities). */
export function LinkCards({
  id,
  eyebrow,
  title,
  intro,
  items,
  alt,
}: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  items: { href: string; name: string; body: string }[]
  alt?: boolean
}) {
  return (
    <Band id={id} alt={alt}>
      <H2 id={id} eyebrow={eyebrow} description={intro}>
        {title}
      </H2>
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => (
          <StaggerItem key={c.href}>
            <Link href={c.href} className="group block h-full">
              <SpotlightCard className="h-full p-6">
                <h3 className="font-display text-text-0 text-xl font-semibold group-hover:text-red-400">
                  {c.name}
                </h3>
                <p className="text-text-1 mt-3 text-sm leading-relaxed">{c.body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-red-400">
                  Learn more{' '}
                  <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </SpotlightCard>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Band>
  )
}

export function Deliverables({
  id,
  title,
  intro,
  items,
}: {
  id: string
  title: string
  intro: string
  items: Item[]
}) {
  return (
    <Band id={id}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <H2 id={id} eyebrow="Deliverables" description={intro}>
            {title}
          </H2>
          <Button href="/resources/sample-security-report" variant="link" arrow className="mt-8">
            See a sample report
          </Button>
        </div>
        <ul className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-7">
          {items.map((d) => (
            <li key={d.title} className="border-line bg-bg-1 flex gap-4 rounded-2xl border p-5">
              <Icon name="doc" className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
              <div>
                <h3 className="text-text-0 font-semibold">{d.title}</h3>
                <p className="text-text-1 mt-1 text-sm leading-relaxed">{d.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  )
}

/** Honest callout: who certifies / enforces, and what we do. */
export function IssuerNote({ children }: { children: ReactNode }) {
  return (
    <div className="container-site">
      <div className="border-line bg-bg-1 flex gap-4 rounded-2xl border p-6 md:p-7">
        <Icon name="shield" className="text-success mt-0.5 h-6 w-6 shrink-0" />
        <p className="text-text-1 text-sm leading-relaxed">{children}</p>
      </div>
    </div>
  )
}

export type CaseTeaser = { slug: string; title: string; industry: string; summary: string; result: string }

/** Case study + related links + official references. */
export function RelatedRail({
  caseStudy,
  groups,
  references,
}: {
  caseStudy?: CaseTeaser
  groups: { label: string; links: { href: string; label: string }[] }[]
  references?: Ref[]
}) {
  return (
    <section aria-labelledby="related-title" className="border-line border-t py-20 md:py-24">
      <div className="container-site grid grid-cols-1 gap-10 lg:grid-cols-12">
        {caseStudy && (
          <div className="min-w-0 lg:col-span-5">
            <Eyebrow>Case study</Eyebrow>
            <Link href={`/case-studies/${caseStudy.slug}`} className="group mt-5 block">
              <SpotlightCard className="p-7">
                <p className="text-text-2 font-mono text-[0.65rem] tracking-wide uppercase">
                  Illustrative engagement · anonymised · {caseStudy.industry}
                </p>
                <h3 className="font-display text-text-0 mt-3 text-2xl font-semibold group-hover:text-red-400">
                  {caseStudy.title}
                </h3>
                <p className="text-text-1 mt-3 text-sm leading-relaxed">{caseStudy.summary}</p>
                <p className="text-success mt-4 flex gap-2 text-sm">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
                  {caseStudy.result}
                </p>
              </SpotlightCard>
            </Link>
          </div>
        )}
        <div className={cn('min-w-0', caseStudy ? 'lg:col-span-7' : 'lg:col-span-12')}>
          <h2 id="related-title" className="sr-only">
            Related pages and official references
          </h2>
          <Eyebrow>Related</Eyebrow>
          <div className="mt-5 grid gap-8 sm:grid-cols-2">
            {groups
              .filter((g) => g.links.length)
              .map((g) => (
                <div key={g.label}>
                  <p className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">{g.label}</p>
                  <ul className="mt-3 space-y-2">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="text-text-0 text-sm underline-offset-4 hover:text-red-400 hover:underline"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            {references && references.length > 0 && (
              <div className="sm:col-span-2">
                <p className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">
                  Official references
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {references.map((r) => (
                    <li key={r.href}>
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group text-text-1 hover:text-text-0 flex gap-2 text-sm"
                      >
                        <Icon name="external" className="text-text-2 mt-1 h-3 w-3 shrink-0" />
                        <span className="underline-offset-4 group-hover:underline">{r.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="text-text-2 mt-3 text-xs">
                  Regulations change. I checked these references in December 2026; always confirm current
                  obligations with the regulator or your legal adviser.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Sticky in-page nav. */
export function OnThisPage({ items }: { items: [string, string][] }) {
  return (
    <nav
      aria-label="On this page"
      className="border-line bg-bg-0/95 lg:bg-bg-0/85 sticky top-[var(--header-h)] z-30 border-y lg:backdrop-blur-md"
    >
      <ul className="container-site flex [scrollbar-width:none] gap-1 overflow-x-auto py-2 [&::-webkit-scrollbar]:hidden">
        {items.map(([id, label]) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              className="text-text-2 hover:text-text-0 block rounded-full px-3.5 py-1.5 font-mono text-[0.7rem] tracking-wide transition-colors hover:bg-white/[0.04]"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
