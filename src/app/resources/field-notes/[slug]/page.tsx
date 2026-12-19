import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/seo'
import { fieldNoteSlugs, getFieldNote } from '@/lib/content'
import { Band, H2, PageHero, RelatedRail } from '@/components/landing/blocks'
import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/motion/Reveal'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { ORG_ID } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

export const dynamicParams = false

export function generateStaticParams() {
  return fieldNoteSlugs.map((slug) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = await getFieldNote((await params).slug)
  if (!n) return {}
  const path = `/resources/field-notes/${n.meta.slug}`
  return pageMetadata({
    title: n.meta.seoTitle,
    description: n.meta.description,
    path,
    ogType: 'article',
    ogImage: `/og${path}.png`,
  })
}

export default async function Page({ params }: Props) {
  const n = await getFieldNote((await params).slug)
  if (!n) notFound()
  const { meta, Body } = n
  const path = `/resources/field-notes/${meta.slug}`
  const faqs = [
    {
      question: 'Is this analysis based on one of Kunal’s engagements?',
      answer:
        'No. It summarises public statements, official notices and published investigations. The sources are listed with dates at the end of the page.',
    },
    {
      question: 'Could the same attack pattern affect us?',
      answer: `Possibly, even outside this sector. The lessons section lists the controls that failed; a ${meta.tags[0]?.toLowerCase() ?? 'security'} review or red team exercise can test your exposure to the same path.`,
    },
  ]
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Resources', path: '/resources' },
          { name: 'Field notes', path: '/resources/field-notes' },
          { name: meta.facts[0]?.value.split(' (')[0] ?? meta.slug, path },
        ]}
        eyebrow={`Field note · ${meta.incidentDate}`}
        title={meta.title}
        highlight={meta.highlight}
        intro={meta.summary}
        facts={meta.facts}
        primary={{ href: '#timeline', label: 'See the timeline' }}
        secondary={{ href: '#sources', label: 'Check the sources' }}
        visual={
          <div className="border-line bg-bg-1/80 rounded-2xl border p-6 backdrop-blur md:p-8">
            <p className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">At a glance</p>
            <ol className="mt-4 space-y-3">
              {meta.timeline.map((t) => (
                <li key={t.date} className="flex gap-3">
                  <span className="w-20 shrink-0 font-mono text-xs text-red-400">{t.date}</span>
                  <span className="text-text-1 text-xs leading-relaxed">{t.event.split('. ')[0]}.</span>
                </li>
              ))}
            </ol>
          </div>
        }
      />

      <Band id="timeline" alt>
        <H2 id="timeline" eyebrow="Timeline">
          {`Timeline of the ${meta.keyword.replace(/ analysis$/i, '')}`}
        </H2>
        <ol className="border-line relative mt-10 max-w-3xl border-l pl-8">
          {meta.timeline.map((t, i) => (
            <li key={t.date} className="relative pb-8 last:pb-0">
              <span
                aria-hidden
                className={`absolute top-1 -left-[2.4rem] h-3 w-3 rounded-full border-2 ${i === meta.timeline.length - 1 ? 'border-red-500 bg-red-500' : 'bg-bg-1 border-red-500'}`}
              />
              <Reveal>
                <p className="font-mono text-xs text-red-400">{t.date}</p>
                <p className="text-text-1 mt-1.5 text-sm leading-relaxed md:text-base">{t.event}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Band>

      <section aria-label="Analysis" className="border-line border-t py-20 md:py-24">
        <div className="container-site">
          <article className="max-w-3xl">
            <Body />
          </article>
        </div>
      </section>

      <Band id="lessons" alt>
        <H2 id="lessons" eyebrow="Lessons">
          {`Lessons from my ${meta.keyword}`}
        </H2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {meta.lessons.map((l, i) => (
            <div key={l.title} className="border-line bg-bg-0 rounded-2xl border p-6">
              <p className="font-mono text-xs text-red-400">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="text-text-0 mt-2 text-lg font-semibold">{l.title}</h3>
              <p className="text-text-1 mt-2 text-sm leading-relaxed">{l.body}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band id="sources">
        <H2
          id="sources"
          eyebrow="Sources"
          description={`Checked December 2026. Last updated ${meta.updated}.`}
        >
          Sources
        </H2>
        <ol className="mt-8 grid max-w-4xl gap-3">
          {meta.sources.map((src, i) => (
            <li key={src.href} className="border-line flex gap-4 rounded-xl border p-4">
              <span className="text-text-2 font-mono text-xs">[{i + 1}]</span>
              <div className="min-w-0">
                <a
                  href={src.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-0 inline-flex gap-1.5 text-sm font-medium underline-offset-4 hover:text-red-400 hover:underline"
                >
                  {src.name}
                  <Icon name="external" className="mt-1 h-3 w-3 shrink-0" />
                </a>
                <p className="text-text-2 mt-0.5 text-xs">
                  {src.publisher} · {src.date}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Band>

      <RelatedRail
        groups={[
          { label: 'Related services', links: meta.related },
          {
            label: 'Resources',
            links: [
              { href: '/resources/field-notes', label: 'All field notes' },
              { href: '/case-studies', label: 'Case studies' },
              { href: '/glossary', label: 'Security glossary' },
            ],
          },
        ]}
      />
      <FaqSection faqs={faqs} title="About this field note" />
      <FinalCta
        title="Could this pattern hit"
        highlight="you"
        suffix="?"
        description="I test for the same attack paths in your environment and give you a prioritised fix list. Scoped plan and fixed quote, usually within 24 hours."
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: meta.title,
          description: meta.description,
          url: absoluteUrl(path),
          datePublished: meta.published,
          dateModified: meta.updated,
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          keywords: meta.tags.join(', '),
          citation: meta.sources.map((src) => ({
            '@type': 'CreativeWork',
            name: src.name,
            url: src.href,
            publisher: src.publisher,
          })),
        }}
      />
    </>
  )
}
