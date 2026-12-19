import type { Metadata } from 'next'
import Link from '@/components/ui/SiteLink'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { posts } from '@/data/link-index'
import { Band, CardGrid, H2, PageHero, ProseSection } from '@/components/landing/blocks'
import { FactsVisual } from '@/components/company/visuals'
import { FaqSection } from '@/components/sections/FaqSection'
import { FinalCta } from '@/components/sections/FinalCta'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  title: 'Penetration Testing Pricing & Engagement Models | Zenforce',
  description: 'Penetration testing pricing explained: one-time tests, quarterly testing, annual retainers and continuous testing. What drives cost and how to get a quote.',
  path: '/pricing',
  ogImage: '/og/pricing',
})

type Model = { id: string; name: string; tag?: string; bestFor: string; how: string; includes: string[]; billing: string; featured?: boolean }

const models: Model[] = [
  {
    id: 'one-time',
    name: 'One-time assessment',
    bestFor: 'A launch, a customer security review, an audit deadline or a first baseline.',
    how: 'Scoped per asset: applications, APIs, mobile builds, IP ranges or cloud accounts.',
    includes: ['Manual-first testing of the agreed scope', 'Report with executive summary and fixes', 'Readout call with your engineers', 'One retest of reported findings'],
    billing: 'Fixed price per engagement.',
  },
  {
    id: 'quarterly',
    name: 'Quarterly testing',
    tag: 'For teams that ship weekly',
    bestFor: 'Products that change every sprint, where a yearly test goes stale quickly.',
    how: 'Four planned test windows a year, each focused on what changed since the last one.',
    includes: ['Everything in a one-time assessment, four times a year', 'Change-focused scoping each quarter', 'Trend view of findings across quarters', 'Priority scheduling'],
    billing: 'Fixed price per quarter.',
    featured: true,
  },
  {
    id: 'retainer',
    name: 'Annual retainer',
    bestFor: 'Organisations with several systems, compliance cycles and regulator deadlines to plan around.',
    how: 'A yearly plan covering testing, retests and advisory time, scheduled around your audit calendar.',
    includes: ['Planned testing across your estate', 'Compliance evidence mapped to your frameworks', 'Advisory hours for design reviews and questionnaires', 'Named team across the year'],
    billing: 'Annual fee, invoiced in instalments.',
  },
  {
    id: 'continuous',
    name: 'Continuous testing (PTaaS-style)',
    bestFor: 'Fast-moving SaaS and fintech teams that want testing alongside development.',
    how: 'Ongoing manual testing of new features and releases, with findings shared as they are verified.',
    includes: ['Findings delivered as they are confirmed', 'Retests on demand as fixes ship', 'Regular summary reports for audits', 'Direct line to your testers'],
    billing: 'Monthly subscription with a minimum term.',
  },
]

/** "Starting from" figures render only when real prices exist in site.ts (spec 7.9). */
const priceFor = (name: string) => site.pricing.find((p) => p.model.toLowerCase() === name.toLowerCase())
const money = (n: number, c: string) => new Intl.NumberFormat(c === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency: c, maximumFractionDigits: 0 }).format(n)

const drivers = [
  { title: 'Number and size of targets', body: 'Applications, API endpoints, mobile builds, IP addresses or cloud accounts. A login page with three roles is not the same as a platform with forty.' },
  { title: 'User roles and permissions', body: 'Each role multiplies the access-control checks. Multi-tenant products need tenant-isolation tests on top.' },
  { title: 'Access level', body: 'Grey-box testing with accounts and documentation finds more per day than black-box discovery.' },
  { title: 'Environment and windows', body: 'Production-only testing in narrow night windows takes longer than a staging environment available all day.' },
  { title: 'Compliance mapping', body: 'Mapping findings to PCI DSS, ISO 27001, SOC 2 or a regulator’s format adds reporting work.' },
  { title: 'Deadline', body: 'Urgent starts are possible, but a fixed audit date sometimes means more testers working in parallel.' },
]

const faqs = [
  { question: 'Why don’t you publish fixed penetration testing prices?', answer: 'Because two “web application tests” can differ tenfold in effort. A published price either overcharges small scopes or under-tests large ones. We give you a fixed quote after a free scoping call, usually within 24 hours.' },
  { question: 'Is the retest included in the price?', answer: 'Yes. One retest of the findings in the report is included in every engagement. Additional retest rounds or new scope are quoted separately.' },
  { question: 'Do quotes include taxes?', answer: 'Quotes for Indian clients are in INR and exclude GST, which is added at the applicable rate. International clients can be quoted in USD or another agreed currency.' },
  { question: 'Does the price include the certification audit?', answer: 'No. Certification audits are paid directly to the accredited certification body, and SOC reports to the licensed CPA firm. Our price covers readiness, testing and audit support.' },
  { question: 'Can I estimate the effort before talking to you?', answer: 'Yes. Our VAPT cost estimator gives an indicative effort in testing days based on your assets, roles and environment.' },
]

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Pricing', path: '/pricing' }]}
        eyebrow="Pricing"
        title="Penetration testing pricing that matches how you ship"
        highlight="Penetration testing pricing"
        intro="Penetration testing pricing should follow your scope and your release pace, not a one-size package. Choose the engagement model that fits, and we will fix the price in writing after a free 30-minute scoping call. Every model includes a readout call and one retest of reported findings."
        facts={[
          { label: 'Quote', value: 'Fixed, in writing' },
          { label: 'Turnaround', value: `Usually ${site.promises.quoteTurnaroundHours} hours` },
          { label: 'Retest', value: 'Included' },
          { label: 'Currency', value: 'INR, USD or local' },
        ]}
        primary={{ href: '/contact', label: 'Get a fixed quote' }}
        secondary={{ href: '/tools/vapt-cost-estimator', label: 'Estimate the effort' }}
        visual={
          <FactsVisual
            label="pricing · engagement models"
            aria="Penetration testing pricing models: one-time, quarterly, annual retainer and continuous testing"
            rows={models.map((m) => ({ k: m.name, v: m.billing.replace(/\.$/, ''), icon: m.id === 'one-time' ? 'target' : m.id === 'quarterly' ? 'radar' : m.id === 'retainer' ? 'shield' : 'bolt' }))}
            foot="Every model: NDA before scoping · readout call · one retest included"
          />
        }
      />

      <Band id="models" alt>
        <H2 id="models" eyebrow="Engagement models" description="Pick the rhythm that fits your release cycle and compliance calendar. You can move between models as you grow.">
          Four ways to buy penetration testing
        </H2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {models.map((m) => {
            const price = priceFor(m.name)
            return (
              <li key={m.id} className={cn('relative flex flex-col rounded-2xl border bg-bg-0 p-6', m.featured ? 'border-red-500/60 shadow-[0_30px_80px_-30px_rgb(225_6_0/0.6)]' : 'border-line')}>
                {m.tag && <span className="absolute -top-3 left-6 rounded-full bg-red-500 px-3 py-1 font-mono text-[0.6rem] tracking-wider text-white uppercase">{m.tag}</span>}
                <h3 className="font-display text-xl font-semibold text-text-0">{m.name}</h3>
                {price && (
                  <p className="mt-3 text-text-0">
                    <span className="text-xs text-text-2">Starting from </span>
                    <span className="font-display text-2xl font-semibold">{money(price.startingFrom, price.currency)}</span>
                    {price.note && <span className="block text-xs text-text-2">{price.note}</span>}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-text-1">
                  <span className="font-medium text-text-0">Best for: </span>
                  {m.bestFor}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-1">
                  <span className="font-medium text-text-0">How it’s scoped: </span>
                  {m.how}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                  {m.includes.map((i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-text-1">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      {i}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-mono text-[0.68rem] text-text-2">{m.billing}</p>
                <Button href={`/contact?model=${m.id}`} variant={m.featured ? 'primary' : 'ghost'} className="mt-5 w-full" data-event="cta_click">
                  Get a quote
                </Button>
              </li>
            )
          })}
        </ul>
      </Band>

      <ProseSection
        id="how-priced"
        eyebrow="How quotes work"
        title="How penetration testing pricing is worked out"
        body={[
          'Penetration testing is priced on effort: the number of tester-days needed to cover your scope properly. During the scoping call we look at what you want tested, how many user roles exist, which environment we can use and when you need the report. From that we estimate the days, and the quote is fixed. If the scope changes, we agree the change in writing before doing extra work.',
          'Be wary of very low prices for a “full VAPT”. A scan can be run in an hour; testing a real application’s access control and business logic cannot. Ask any provider how many tester-days a quote includes and whether findings are manually verified.',
        ]}
        glance={[
          { label: 'Price basis', value: 'Tester-days for the agreed scope' },
          { label: 'Fixed after', value: 'Free 30-minute scoping call' },
          { label: 'Changes', value: 'Agreed in writing first' },
          { label: 'Read more', value: posts.vaptCost.title },
        ]}
      />

      <CardGrid id="drivers" eyebrow="Cost drivers" title="What changes the price" items={drivers} alt />

      <Band id="estimate">
        <div className="grid gap-8 rounded-3xl border border-line bg-bg-1 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <h2 id="estimate" className="text-2xl font-bold md:text-3xl">See the effort before you talk to anyone</h2>
            <p className="mt-3 max-w-2xl text-text-1">
              The VAPT cost estimator turns your assets, roles and environment into an indicative number of testing days. For the full picture of what moves the cost, read{' '}
              <Link href={posts.vaptCost.href} className="text-red-400 underline decoration-red-400/40 underline-offset-2 hover:decoration-red-400">{posts.vaptCost.title.toLowerCase()}</Link>.
            </p>
          </div>
          <Button href="/tools/vapt-cost-estimator" size="lg" arrow>
            Open the estimator
          </Button>
        </div>
      </Band>

      <FaqSection faqs={faqs} title="Pricing FAQs" />
      <FinalCta title="Get a fixed quote before" highlight="attackers" suffix=" find the gaps." />
    </>
  )
}
