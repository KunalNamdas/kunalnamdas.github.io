import { Frame } from '@/components/landing/visuals'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

/** Key/value card: company facts, engagement terms, partner types. */
export function FactsVisual({ label, aria, rows, foot }: { label: string; aria: string; rows: { k: string; v: string; icon?: IconName }[]; foot?: string }) {
  return (
    <figure aria-label={aria}>
      <Frame label={label}>
        <dl className="divide-y divide-line">
          {rows.map((r) => (
            <div key={r.k} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <dt className="flex min-w-0 flex-1 items-center gap-3 text-sm text-text-2">
                {r.icon && (
                  <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-bg-0 text-red-400">
                    <Icon name={r.icon} className="h-4 w-4" />
                  </span>
                )}
                {r.k}
              </dt>
              <dd className="text-right text-sm font-medium text-text-0">{r.v}</dd>
            </div>
          ))}
        </dl>
        {foot && <p className="mt-5 border-t border-line pt-4 font-mono text-[0.65rem] leading-relaxed text-text-2">{foot}</p>}
      </Frame>
    </figure>
  )
}

/** Vertical flow with a connecting line: the 7 steps, the data lifecycle, a hiring process. */
export function FlowVisual({ label, aria, steps, active, foot }: { label: string; aria: string; steps: { title: string; note?: string }[]; active?: number; foot?: string }) {
  return (
    <figure aria-label={aria}>
      <Frame label={label}>
        <ol className="relative space-y-3">
          <span aria-hidden className="absolute top-3 bottom-3 left-[0.95rem] w-px bg-gradient-to-b from-red-500 via-red-500/40 to-line" />
          {steps.map((s, i) => {
            const done = active === undefined || i < active
            return (
              <li key={s.title} className="relative flex items-start gap-3.5">
                <span
                  className={cn(
                    'relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[0.65rem]',
                    done ? 'border-red-500/60 bg-bg-1 text-red-400' : 'border-line bg-bg-0 text-text-2',
                    i === active && 'border-red-500 bg-red-500 text-white shadow-[0_0_24px_rgb(225_6_0/0.6)]',
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 pt-1">
                  <span className="block text-sm font-medium text-text-0">{s.title}</span>
                  {s.note && <span className="mt-0.5 block text-xs leading-relaxed text-text-2">{s.note}</span>}
                </span>
              </li>
            )
          })}
        </ol>
        {foot && <p className="mt-5 border-t border-line pt-4 font-mono text-[0.65rem] leading-relaxed text-text-2">{foot}</p>}
      </Frame>
    </figure>
  )
}
