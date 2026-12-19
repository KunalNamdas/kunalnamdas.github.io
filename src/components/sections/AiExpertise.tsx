import { aiExpertise, focusSplit } from '@/data/home'
import { SectionHeading } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import { SpotlightCard } from '@/components/motion/SpotlightCard'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { cn } from '@/lib/utils'

const barColor = ['bg-red-500', 'bg-red-500/55', 'bg-red-500/25']

/** Eight AI & LLM security specialities, plus where engagement time goes. */
export function AiExpertise() {
  return (
    <section
      id="ai-expertise"
      aria-labelledby="expertise-title"
      className="border-line bg-bg-1 relative border-y py-20 md:py-28"
    >
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            eyebrow="AI & LLM expertise"
            title={<span id="expertise-title">Eight ways I break AI systems, so attackers can&rsquo;t</span>}
            description="Most of my work is AI and LLM security. Every area maps to the OWASP Top 10 for LLM Applications (2025), MITRE ATLAS or the NIST AI RMF."
          />

          <figure className="border-line bg-bg-0/60 rounded-2xl border p-5 lg:col-span-5">
            <figcaption className="text-text-2 font-mono text-[0.65rem] tracking-[0.18em] uppercase">
              Where my engagement time goes
            </figcaption>
            <div
              className="bg-bg-2 mt-4 flex h-2.5 overflow-hidden rounded-full"
              role="img"
              aria-label={focusSplit.map((f) => `${f.label} ${f.value}%`).join(', ')}
            >
              {focusSplit.map((f, i) => (
                <span key={f.label} className={cn('h-full', barColor[i])} style={{ width: `${f.value}%` }} />
              ))}
            </div>
            <ul className="mt-4 space-y-1.5 text-sm">
              {focusSplit.map((f, i) => (
                <li key={f.label} className="text-text-1 flex items-center gap-2.5">
                  <span aria-hidden className={cn('h-2 w-2 rounded-sm', barColor[i])} />
                  {f.label}
                  <span className="text-text-0 ml-auto font-mono">~{f.value}%</span>
                </li>
              ))}
            </ul>
          </figure>
        </div>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aiExpertise.map((x, i) => (
            <StaggerItem key={x.title}>
              <SpotlightCard className="group h-full p-5">
                <div className="flex items-center justify-between">
                  <span className="border-line bg-bg-2 text-text-1 grid h-10 w-10 place-items-center rounded-lg border transition-colors group-hover:border-red-500/50 group-hover:text-red-400">
                    <Icon name={x.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-text-2 font-mono text-[0.62rem]">0{i + 1}</span>
                </div>
                <h3 className="text-text-0 mt-5 font-semibold">{x.title}</h3>
                <p className="text-text-1 mt-2 text-sm leading-relaxed">{x.body}</p>
                <p className="mt-4 inline-block rounded border border-red-500/30 bg-red-500/[0.06] px-2 py-0.5 font-mono text-[0.62rem] text-red-400">
                  {x.tag}
                </p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
