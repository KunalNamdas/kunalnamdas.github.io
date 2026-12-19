import Link from '@/components/ui/SiteLink'
import { services } from '@/data/home'
import { SectionHeading } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { MockupChat } from '@/components/mockups/MockupChat'
import { ServiceIcon } from './ServiceIcon'
import { cn } from '@/lib/utils'

/** Services grid: AI & LLM security first, with spotlight cards and a wide LLM card. */
export function ServicesGrid() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What I test"
            title={<span id="services-title">From the prompt down to the domain controller</span>}
            description="AI and LLM security first, then red teaming, then web, API, network and cloud. Every engagement is hands-on and led by the person you talk to."
          />
          <Link
            href="/cybersecurity"
            className="group text-text-0 inline-flex shrink-0 items-center gap-2 text-sm font-medium hover:text-red-400"
          >
            All services{' '}
            <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <StaggerItem key={s.href} className={cn(s.wide && 'md:col-span-2')}>
              <SpotlightCard
                beam={s.wide}
                className={cn(
                  'group h-full p-6 md:p-7',
                  s.wide && 'via-bg-2 to-bg-2 bg-gradient-to-br from-red-500/[0.09]',
                )}
              >
                <div className={cn(s.wide && 'grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center')}>
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <ServiceIcon name={s.icon} />
                      {s.badge && <Badge variant="red">{s.badge}</Badge>}
                    </div>
                    <h3 className={cn('mt-6 font-semibold', s.wide ? 'text-2xl md:text-3xl' : 'text-xl')}>
                      <Link
                        href={s.href}
                        className="after:absolute after:inset-0 after:z-[2] after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-red-400"
                      >
                        {s.title}
                      </Link>
                    </h3>
                    <p className="text-text-1 mt-3 text-[0.95rem] leading-relaxed">{s.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Standards">
                      {s.tags.map((t) => (
                        <li
                          key={t}
                          className="border-line bg-bg-1 text-text-2 rounded-md border px-2 py-0.5 font-mono text-[0.68rem]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <span
                      aria-hidden
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-red-400 transition-all duration-300 lg:-translate-x-2 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
                    >
                      Learn more <Icon name="arrow" className="h-4 w-4" />
                    </span>
                  </div>
                  {s.wide && <MockupChat className="hidden sm:block" />}
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
          <StaggerItem className="lg:hidden">
            <Link
              href="/cybersecurity"
              className="border-line-strong flex h-full min-h-40 flex-col justify-between rounded-2xl border border-dashed p-6 transition-colors hover:border-red-400/60"
            >
              <span className="text-text-2 font-mono text-xs tracking-[0.2em] uppercase">More</span>
              <span className="font-display text-text-0 flex items-center gap-2 text-xl font-semibold">
                Mobile, code review and more <Icon name="arrow" className="h-5 w-5" />
              </span>
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
