import { site, has } from '@/config/site'
import { promises, standards } from '@/data/home'
import { Marquee } from '@/components/motion/Marquee'
import { CountUp } from '@/components/motion/CountUp'

/**
 * Standards marquee + numbers. Stats render ONLY if real, verified stats exist
 * in site.ts; otherwise service promises (clearly not statistics).
 */
export function ProofStrip() {
  const hasStats = has(site.stats)

  return (
    <section aria-label="Frameworks and track record" className="relative border-y border-line bg-bg-1/60">
      <div className="container-site py-8">
        <p className="mb-5 text-center font-mono text-[0.7rem] tracking-[0.2em] text-text-2 uppercase">Every test mapped to the frameworks attackers and defenders use</p>
        <Marquee label="Security standards and frameworks" duration={34}>
          {standards.map((s) => (
            <span key={s} className="flex items-center gap-3 font-display text-lg font-semibold whitespace-nowrap text-text-2 md:text-xl">
              <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-red-500/70" />
              {s}
            </span>
          ))}
        </Marquee>
      </div>

      <div className="border-t border-line">
        <dl className="container-site grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
          {(hasStats
            ? site.stats.map((s) => ({ value: s.value as number | null, suffix: s.suffix ?? '', decimals: s.decimals ?? 0, label: s.label, display: undefined as string | undefined }))
            : promises.map((p) => ({ value: p.value as number | null, suffix: 'suffix' in p ? p.suffix : '', decimals: 0, label: p.label, display: 'display' in p ? p.display : undefined }))
          ).map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse gap-1 px-2 py-7 text-center md:px-6 ${i % 2 === 0 ? 'border-r border-line md:border-r-0' : ''} ${i < 2 ? 'border-b border-line md:border-b-0' : ''}`}>
              <dt className="text-xs leading-snug text-text-1 md:text-sm">{s.label}</dt>
              <dd className="font-display text-4xl font-bold text-text-0 md:text-5xl">
                {s.value != null ? <CountUp to={s.value} suffix={s.suffix} decimals={s.decimals} /> : s.display}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
