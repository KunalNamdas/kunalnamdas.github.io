import Link from '@/components/ui/SiteLink'
import { industries } from '@/data/home'
import { SectionHeading } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { cn } from '@/lib/utils'

/** Section 8.11: industries bento grid. */
export function Industries() {
  return (
    <section aria-labelledby="industries-title" className="relative border-t border-line bg-bg-1 py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Industries"
          title={<span id="industries-title">Testing shaped by your regulator and your attackers</span>}
          description="Every industry has its own crown jewels and its own rulebook. We start from both."
        />
        <Stagger className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => (
            <StaggerItem key={ind.href} className={cn(ind.span)}>
              <SpotlightCard className="group flex h-full flex-col p-6">
                <h3 className="text-xl font-semibold">
                  <Link href={ind.href} className="after:absolute after:inset-0 after:z-[2] after:rounded-2xl">
                    {ind.name}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-1">{ind.body}</p>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Relevant regulations">
                    {ind.regs.map((r) => (
                      <li key={r} className="rounded-md border border-line bg-bg-1 px-2 py-0.5 font-mono text-[0.65rem] text-text-2">{r}</li>
                    ))}
                  </ul>
                  <Icon name="arrow" className="h-5 w-5 shrink-0 text-text-2 transition-all group-hover:translate-x-1 group-hover:text-red-400" />
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
          <StaggerItem className="lg:col-span-2">
            <Link href="/industries" className="flex h-full min-h-36 flex-col justify-between rounded-2xl border border-dashed border-line-strong p-6 transition-colors hover:border-red-400/60">
              <span className="font-mono text-xs tracking-[0.2em] text-text-2 uppercase">+3 more</span>
              <span className="flex items-center gap-2 font-display text-lg font-semibold text-text-0">Insurance, EdTech, Government <Icon name="arrow" className="h-5 w-5" /></span>
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
