import type { Metadata } from 'next'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'
import { PERSON_ID } from '@/lib/schema'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { ContactChannels } from '@/components/sections/ContactChannels'
import { ContactForm } from '@/components/forms/ContactForm'
import { FaqSection } from '@/components/sections/FaqSection'

export const metadata: Metadata = pageMetadata({
  title: 'Contact Kunal Namdas | AI Security & Pentesting',
  description: 'Contact Kunal Namdas for AI/LLM penetration testing, AI red teaming, red teaming or web, API and cloud pentesting. Written scope first, reply within a day.',
  path: '/contact',
  ogImage: '/og/contact.png',
})

const next = [
  { title: 'You reach out', body: `The form, email or LinkedIn. I reply personally within ${site.promises.replyWithinBusinessHours} hours.` },
  { title: 'NDA and scoping', body: 'An NDA first if you need one, then a short call on your product, roles, environments and deadline.' },
  { title: 'Written scope', body: 'Targets, rules of engagement, test window and deliverables, agreed in writing before any testing.' },
  { title: 'Testing and report', body: 'Manual-first testing, critical issues flagged the same day, then a full report and one retest.' },
]

const faqs = [
  { question: 'What kind of engagements do you take?', answer: 'AI and LLM application security (chatbots, agents, RAG, MCP integrations), AI red teaming, red teaming and adversary simulation, and web, API, network and cloud penetration testing.' },
  { question: 'Do I need to know exactly what to test?', answer: 'No. Tell me what is driving the request, such as an AI feature launch, a customer security review or an audit, and I will suggest a scope.' },
  { question: 'Will you sign an NDA before we share details?', answer: 'Yes. An NDA is signed before scoping whenever you need one, and your template is fine.' },
  { question: 'Do you work with teams outside India?', answer: `Yes. Engagements are delivered remotely and calls are scheduled in your time zone (${site.hours.servedTimezones.join(', ')}).` },
  { question: 'Do you test systems without permission?', answer: 'Never. Every test is authorized in writing, with an agreed scope and rules of engagement.' },
]

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Kunal Namdas',
  url: absoluteUrl('/contact'),
  about: { '@id': PERSON_ID },
}

export default function Page() {
  return (
    <>
      <JsonLd data={contactSchema} />
      <section aria-labelledby="page-title" className="relative overflow-hidden pt-[var(--header-h)]">
        <GridBackground />
        <RedGlow className="top-0 left-[-10%] h-[36rem] w-[36rem]" intensity={0.22} />
        <div className="container-site relative pt-8 pb-10 md:pt-12">
          <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />
          <p className="mt-8 font-mono text-xs font-medium tracking-[0.18em] text-red-400 uppercase">Contact</p>
          <h1 id="page-title" className="mt-4 max-w-4xl text-[2.3rem] leading-[1.05] font-bold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
            Let&rsquo;s secure your <span className="text-gradient-red">AI, apps and infrastructure</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-text-1 md:text-lg">
            Building an AI-powered product or a modern platform? Security should be part of the build, not an afterthought. Whether you need an AI/LLM
            penetration test, an AI red teaming engagement, a red team exercise or a web, API or cloud assessment, reach out and I will reply within{' '}
            {site.promises.replyWithinBusinessHours} hours.
          </p>
        </div>
      </section>

      <section aria-label="Contact options" className="pb-20">
        <div className="container-site grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="form" className="mb-5 scroll-mt-28 font-display text-xl font-semibold text-text-0">
              Tell me what you need tested
            </h2>
            <ContactForm />
            <h2 className="mt-12 mb-5 font-display text-xl font-semibold text-text-0">Or reach me directly</h2>
            <ContactChannels />
            <p className="mt-6 text-sm leading-relaxed text-text-2">
              Reporting a vulnerability you found on this site? See the{' '}
              <a href="/responsible-disclosure" className="text-red-400 underline decoration-red-400/40 underline-offset-2 hover:decoration-red-400">
                responsible disclosure policy
              </a>
              .
            </p>
          </div>

          <aside className="rounded-2xl border border-line bg-bg-1 p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-semibold text-text-0">What happens next</h2>
            <ol className="mt-4 grid gap-4">
              {next.map((n, i) => (
                <li key={n.title} className="flex gap-3.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-red-500/50 font-mono text-[0.65rem] text-red-400">{i + 1}</span>
                  <span>
                    <span className="block text-sm font-medium text-text-0">{n.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-text-1">{n.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <FaqSection faqs={faqs} title="Before you reach out" />
    </>
  )
}
