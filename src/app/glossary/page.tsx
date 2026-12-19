import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { pageMetadata } from '@/lib/seo'
import { glossary, type Term } from '@/data/glossary'
import { PageHero } from '@/components/landing/blocks'
import { GlossarySearch } from '@/components/tools/GlossarySearch'
import { Icon } from '@/components/ui/Icon'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/seo/JsonLd'
import { absoluteUrl } from '@/lib/utils'

const path = '/glossary'

export const metadata: Metadata = pageMetadata({
  title: 'Cybersecurity Glossary: VAPT, BOLA, SSRF & More | Zenforce',
  description: 'Cybersecurity glossary in plain English: VAPT, BOLA, SSRF, CVSS, prompt injection, SOC 2, DPDP and 45+ more terms, each with a link to share with your team.',
  path,
  ogImage: '/og/glossary',
})

const label = (x: Term) => (x.abbr ? x.abbr : x.term)
const letterOf = (x: Term) => {
  const ch = label(x)[0]!.toUpperCase()
  return /[A-Z]/.test(ch) ? ch : '#'
}

const faqs = [
  { question: 'What is the difference between VAPT and penetration testing?', answer: 'VAPT combines a broad vulnerability assessment (mostly automated scanning) with penetration testing (manual exploitation to prove impact). A penetration test on its own focuses on depth; VAPT adds breadth.' },
  { question: 'Can I link to a single term?', answer: 'Yes. Every term has its own anchor, for example /glossary#bola or /glossary#ssrf, so you can share a definition directly.' },
  { question: 'Is a term missing?', answer: 'Tell us through the contact form and we will add it. We keep the glossary focused on terms that come up in security testing, AI security and compliance work.' },
]

export default function Page() {
  const groups = new Map<string, Term[]>()
  for (const x of glossary) groups.set(letterOf(x), [...(groups.get(letterOf(x)) ?? []), x])
  const letters = [...groups.keys()]
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Glossary', path }]}
        eyebrow={`Glossary · ${glossary.length} terms`}
        title="Cybersecurity glossary in plain English"
        highlight="Cybersecurity glossary"
        intro="This cybersecurity glossary explains the terms you will meet in security testing, AI security and compliance, from VAPT, BOLA and SSRF to CVSS, prompt injection, SOC 2 and the DPDP Act. Each definition is short, practical and has its own link, so you can share exactly the term your team needs."
        facts={[
          { label: 'Terms', value: String(glossary.length) },
          { label: 'Topics', value: 'Testing · AI · Compliance' },
          { label: 'Anchors', value: 'Every term' },
          { label: 'Updated', value: 'Dec 2026' },
        ]}
        primary={{ href: '#terms', label: 'Browse terms' }}
        secondary={{ href: '/resources/sample-security-report', label: 'See terms in a real report' }}
        visual={
          <div className="rounded-2xl border border-line bg-bg-1/80 p-6 backdrop-blur md:p-8">
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-text-2 uppercase">Most looked up</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {['vapt', 'bola', 'ssrf', 'cvss', 'prompt-injection', 'soc-2', 'dpdp-act', 'idor', 'rag', 'mcp'].map((slug) => {
                const x = glossary.find((g) => g.slug === slug)
                return x ? (
                  <li key={slug}>
                    <a href={`#${slug}`} className="block rounded-full border border-line px-3 py-1.5 font-mono text-xs text-text-1 hover:border-red-500 hover:text-text-0">
                      {label(x)}
                    </a>
                  </li>
                ) : null
              })}
            </ul>
          </div>
        }
      />
      <section aria-labelledby="terms" className="border-t border-line py-16 md:py-20">
        <div className="container-site">
          <h2 id="terms" className="text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">
            Cybersecurity glossary A–Z
          </h2>
          <div className="sticky top-[var(--header-h)] z-20 -mx-4 mt-8 border-b border-line bg-bg-0/90 px-4 py-4 backdrop-blur-md md:mx-0 md:px-0">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-start">
              <GlossarySearch total={glossary.length} />
              <nav aria-label="Jump to letter">
                <ul className="flex flex-wrap gap-1">
                  {letters.map((l) => (
                    <li key={l}>
                      <a href={`#letter-${l}`} className="grid h-8 w-8 place-items-center rounded-md font-mono text-xs text-text-2 hover:bg-white/[0.05] hover:text-text-0">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
          <div className="mt-10 grid gap-12">
            {letters.map((l) => (
              <div key={l} data-letter-group className="grid gap-6 md:grid-cols-[4rem_1fr]">
                <h3 id={`letter-${l}`} className="scroll-mt-48 font-display text-4xl font-bold text-red-500">
                  {l}
                </h3>
                <dl className="grid gap-4">
                  {groups.get(l)!.map((x) => (
                    <div key={x.slug} id={x.slug} data-term={`${x.term} ${x.abbr ?? ''} ${x.aka ?? ''} ${x.definition}`.toLowerCase()} className="scroll-mt-48 rounded-2xl border border-line bg-bg-1/60 p-5 target:border-red-500 target:bg-red-500/[0.06] md:p-6">
                      <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <dfn className="font-display text-xl font-semibold text-text-0 not-italic">{label(x)}</dfn>
                        {x.abbr && <span className="text-sm text-text-1">{x.term}</span>}
                        {x.aka && <span className="font-mono text-xs text-text-2">also: {x.aka}</span>}
                        <a href={`#${x.slug}`} className="ml-auto font-mono text-xs text-text-2 hover:text-red-400" aria-label={`Link to ${label(x)}`}>
                          #
                        </a>
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-text-1 md:text-[0.95rem]">
                        {x.definition}
                        {x.href && (
                          <Link href={x.href} className="mt-3 flex w-fit items-center gap-1.5 text-sm text-red-400 hover:underline">
                            More on {label(x)} <Icon name="arrow" className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FaqSection faqs={faqs} title="Glossary FAQs" />
      <FinalCta />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'DefinedTermSet',
          '@id': absoluteUrl(`${path}#terms`),
          name: 'Zenforce cybersecurity glossary',
          url: absoluteUrl(path),
          hasDefinedTerm: glossary.map((x) => ({
            '@type': 'DefinedTerm',
            name: x.abbr ? `${x.abbr} (${x.term})` : x.term,
            description: x.definition,
            url: absoluteUrl(`${path}#${x.slug}`),
            inDefinedTermSet: absoluteUrl(`${path}#terms`),
          })),
        }}
      />
    </>
  )
}
