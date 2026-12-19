import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { checklists, checklistItemCount } from '@/data/checklists'
import { Band, H2, PageHero } from '@/components/landing/blocks'
import { Icon } from '@/components/ui/Icon'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl } from '@/lib/utils'
import { PERSON_ID } from '@/lib/schema'

const path = '/resources/security-checklists'

/** LLM checklist first: AI security is the primary focus of this site. */
const ordered = [...checklists].sort((a, b) => (a.anchor === 'llm' ? -1 : b.anchor === 'llm' ? 1 : 0))

export const metadata: Metadata = pageMetadata({
  title: 'Free Security Checklists: LLM, Web App, API & Cloud',
  description: 'Free, open security checklists for LLM applications, web apps, APIs and cloud, by Kunal Namdas. Every check visible on the page, mapped to public standards.',
  path,
  ogImage: '/og/resources/security-checklists.png',
})

const faqs = [
  { question: 'Are the checklists really free?', answer: 'Yes. Every section and every check is published openly on this page. Use them, print them, share them inside your team.' },
  { question: 'Does completing a checklist make an application secure?', answer: 'No. A checklist is a starting point that helps you find gaps. Hands-on testing is what proves whether a control actually holds under attack.' },
  { question: 'How often should we use them?', answer: 'Before every major release, and whenever your architecture changes: a new cloud account, a new API version, or a new AI feature, agent or tool integration.' },
  { question: 'Can I republish them?', answer: 'Share them freely within your organisation and link to this page. Please do not republish them as your own.' },
]

export default function Page() {
  const total = ordered.reduce((n, c) => n + checklistItemCount(c), 0)
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Research', path: '/resources' },
          { name: 'Security checklists', path },
        ]}
        eyebrow="Free resource · open checklists"
        title="Security checklists your team can use today"
        highlight="Security checklists"
        intro="Practical security checklists for LLM applications, web applications, APIs and cloud. Each one is mapped to a public standard and written for the people who do the work. Every check is published openly below."
        facts={[
          { label: 'Checklists', value: String(ordered.length) },
          { label: 'Checks', value: String(total) },
          { label: 'Format', value: 'Open on page' },
          { label: 'Price', value: 'Free' },
        ]}
        primary={{ href: '#checklists', label: 'Choose a checklist' }}
        secondary={{ href: '/resources/sample-security-report', label: 'See a sample report' }}
        visual={
          <div className="rounded-2xl border border-line bg-bg-1/80 p-6 backdrop-blur md:p-8">
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Included</p>
            <ul className="mt-4 space-y-3">
              {ordered.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                  <a href={`#${c.anchor}`} className="flex gap-2 text-sm text-text-0 hover:text-red-400">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    {c.title}
                  </a>
                  <span className="shrink-0 font-mono text-xs text-text-2">{checklistItemCount(c)}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />
      <Band id="checklists">
        <H2 id="checklists" eyebrow="Checklists" description="Work through each section with your team. Assign an owner and a date to every check that is not yet in place.">
          Free security checklists
        </H2>
        <div className="mt-12 grid gap-8">
          {ordered.map((c) => (
            <article key={c.id} id={c.anchor} aria-labelledby={`${c.anchor}-t`} className="scroll-mt-32 rounded-2xl border border-line bg-bg-1/60 p-6 md:p-8">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-red-400 uppercase">
                {checklistItemCount(c)} checks · {c.sections.length} sections
              </p>
              <h3 id={`${c.anchor}-t`} className="mt-2 text-2xl font-semibold text-text-0">
                {c.title}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-1">{c.summary}</p>
              <p className="mt-2 text-xs text-text-2">For: {c.audience}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {c.sections.map((s) => (
                  <div key={s.title} className="rounded-xl border border-line bg-bg-0 p-5">
                    <p className="text-sm font-semibold text-text-0">{s.title}</p>
                    <ul className="mt-3 space-y-2 text-sm text-text-1">
                      {s.items.map((it) => (
                        <li key={it} className="flex gap-2.5">
                          <span aria-hidden className="mt-1 h-3.5 w-3.5 shrink-0 rounded-[3px] border border-line-strong" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs text-text-2">
                Based on:{' '}
                {c.basedOn.map((b, i) => (
                  <span key={b.href}>
                    {i > 0 && ' · '}
                    <a href={b.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-text-0">
                      {b.name}
                    </a>
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </Band>
      <FaqSection faqs={faqs} title="Checklist FAQs" />
      <FinalCta title="Want an expert to test it" highlight="for real" suffix="?" description="I test these controls hands-on and give you a report with proof of impact and clear fixes." />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Security checklists',
          url: absoluteUrl(path),
          author: { '@id': PERSON_ID },
          hasPart: ordered.map((c) => ({ '@type': 'CreativeWork', name: c.title, description: c.summary, url: absoluteUrl(`${path}#${c.anchor}`) })),
        }}
      />
    </>
  )
}
