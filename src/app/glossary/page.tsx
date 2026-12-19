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
  title: 'AI Security & Pentest Glossary | Kunal Namdas',
  description:
    'AI security and pentest glossary in plain English: prompt injection, MCP, RAG, jailbreak, Kerberoasting, BOLA, SSRF, CVSS and more, each with a shareable link.',
  path,
  ogImage: '/og/glossary.png',
})

const label = (x: Term) => (x.abbr ? x.abbr : x.term)
const letterOf = (x: Term) => {
  const ch = label(x)[0]!.toUpperCase()
  return /[A-Z]/.test(ch) ? ch : '#'
}

const faqs = [
  {
    question: 'What is the difference between VAPT and penetration testing?',
    answer:
      'VAPT combines a broad vulnerability assessment (mostly automated scanning) with penetration testing (manual exploitation to prove impact). A penetration test on its own focuses on depth; VAPT adds breadth.',
  },
  {
    question: 'Can I link to a single term?',
    answer:
      'Yes. Every term has its own anchor, for example /glossary#bola or /glossary#ssrf, so you can share a definition directly.',
  },
  {
    question: 'Is a term missing?',
    answer:
      'Tell me through the contact page and I will add it. The glossary stays focused on terms that come up in AI security, red teaming and penetration testing.',
  },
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
        title="AI security and pentest glossary in plain English"
        highlight="AI security and pentest glossary"
        intro="This glossary explains the terms you will meet in AI security, red teaming and penetration testing, from prompt injection, MCP and RAG to Kerberoasting, BOLA, SSRF and CVSS. Each definition is short, practical and has its own link, so you can share exactly the term your team needs."
        facts={[
          { label: 'Terms', value: String(glossary.length) },
          { label: 'Topics', value: 'AI · Red team · Pentest' },
          { label: 'Anchors', value: 'Every term' },
          { label: 'Updated', value: 'Dec 2026' },
        ]}
        primary={{ href: '#terms', label: 'Browse terms' }}
        secondary={{ href: '/resources/sample-security-report', label: 'See terms in a real report' }}
        visual={
          <div className="border-line bg-bg-1/80 rounded-2xl border p-6 backdrop-blur md:p-8">
            <p className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">Most looked up</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {[
                'prompt-injection',
                'jailbreak',
                'mcp',
                'rag',
                'tool-poisoning',
                'kerberoasting',
                'ad-cs',
                'bola',
                'idor',
                'ssrf',
              ].map((slug) => {
                const x = glossary.find((g) => g.slug === slug)
                return x ? (
                  <li key={slug}>
                    <a
                      href={`#${slug}`}
                      className="border-line text-text-1 hover:text-text-0 block rounded-full border px-3 py-1.5 font-mono text-xs hover:border-red-500"
                    >
                      {label(x)}
                    </a>
                  </li>
                ) : null
              })}
            </ul>
          </div>
        }
      />
      <section aria-labelledby="terms" className="border-line border-t py-16 md:py-20">
        <div className="container-site">
          <h2 id="terms" className="text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">
            Cybersecurity glossary A–Z
          </h2>
          <div className="border-line bg-bg-0/90 sticky top-[var(--header-h)] z-20 -mx-4 mt-8 border-b px-4 py-4 backdrop-blur-md md:mx-0 md:px-0">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-start">
              <GlossarySearch total={glossary.length} />
              <nav aria-label="Jump to letter">
                <ul className="flex flex-wrap gap-1">
                  {letters.map((l) => (
                    <li key={l}>
                      <a
                        href={`#letter-${l}`}
                        className="text-text-2 hover:text-text-0 grid h-8 w-8 place-items-center rounded-md font-mono text-xs hover:bg-white/[0.05]"
                      >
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
                <h3 id={`letter-${l}`} className="font-display scroll-mt-48 text-4xl font-bold text-red-500">
                  {l}
                </h3>
                <dl className="grid gap-4">
                  {groups.get(l)!.map((x) => (
                    <div
                      key={x.slug}
                      id={x.slug}
                      data-term={`${x.term} ${x.abbr ?? ''} ${x.aka ?? ''} ${x.definition}`.toLowerCase()}
                      className="border-line bg-bg-1/60 scroll-mt-48 rounded-2xl border p-5 target:border-red-500 target:bg-red-500/[0.06] md:p-6"
                    >
                      <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <dfn className="font-display text-text-0 text-xl font-semibold not-italic">
                          {label(x)}
                        </dfn>
                        {x.abbr && <span className="text-text-1 text-sm">{x.term}</span>}
                        {x.aka && <span className="text-text-2 font-mono text-xs">also: {x.aka}</span>}
                        <a
                          href={`#${x.slug}`}
                          className="text-text-2 ml-auto font-mono text-xs hover:text-red-400"
                          aria-label={`Link to ${label(x)}`}
                        >
                          #
                        </a>
                      </dt>
                      <dd className="text-text-1 mt-2 text-sm leading-relaxed md:text-[0.95rem]">
                        {x.definition}
                        {x.href && (
                          <Link
                            href={x.href}
                            className="mt-3 flex w-fit items-center gap-1.5 text-sm text-red-400 hover:underline"
                          >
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
          name: 'AI security and cybersecurity glossary',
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
