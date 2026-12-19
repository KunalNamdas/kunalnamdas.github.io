import { Frame } from '@/components/landing/visuals'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

/** Key/value card: company facts, engagement terms, partner types. */
export function FactsVisual({
  label,
  aria,
  rows,
  foot,
}: {
  label: string
  aria: string
  rows: { k: string; v: string; icon?: IconName }[]
  foot?: string
}) {
  return (
    <figure aria-label={aria}>
      <Frame label={label}>
        <dl className="divide-line divide-y">
          {rows.map((r) => (
            <div key={r.k} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <dt className="text-text-2 flex min-w-0 flex-1 items-center gap-3 text-sm">
                {r.icon && (
                  <span
                    aria-hidden
                    className="border-line bg-bg-0 grid h-8 w-8 shrink-0 place-items-center rounded-lg border text-red-400"
                  >
                    <Icon name={r.icon} className="h-4 w-4" />
                  </span>
                )}
                {r.k}
              </dt>
              <dd className="text-text-0 text-right text-sm font-medium">{r.v}</dd>
            </div>
          ))}
        </dl>
        {foot && (
          <p className="border-line text-text-2 mt-5 border-t pt-4 font-mono text-[0.65rem] leading-relaxed">
            {foot}
          </p>
        )}
      </Frame>
    </figure>
  )
}

/** Vertical flow with a connecting line: the 7 steps, the data lifecycle, a hiring process. */
export function FlowVisual({
  label,
  aria,
  steps,
  active,
  foot,
}: {
  label: string
  aria: string
  steps: { title: string; note?: string }[]
  active?: number
  foot?: string
}) {
  return (
    <figure aria-label={aria}>
      <Frame label={label}>
        <ol className="relative space-y-3">
          <span
            aria-hidden
            className="to-line absolute top-3 bottom-3 left-[0.95rem] w-px bg-gradient-to-b from-red-500 via-red-500/40"
          />
          {steps.map((s, i) => {
            const done = active === undefined || i < active
            return (
              <li key={s.title} className="relative flex items-start gap-3.5">
                <span
                  className={cn(
                    'relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[0.65rem]',
                    done ? 'bg-bg-1 border-red-500/60 text-red-400' : 'border-line bg-bg-0 text-text-2',
                    i === active && 'border-red-500 bg-red-500 text-white shadow-[0_0_24px_rgb(225_6_0/0.6)]',
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 pt-1">
                  <span className="text-text-0 block text-sm font-medium">{s.title}</span>
                  {s.note && (
                    <span className="text-text-2 mt-0.5 block text-xs leading-relaxed">{s.note}</span>
                  )}
                </span>
              </li>
            )
          })}
        </ol>
        {foot && (
          <p className="border-line text-text-2 mt-5 border-t pt-4 font-mono text-[0.65rem] leading-relaxed">
            {foot}
          </p>
        )}
      </Frame>
    </figure>
  )
}
