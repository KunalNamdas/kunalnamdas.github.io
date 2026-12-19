import type { Metadata } from 'next'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { GridBackground, RedGlow } from '@/components/backgrounds/Backgrounds'
import { ThankYouTracker } from '@/components/conversion/ThankYouTracker'
import { Button } from '@/components/ui/Button'
import { Icon, type IconName } from '@/components/ui/Icon'
import Link from '@/components/ui/SiteLink'

export const metadata: Metadata = pageMetadata({
  title: 'Thank You: Your Request Is With Our Team | Zenforce',
  description: 'Thanks for contacting Zenforce. What happens next: a reply from a security engineer, an NDA, a short scoping call and a fixed quote. See the sample report.',
  path: '/thank-you',
  noindex: true,
  follow: true,
})

const cal = process.env.NEXT_PUBLIC_CAL_LINK || ''

const nextSteps = [
  { title: `Reply within ${site.promises.replyWithinBusinessHours} business hours`, body: 'A security engineer reads your request and replies, usually with a couple of questions or times for a call.' },
  { title: 'NDA, then a 30-minute scoping call', body: 'We sign an NDA first, then talk through your product, roles, environment and deadline.' },
  { title: `Fixed quote, usually within ${site.promises.quoteTurnaroundHours} hours`, body: 'A written scope and price. No surprises later: changes are agreed in writing before any extra work.' },
]

const reads: { href: string; title: string; body: string; icon: IconName }[] = [
  { href: '/resources/sample-security-report', title: 'Sample VAPT report', body: 'See exactly what you will receive, finding by finding.', icon: 'doc' },
  { href: '/company/methodology', title: 'Our methodology', body: 'Seven steps from scoping to retest evidence.', icon: 'radar' },
  { href: '/company/trust', title: 'How we handle your data', body: 'NDA, minimal access, encryption and deletion.', icon: 'lock' },
  { href: '/case-studies', title: 'Case studies', body: 'Illustrative engagements, from first finding to fix.', icon: 'target' },
]

export default function Page() {
  return (
    <>
      <ThankYouTracker />
      <section aria-labelledby="page-title" className="relative overflow-hidden pt-[var(--header-h)]">
        <GridBackground />
        <RedGlow className="top-0 left-1/2 h-[40rem] w-[60rem] -translate-x-1/2" intensity={0.3} />
        <div className="container-site relative grid gap-12 pt-14 pb-20 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-success/50 bg-success/10 text-success">
              <Icon name="check" className="h-7 w-7" />
            </span>
            <h1 id="page-title" className="mt-8 text-[2.3rem] leading-[1.05] font-bold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              Thanks. Your request is with <span className="text-gradient-red">our team</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-1">
              A copy of what you sent is in our inbox, and a real person will read it. Here is what happens next.
            </p>
            <ol className="mt-10 grid gap-5">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-2xl border border-line bg-bg-1/80 p-5 backdrop-blur-sm">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-red-500 font-mono text-sm font-semibold text-white">{i + 1}</span>
                  <span>
                    <span className="block font-semibold text-text-0">{s.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-text-1">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              {cal ? (
                <Button href={cal} size="lg" arrow data-event="calendar_open">
                  Skip the wait: book the call now
                </Button>
              ) : (
                <Button href="/resources/sample-security-report" size="lg" arrow>
                  See the sample report
                </Button>
              )}
              <Button href="/" size="lg" variant="ghost">
                Back to home
              </Button>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <h2 className="font-mono text-xs tracking-[0.2em] text-text-2 uppercase">While you wait</h2>
            <ul className="mt-5 grid gap-3">
              {reads.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="group flex gap-4 rounded-2xl border border-line bg-bg-1 p-5 transition-colors hover:border-red-400/50">
                    <Icon name={r.icon} className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                    <span>
                      <span className="block font-semibold text-text-0 group-hover:text-red-400">{r.title}</span>
                      <span className="mt-1 block text-sm text-text-1">{r.body}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
