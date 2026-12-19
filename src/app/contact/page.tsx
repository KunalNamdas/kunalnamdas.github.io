import type { Metadata } from 'next'
import { formatPhone, site, telLink, whatsappLink } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'
import { localBusinessSchema } from '@/lib/schema'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { Band, H2 } from '@/components/landing/blocks'
import { OfficeBlock } from '@/components/company/OfficeBlock'
import { QuoteForm } from '@/components/forms/QuoteForm'
import { CalEmbed } from '@/components/conversion/CalEmbed'
import { FaqSection } from '@/components/sections/FaqSection'
import { Icon } from '@/components/ui/Icon'

export const metadata: Metadata = pageMetadata({
  title: 'Request a Pentest Quote | Contact Zenforce, Pune',
  description: 'Request a pentest quote in four short steps or book a free 30-minute scoping call. Fixed quote, usually within 24 hours. NDA before scoping. Based in Pune.',
  path: '/contact',
  ogImage: '/og/contact',
})

const next = [
  { title: 'We read it', body: `A security engineer reviews your request and replies within ${site.promises.replyWithinBusinessHours} business hours.` },
  { title: 'NDA and scoping call', body: 'We sign an NDA, then spend 30 minutes on your product, roles, environments and deadline.' },
  { title: 'Fixed quote', body: `A written scope and fixed price, usually within ${site.promises.quoteTurnaroundHours} hours of the call.` },
  { title: 'Testing starts', body: 'Once you approve, we agree the test window and start. Critical issues are reported the same day.' },
]

const faqs = [
  { question: 'How quickly will I get a pentest quote?', answer: `Usually within ${site.promises.quoteTurnaroundHours} hours of the scoping call. If you already know your scope, such as one web app with three roles, we can often quote from the form alone.` },
  { question: 'Do I need to know exactly what to test?', answer: 'No. Choose “Not sure yet” and tell us what is driving the request, such as a customer review or an audit. We will suggest a scope during the call.' },
  { question: 'Will you sign our NDA before we share details?', answer: 'Yes. An NDA is signed before scoping by default, and we are happy to use your template.' },
  { question: 'Do you work with companies outside India?', answer: `Yes. We work with clients in ${site.areaServed.slice(1).join(', ')} and schedule calls in your time zone.` },
]

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Zenforce',
  url: absoluteUrl('/contact'),
  about: { '@id': absoluteUrl('/#organization') },
}

export default function Page() {
  const tel = telLink()
  const wa = whatsappLink('Hi Zenforce, I’d like a quote for a security assessment.')
  const local = localBusinessSchema('/contact')
  return (
    <>
      <JsonLd data={local ? [contactSchema, local] : [contactSchema]} />
      <section aria-labelledby="page-title" className="relative overflow-hidden pt-[var(--header-h)]">
        <GridBackground />
        <RedGlow className="top-0 left-[-10%] h-[36rem] w-[36rem]" intensity={0.22} />
        <div className="container-site relative pt-8 pb-10 md:pt-12">
          <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />
          <p className="mt-8 font-mono text-xs font-medium tracking-[0.18em] text-red-400 uppercase">Contact</p>
          <h1 id="page-title" className="mt-4 max-w-4xl text-[2.3rem] leading-[1.05] font-bold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
            <span className="text-gradient-red">Request a pentest quote</span> in four short steps
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-text-1 md:text-lg">
            Request a pentest quote below and a security engineer, not a salesperson, will reply within {site.promises.replyWithinBusinessHours} business hours. Tell us
            what you need tested, roughly how big it is and when you need it. You will get a written scope and a fixed price, usually within{' '}
            {site.promises.quoteTurnaroundHours} hours of a short scoping call.
          </p>
        </div>
      </section>

      <section aria-label="Quote form and contact options" className="pb-20">
        <div className="container-site grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div id="quote" className="scroll-mt-28 rounded-3xl border border-line bg-bg-1/85 p-5 shadow-[0_40px_120px_-40px_rgb(225_6_0/0.45)] backdrop-blur-md sm:p-8 lg:col-span-7">
            <h2 className="mb-6 font-display text-xl font-semibold text-text-0">Your pentest quote request</h2>
            <QuoteForm />
          </div>

          <aside className="grid content-start gap-6 lg:col-span-5">
            <div>
              <h2 className="mb-4 font-display text-lg font-semibold text-text-0">Book a scoping call</h2>
              <CalEmbed />
            </div>

            <div className="rounded-2xl border border-line bg-bg-1 p-6">
              <h2 className="font-display text-lg font-semibold text-text-0">Talk to us directly</h2>
              <ul className="mt-4 grid gap-3 text-sm">
                <li>
                  <a href={`mailto:${site.email.sales}`} className="flex items-center gap-3 text-text-0 hover:text-red-400">
                    <Icon name="mail" className="h-4 w-4 text-red-400" /> {site.email.sales}
                    <span className="text-xs text-text-2">Quotes</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email.general}`} className="flex items-center gap-3 text-text-0 hover:text-red-400">
                    <Icon name="mail" className="h-4 w-4 text-red-400" /> {site.email.general}
                    <span className="text-xs text-text-2">Everything else</span>
                  </a>
                </li>
                {tel && site.phone && (
                  <li>
                    <a href={tel} className="flex items-center gap-3 text-text-0 hover:text-red-400">
                      <Icon name="phone" className="h-4 w-4 text-red-400" /> {formatPhone(site.phone)}
                    </a>
                  </li>
                )}
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className="flex items-center gap-3 text-text-0 hover:text-red-400">
                      <Icon name="whatsapp" className="h-4 w-4 text-red-400" /> Chat on WhatsApp
                    </a>
                  </li>
                )}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-text-2">
                Reporting a vulnerability in our systems? Use our <a href="/responsible-disclosure" className="text-red-400 underline decoration-red-400/40 underline-offset-2 hover:decoration-red-400">responsible disclosure policy</a>.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-bg-1 p-6">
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
            </div>
          </aside>
        </div>
      </section>

      <Band id="office" alt>
        <H2 id="office" eyebrow="Office and hours" description="Based in Pune, working with teams across India and in the Gulf, Europe, the Americas and Asia-Pacific.">
          Where to find us
        </H2>
        <div className="mt-10">
          <OfficeBlock />
        </div>
      </Band>

      <FaqSection faqs={faqs} title="Before you request a pentest quote" />
    </>
  )
}
