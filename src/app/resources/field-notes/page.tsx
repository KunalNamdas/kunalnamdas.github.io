import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { pageMetadata } from '@/lib/seo'
import { getFieldNotes } from '@/lib/content'
import { Band, H2, PageHero } from '@/components/landing/blocks'
import { Icon } from '@/components/ui/Icon'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl } from '@/lib/utils'

const path = '/resources/field-notes'

export const metadata: Metadata = pageMetadata({
  title: 'Breach Analysis Field Notes: Real Attacks | Kunal Namdas',
  description:
    'Breach analysis field notes: how major real-world attacks such as Bybit and Snowflake happened, with timelines, cited sources and lessons for your team.',
  path,
  ogImage: '/og/resources/field-notes.png',
})

const faqs = [
  {
    question: 'Where do the facts come from?',
    answer:
      'Official statements, regulator and law-enforcement notices, and investigators’ published findings, plus reputable reporting. Every field note lists its sources with dates so you can check them.',
  },
  {
    question: 'Were you involved in these incidents?',
    answer:
      'No. Field notes analyse public incidents. They are not based on my engagements, and I never imply otherwise.',
  },
  {
    question: 'Why read breach analyses?',
    answer:
      'Real incidents show which controls actually fail under pressure. Each note ends with concrete lessons and the tests we would run to check your exposure to the same pattern.',
  },
]

export default async function Page() {
  const notes = await getFieldNotes()
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Resources', path: '/resources' },
          { name: 'Field notes', path },
        ]}
        eyebrow="Field notes · breach analyses"
        title="Breach analysis field notes from real attacks"
        highlight="Breach analysis"
        intro="My breach analysis field notes take major public incidents apart: how the attackers got in, which controls were missing, and what the same pattern would look like in your environment. Every note has a timeline, cited sources and practical lessons, written for engineering and security leaders."
        facts={[
          { label: 'Analyses', value: String(notes.length) },
          { label: 'Sources', value: 'Cited & dated' },
          { label: 'Format', value: 'Timeline + lessons' },
          { label: 'Updated', value: 'Dec 2026' },
        ]}
        primary={{ href: '#notes', label: 'Read the field notes' }}
        secondary={{ href: '/case-studies', label: 'See case studies' }}
        visual={
          <div className="border-line bg-bg-1/80 rounded-2xl border p-6 backdrop-blur md:p-8">
            <p className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">
              Latest incidents
            </p>
            <ul className="mt-4 space-y-4">
              {notes.map((n) => (
                <li key={n.slug} className="border-l-2 border-red-500 pl-4">
                  <p className="font-mono text-xs text-red-400">{n.incidentDate}</p>
                  <p className="text-text-0 mt-1 text-sm">{n.facts[0]?.value}</p>
                  <p className="text-text-2 text-xs">{n.facts[3]?.value ?? n.facts[2]?.value}</p>
                </li>
              ))}
            </ul>
          </div>
        }
      />
      <Band id="notes">
        <H2 id="notes" eyebrow="All field notes">
          Latest breach analysis
        </H2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {notes.map((n) => (
            <li
              key={n.slug}
              className="group border-line bg-bg-1/60 relative flex flex-col rounded-2xl border p-6 transition-colors hover:border-red-500/50 md:p-7"
            >
              <p className="text-text-2 font-mono text-[0.65rem] tracking-wide uppercase">
                {n.incidentDate} · {n.tags.join(' · ')}
              </p>
              <h3 className="font-display text-text-0 mt-3 text-xl leading-snug font-semibold group-hover:text-red-400">
                <Link href={`${path}/${n.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                  {n.title}
                </Link>
              </h3>
              <p className="text-text-1 mt-3 flex-1 text-sm leading-relaxed">{n.description}</p>
              <p className="text-text-2 mt-5 flex items-center gap-2 text-sm">
                <Icon name="book" className="h-4 w-4" />
                {n.sources.length} cited sources
              </p>
            </li>
          ))}
        </ul>
      </Band>
      <FaqSection faqs={faqs} title="Field notes FAQs" />
      <FinalCta
        title="Could this pattern hit"
        highlight="you"
        suffix="?"
        description="I test for the same attack paths in your environment and give you a prioritised fix list. Scoped plan and fixed quote, usually within 24 hours."
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Breach analysis field notes',
          url: absoluteUrl(path),
          hasPart: notes.map((n) => ({
            '@type': 'Article',
            headline: n.title,
            url: absoluteUrl(`${path}/${n.slug}`),
          })),
        }}
      />
    </>
  )
}
