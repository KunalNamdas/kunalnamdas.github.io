import Link from '@/components/ui/SiteLink'
import type { ServiceContent } from '@/data/services/types'
import { getService } from '@/data/services'
import { site } from '@/config/site'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { serviceSchema } from '@/lib/schema'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Eyebrow } from '@/components/ui/Section'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { ServiceIllustration } from '@/components/illustrations/ServiceIllustration'
import { ServiceMockup } from './ServiceMockup'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { OwaspLlmGrid } from '@/components/ai/OwaspLlmGrid'
import { PlaygroundSection } from '@/components/ai/PlaygroundSection'
import { AiArchitectureDiagram } from '@/components/ai/AiArchitectureDiagram'
import { AiExpertise } from '@/components/sections/AiExpertise'
import { NetworkCompare } from './NetworkCompare'

/**
 * Shared landing-page template for every service and AI-security page.
 * Section order = spec 11.2. All copy comes from the page's content file.
 * Server-rendered; only small islands (reveal, spotlight, flip grid,
 * playground, form) hydrate.
 */

function tocFor(s: ServiceContent): [string, string][] {
  return [
    ['overview', 'Overview'],
    ...(s.extras?.includes('ai-architecture') ? ([['architecture', 'Attack map']] as [string, string][]) : []),
    ['risk', 'Why it matters'],
    ['scope', 'What I test'],
    ...(s.scenarios ? ([['scenarios', 'Attack scenarios']] as [string, string][]) : []),
    ['method', 'Methodology'],
    ['deliverables', 'Deliverables'],
    ['timeline', 'Timeline'],
    ['engage', 'Engagement'],
    ['faq', 'FAQ'],
  ]
}

function H2({ id, eyebrow, children, description }: { id: string; eyebrow: string; children: React.ReactNode; description?: string }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-4 text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">
        {children}
      </h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-text-1">{description}</p>}
    </div>
  )
}

function Title({ title, highlight }: { title: string; highlight?: string }) {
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

export function ServicePage({ s }: { s: ServiceContent }) {
  const contactHref = `/contact?service=${encodeURIComponent(s.contactService)}`
  const relatedServices = s.related.services.map((p) => getService(p)).filter((x): x is ServiceContent => Boolean(x))

  return (
    <>
      <JsonLd data={serviceSchema({ name: s.shortName, serviceType: s.serviceType, description: s.meta.description, path: s.path, category: s.category })} />

      {/* ───────── Hero ───────── */}
      <section aria-labelledby="page-title" className="relative overflow-hidden pt-[var(--header-h)]">
        <GridBackground />
        <RedGlow className="top-0 right-[-20%] h-[38rem] w-[38rem]" intensity={0.25} />
        <div className="container-site relative grid grid-cols-1 items-center gap-10 pt-8 pb-14 md:pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-20">
          <div className="min-w-0 lg:col-span-7">
            <Breadcrumbs items={s.crumbs} />
            <p className="mt-8 font-mono text-xs font-medium tracking-[0.18em] text-red-400 uppercase">{s.hero.eyebrow}</p>
            <h1 id="page-title" className="mt-4 text-[2.3rem] leading-[1.05] font-bold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              <Title title={s.hero.title} highlight={s.hero.highlight} />
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-1 md:text-lg">{s.hero.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={contactHref} size="lg" arrow className="w-full sm:w-auto" data-event="cta_click">
                {s.ctaLabel}
              </Button>
              <Button href="/resources/sample-security-report" size="lg" variant="ghost" className="w-full sm:w-auto">
                View sample report
              </Button>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
              {s.hero.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-[0.62rem] tracking-[0.18em] text-text-2 uppercase">{f.label}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-text-0">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative min-w-0 lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-3xl border border-line bg-bg-1/60 p-4 backdrop-blur-sm md:p-6">
              <ServiceIllustration name={s.hero.illustration} title={s.hero.illustrationAlt} />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── On this page ───────── */}
      <nav aria-label="On this page" className="sticky top-[var(--header-h)] z-30 border-y border-line bg-bg-0/95 lg:bg-bg-0/85 lg:backdrop-blur-md">
        <ul className="container-site flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tocFor(s).map(([id, label]) => (
            <li key={id} className="shrink-0">
              <a href={`#${id}`} className="block rounded-full px-3.5 py-1.5 font-mono text-[0.7rem] tracking-wide text-text-2 transition-colors hover:bg-white/[0.04] hover:text-text-0">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ───────── Overview ───────── */}
      <section aria-labelledby="overview" className="scroll-mt-32 py-20 md:py-24">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <H2 id="overview" eyebrow="What it is">
              {s.overview.title}
            </H2>
            <div className="prose-zf mt-8 space-y-5 text-[1.05rem] leading-relaxed text-text-1">
              {s.overview.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-line bg-bg-1 p-6 lg:sticky lg:top-40">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-red-400 uppercase">At a glance</p>
              <dl className="mt-4 divide-y divide-line">
                {s.overview.glance.map((g) => (
                  <div key={g.label} className="grid grid-cols-[8.5rem_1fr] gap-3 py-3 text-sm">
                    <dt className="text-text-2">{g.label}</dt>
                    <dd className="text-text-0">{g.value}</dd>
                  </div>
                ))}
              </dl>
              <Button href={contactHref} variant="ghost" size="sm" arrow className="mt-5 w-full">
                {s.ctaLabel}
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────── Hub children ───────── */}
      {s.children && (
        <section aria-labelledby="children-title" className="border-t border-line bg-bg-1 py-20 md:py-24">
          <div className="container-site">
            <H2 id="children-title" eyebrow="Explore">
              {s.category === 'AI security' ? 'AI security services' : `Choose the right ${s.shortName.toLowerCase()} for your scope`}
            </H2>
            <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.children.map((c) => (
                <StaggerItem key={c.href}>
                  <Link href={c.href} className="group block h-full">
                    <SpotlightCard className="h-full p-6">
                      <h3 className="font-display text-xl font-semibold text-text-0 group-hover:text-red-400">{c.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-text-1">{c.body}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-red-400">
                        Learn more <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </SpotlightCard>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* ───────── AI attack map + expertise (AI hub / LLM pages) ───────── */}
      {s.extras?.includes('ai-architecture') && (
        <section aria-labelledby="architecture" className="relative scroll-mt-32 overflow-hidden border-t border-line py-20 md:py-24">
          <RedGlow className="top-1/4 right-[-15%] h-[34rem] w-[34rem]" intensity={0.14} />
          <div className="container-site relative">
            <H2
              id="architecture"
              eyebrow="AI architecture attack map"
              description="A typical LLM product, from untrusted input to the systems that matter. Each number is a place I attack on every engagement. Pick one to see how I test it and what fixes it."
            >
              Where your AI system <span className="text-gradient-red">breaks</span>
            </H2>
            <div className="mt-12">
              <AiArchitectureDiagram />
            </div>
          </div>
        </section>
      )}
      {s.extras?.includes('ai-expertise') && <AiExpertise />}

      {/* ───────── Why it matters ───────── */}
      <section aria-labelledby="risk" className="cv-auto scroll-mt-32 border-t border-line py-20 md:py-24">
        <div className="container-site">
          <H2 id="risk" eyebrow="Why it matters" description={s.risks.intro}>
            {s.risks.title}
          </H2>
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {s.risks.items.map((r, i) => (
              <StaggerItem key={r.title}>
                <div className="h-full rounded-2xl border border-line bg-bg-1 p-6">
                  <span className="font-mono text-xs text-red-400">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-lg font-semibold text-text-0">{r.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-1">{r.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ───────── What I test ───────── */}
      <section aria-labelledby="scope" className="cv-auto scroll-mt-32 border-t border-line bg-bg-1 py-20 md:py-24">
        <div className="container-site">
          <H2 id="scope" eyebrow="What I test" description={s.checklist.intro}>
            {s.checklist.title}
          </H2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {s.checklist.groups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-line bg-bg-0 p-6">
                <h3 className="font-display text-lg font-semibold text-text-0">{g.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-text-1">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Attack scenarios ───────── */}
      {s.scenarios && (
        <section aria-labelledby="scenarios" className="cv-auto scroll-mt-32 border-t border-line py-20 md:py-24">
          <div className="container-site">
            <H2
              id="scenarios"
              eyebrow="Attack scenarios"
              description="Realistic chains I run against systems like yours. Fictional targets, real techniques: each one starts small and ends in business impact."
            >
              {['One attack', 'Two attacks', 'Three attacks', 'Four attacks'][s.scenarios.length - 1] ?? 'Attacks'} I would <span className="text-gradient-red">try first</span>
            </H2>
            <Stagger className="mt-12 grid gap-4 lg:grid-cols-3">
              {s.scenarios.map((sc, i) => (
                <StaggerItem key={sc.title} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg-1">
                    <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-2.5 font-mono text-[0.65rem] text-text-2">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-red-500" />
                      <span className="whitespace-nowrap">scenario-{String(i + 1).padStart(2, '0')}</span>
                      <span className="ml-auto flex flex-wrap justify-end gap-1">
                        {sc.ids.map((id) => (
                          <span key={id} className="rounded border border-red-500/40 px-1.5 py-0.5 text-red-400">
                            {id}
                          </span>
                        ))}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-xl font-semibold text-text-0">{sc.title}</h3>
                      <p className="mt-2 text-sm text-text-2">{sc.setup}</p>
                      <ol className="mt-5 space-y-2.5 border-l border-red-500/30 pl-4">
                        {sc.steps.map((st, j) => (
                          <li key={st} className="relative font-mono text-[0.78rem] leading-relaxed text-text-1">
                            <span aria-hidden className="absolute top-[0.55rem] -left-[1.34rem] h-2 w-2 rounded-full border border-red-500 bg-bg-1" />
                            <span className="text-red-400">{j + 1}.</span> {st}
                          </li>
                        ))}
                      </ol>
                      <p className="mt-auto flex gap-2 border-t border-line pt-4 text-sm text-text-0">
                        <Icon name="bolt" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                        <span>
                          <span className="font-mono text-[0.62rem] tracking-[0.18em] text-red-400 uppercase">Impact · </span>
                          {sc.impact}
                        </span>
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {s.extras?.includes('network-compare') && <NetworkCompare />}
      {s.extras?.includes('owasp-grid') && (
        <section aria-labelledby="owasp-title" className="cv-auto border-t border-line py-20 md:py-24">
          <div className="container-site">
            <H2
              id="owasp-title"
              eyebrow="OWASP Top 10 for LLM Applications (2025)"
              description="Every LLM engagement is mapped to the ten OWASP risks. Hover or tap a card to see the attack, the impact and exactly how I test for it."
            >
              The ten risks I test, one by one
            </H2>
            <div className="mt-12">
              <OwaspLlmGrid />
            </div>
          </div>
        </section>
      )}
      {s.extras?.includes('playground') && <PlaygroundSection />}

      {/* ───────── Methodology ───────── */}
      <section aria-labelledby="method" className="cv-auto scroll-mt-32 border-t border-line py-20 md:py-24">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <H2 id="method" eyebrow="Methodology" description={s.methodology.intro}>
              {s.methodology.title}
            </H2>
            <p className="mt-10 font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Standards I follow</p>
            <ul className="mt-4 space-y-3">
              {s.methodology.standards.map((st) => (
                <li key={st.name} className="rounded-xl border border-line bg-bg-1 p-4">
                  {st.href ? (
                    <a href={st.href} target="_blank" rel="noopener noreferrer" className="font-medium text-text-0 hover:text-red-400">
                      {st.name} <Icon name="external" className="inline h-3 w-3 text-text-2" />
                    </a>
                  ) : (
                    <span className="font-medium text-text-0">{st.name}</span>
                  )}
                  <p className="mt-1 text-sm text-text-2">{st.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <ol className="relative min-w-0 space-y-4 lg:col-span-7">
            {s.methodology.steps.map((st, i) => (
              <Reveal as="li" key={st.title} className="relative flex gap-5 rounded-2xl border border-line bg-bg-1 p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-red-500/50 bg-red-500/10 font-mono text-xs text-red-400">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-lg font-semibold text-text-0">{st.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-1">{st.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── Tools ───────── */}
      <section aria-labelledby="tools-title" className="cv-auto border-t border-line bg-bg-1 py-16 md:py-20">
        <div className="container-site">
          <H2 id="tools-title" eyebrow="Tooling" description={s.tools.intro}>
            Tools are the start. I do the finding.
          </H2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {s.tools.items.map((t) => (
              <li key={t.name} className="rounded-xl border border-line bg-bg-0 p-4">
                <p className="font-mono text-sm text-text-0">{t.name}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-text-2">{t.use}</p>
              </li>
            ))}
          </ul>
          {s.tools.note && <p className="mt-6 max-w-3xl text-sm text-text-2">{s.tools.note}</p>}
        </div>
      </section>

      {/* ───────── Deliverables ───────── */}
      <section aria-labelledby="deliverables" className="cv-auto scroll-mt-32 border-t border-line py-20 md:py-24">
        <div className="container-site grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <H2 id="deliverables" eyebrow="Deliverables" description={s.deliverables.intro}>
              {s.deliverables.title}
            </H2>
            <ul className="mt-10 space-y-5">
              {s.deliverables.items.map((d) => (
                <li key={d.title} className="flex gap-4">
                  <Icon name="doc" className="mt-1 h-5 w-5 shrink-0 text-red-400" />
                  <div>
                    <h3 className="font-semibold text-text-0">{d.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-1">{d.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Button href="/resources/sample-security-report" variant="link" arrow className="mt-8">
              Read the full sample report
            </Button>
          </div>
          <figure className="min-w-0 lg:sticky lg:top-40 lg:col-span-6">
            <ServiceMockup spec={s.deliverables.mockup} />
            <figcaption className="mt-3 text-xs text-text-2">{s.deliverables.mockupCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* ───────── Timeline ───────── */}
      <section aria-labelledby="timeline" className="cv-auto scroll-mt-32 border-t border-line bg-bg-1 py-20 md:py-24">
        <div className="container-site">
          <H2 id="timeline" eyebrow="Timeline" description={s.timeline.intro}>
            {s.timeline.title}
          </H2>
          <ol className="relative mt-12 grid gap-4 md:grid-cols-2 lg:grid-flow-col lg:grid-cols-none lg:auto-cols-fr">
            {s.timeline.phases.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="relative rounded-2xl border border-line bg-bg-0 p-6">
                <span className="font-mono text-xs text-red-400">{p.when}</span>
                <h3 className="mt-2 text-lg font-semibold text-text-0">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-1">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── Engagement models ───────── */}
      <section aria-labelledby="engage" className="cv-auto scroll-mt-32 border-t border-line py-20 md:py-24">
        <div className="container-site">
          <H2 id="engage" eyebrow="Engagement models" description={s.engagement.intro}>
            Buy it the way that fits your release cycle
          </H2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {s.engagement.models.map((m, i) => (
              <SpotlightCard key={m.name} beam={i === 1} className="flex h-full flex-col p-7">
                <h3 className="font-display text-xl font-semibold text-text-0">{m.name}</h3>
                <p className="mt-1 font-mono text-[0.68rem] tracking-wide text-red-400 uppercase">{m.bestFor}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-text-1">{m.body}</p>
              </SpotlightCard>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-2">
            {site.promises.ndaBeforeScoping && <li>✓ NDA before scoping</li>}
            {site.promises.freeRetest && <li>✓ One retest of reported findings included</li>}
            <li>✓ Fixed quote within {site.promises.replyWithinBusinessHours} hours of scoping</li>
          </ul>
        </div>
      </section>

      {/* ───────── Compliance ───────── */}
      <section aria-labelledby="compliance-title" className="cv-auto border-t border-line bg-bg-1 py-20 md:py-24">
        <div className="container-site">
          <H2 id="compliance-title" eyebrow={s.category === 'AI security' ? 'Frameworks' : 'Compliance'} description={s.compliance.intro}>
            {s.category === 'AI security' ? 'Frameworks this testing supports' : 'Evidence your auditor will accept'}
          </H2>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {s.compliance.items.map((c) => (
              <li key={c.name} className="rounded-xl border border-line bg-bg-0 p-5">
                {c.href ? (
                  <Link href={c.href} className="font-display text-lg font-semibold text-text-0 hover:text-red-400">
                    {c.name}
                  </Link>
                ) : (
                  <span className="font-display text-lg font-semibold text-text-0">{c.name}</span>
                )}
                <p className="mt-1.5 text-sm leading-relaxed text-text-1">{c.how}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-xs text-text-2">
            A security test supports compliance; it does not make you compliant on its own. Certifications and attestations are issued by accredited bodies and auditors. I provide the testing evidence and fixes they look for.
          </p>
        </div>
      </section>

      {/* ───────── Case study + related ───────── */}
      <section aria-labelledby="related-title" className="cv-auto border-t border-line py-20 md:py-24">
        <div className="container-site grid grid-cols-1 gap-8 lg:grid-cols-12">
          {s.caseStudy && (
            <div className="min-w-0 lg:col-span-6">
              <Eyebrow>Case study</Eyebrow>
              <Link href={`/case-studies/${s.caseStudy.slug}`} className="group mt-5 block">
                <SpotlightCard className="p-7">
                  <p className="font-mono text-[0.65rem] tracking-wide text-text-2 uppercase">Illustrative engagement · anonymised · {s.caseStudy.industry}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-text-0 group-hover:text-red-400">{s.caseStudy.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-1">{s.caseStudy.summary}</p>
                  <p className="mt-4 flex gap-2 text-sm text-success">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
                    {s.caseStudy.result}
                  </p>
                </SpotlightCard>
              </Link>
            </div>
          )}
          <div className={s.caseStudy ? 'min-w-0 lg:col-span-6' : 'min-w-0 lg:col-span-12'}>
            <h2 id="related-title" className="sr-only">
              Related services and reading
            </h2>
            <Eyebrow>Related</Eyebrow>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Services</p>
                <ul className="mt-3 space-y-2">
                  {relatedServices.map((r) => (
                    <li key={r.path}>
                      <Link href={r.path} className="text-text-0 underline-offset-4 hover:text-red-400 hover:underline">
                        {r.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
                {s.related.industries && s.related.industries.length > 0 && (
                  <>
                    <p className="mt-6 font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Industries</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.related.industries.map((i) => (
                        <li key={i.href} className="rounded-full border border-line px-3 py-1 text-xs text-text-1">
                          {i.name}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
              <div>
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Guides</p>
                <ul className="mt-3 space-y-3">
                  {s.related.posts.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="group flex gap-2 text-sm text-text-1 hover:text-text-0">
                        <Icon name="book" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                        <span className="underline-offset-4 group-hover:underline">{p.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={s.faqs} title={`${s.shortName} FAQs`} />
      <FinalCta title={s.cta.title} highlight={s.cta.highlight} suffix={s.cta.suffix ?? ''} description={s.cta.description} />
    </>
  )
}
