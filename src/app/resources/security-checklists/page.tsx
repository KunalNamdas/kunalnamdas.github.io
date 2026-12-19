import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { checklists, checklistItemCount } from '@/data/checklists'
import { Band, H2, IssuerNote, PageHero } from '@/components/landing/blocks'
import { GatedDownload } from '@/components/forms/GatedDownload'
import { Icon } from '@/components/ui/Icon'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl } from '@/lib/utils'

const path = '/resources/security-checklists'

export const metadata: Metadata = pageMetadata({
  title: 'Security Checklists: Web, API, Cloud, ISO, SOC 2 | Zenforce',
  description: 'Free security checklists for web apps, APIs, cloud, ISO 27001, SOC 2, DPDP and LLM apps. Preview each one and download the printable PDF with owners and dates.',
  path,
  ogImage: '/og/resources/security-checklists',
})

const faqs = [
  { question: 'Are the checklists really free?', answer: 'Yes. Preview the first section of each checklist on this page; the full printable PDF asks for your name, work email and company so we know who finds them useful.' },
  { question: 'Does completing a checklist make us compliant?', answer: 'No. A checklist is a starting point. Certificates come from accredited certification bodies, SOC 2 reports from licensed CPA firms, and regulators decide compliance. The checklists help you find gaps before an auditor or attacker does.' },
  { question: 'How often should we use them?', answer: 'Before every major release, before an audit, and whenever your architecture changes, for example a new cloud account, a new API version or a new AI feature.' },
  { question: 'Can we use them inside our company?', answer: 'Yes, share them freely within your organisation. Please don’t republish them as your own.' },
]

export default function Page() {
  const total = checklists.reduce((n, c) => n + checklistItemCount(c), 0)
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Resources', path: '/resources' },
          { name: 'Security checklists', path },
        ]}
        eyebrow="Free resource · printable PDFs"
        title="Security checklists your team can use today"
        highlight="Security checklists"
        intro="Seven practical security checklists for web applications, APIs, cloud, ISO 27001, SOC 2, the DPDP Act and LLM applications. Each one is mapped to a public standard, written for the people who do the work, and comes as a printable PDF with space for an owner and a date against every check."
        facts={[
          { label: 'Checklists', value: String(checklists.length) },
          { label: 'Checks', value: String(total) },
          { label: 'Format', value: 'Printable PDF' },
          { label: 'Price', value: 'Free' },
        ]}
        primary={{ href: '#checklists', label: 'Choose a checklist' }}
        secondary={{ href: '/resources/sample-security-report', label: 'See a sample report' }}
        visual={
          <div className="rounded-2xl border border-line bg-bg-1/80 p-6 backdrop-blur md:p-8">
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Included</p>
            <ul className="mt-4 space-y-3">
              {checklists.map((c) => (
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
        <H2 id="checklists" eyebrow="Download" description="Preview the first section of each checklist below. The PDF includes every section, references and space to assign owners.">
          Download free security checklists
        </H2>
        <div className="mt-12 grid gap-8">
          {checklists.map((c) => {
            const [first, ...rest] = c.sections
            return (
              <article key={c.id} id={c.anchor} aria-labelledby={`${c.anchor}-t`} className="scroll-mt-32 grid gap-8 rounded-2xl border border-line bg-bg-1/60 p-6 md:p-8 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7">
                  <p className="font-mono text-[0.65rem] tracking-[0.2em] text-red-400 uppercase">
                    {checklistItemCount(c)} checks · {c.sections.length} sections
                  </p>
                  <h3 id={`${c.anchor}-t`} className="mt-2 text-2xl font-semibold text-text-0">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-1">{c.summary}</p>
                  <p className="mt-2 text-xs text-text-2">For: {c.audience}</p>
                  {first && (
                    <div className="mt-6 rounded-xl border border-line bg-bg-0 p-5">
                      <p className="text-sm font-semibold text-text-0">Preview: {first.title}</p>
                      <ul className="mt-3 space-y-2 text-sm text-text-1">
                        {first.items.map((it) => (
                          <li key={it} className="flex gap-2.5">
                            <span aria-hidden className="mt-1 h-3.5 w-3.5 shrink-0 rounded-[3px] border border-line-strong" />
                            {it}
                          </li>
                        ))}
                      </ul>
                      {rest.length > 0 && (
                        <p className="mt-4 border-t border-line pt-3 text-xs text-text-2">
                          Also in the PDF: {rest.map((r) => r.title).join(' · ')}
                        </p>
                      )}
                    </div>
                  )}
                  <p className="mt-4 text-xs text-text-2">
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
                </div>
                <div className="min-w-0 lg:col-span-5">
                  <div className="rounded-xl border border-line bg-bg-0 p-5 md:p-6">
                    <p className="mb-4 text-sm font-semibold text-text-0">Get the full PDF</p>
                    <GatedDownload asset={c.id} compact cta="Download checklist" />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </Band>
      <div className="border-t border-line py-12">
        <IssuerNote>Checklists help you find gaps; they are not proof of security or compliance. Certificates come from accredited bodies, SOC reports from licensed CPA firms, and regulators decide compliance.</IssuerNote>
      </div>
      <FaqSection faqs={faqs} title="Checklist FAQs" />
      <FinalCta title="Want an expert to check it" highlight="for you" suffix="?" description="We test these controls hands-on and give you a report with proof and fixes. Scoped plan and fixed quote, usually within 24 hours." />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Security checklists',
          url: absoluteUrl(path),
          hasPart: checklists.map((c) => ({ '@type': 'DigitalDocument', name: c.title, description: c.summary, encodingFormat: 'application/pdf', url: absoluteUrl(`${path}#${c.anchor}`) })),
        }}
      />
    </>
  )
}
