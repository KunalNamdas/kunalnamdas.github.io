import type { Finding } from '@/data/sample-report'
import { cn } from '@/lib/utils'

/** Cell tint from likelihood × impact (1–25). */
function tone(score: number) {
  if (score >= 20) return 'bg-sev-critical/35'
  if (score >= 12) return 'bg-sev-high/30'
  if (score >= 6) return 'bg-sev-medium/20'
  return 'bg-sev-low/15'
}

/**
 * 5×5 risk heat-map (likelihood × business impact). Finding IDs link to
 * their detail sections. A list version follows for screen readers.
 */
export function HeatMap({ findings, className }: { findings: Finding[]; className?: string }) {
  const levels = [5, 4, 3, 2, 1] as const
  return (
    <figure className={className}>
      <div className="flex gap-3">
        <div aria-hidden className="flex w-4 items-center justify-center">
          <span className="text-text-2 -rotate-90 font-mono text-[0.6rem] tracking-[0.2em] whitespace-nowrap uppercase">
            Business impact →
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div aria-hidden className="grid grid-cols-5 gap-1">
            {levels.map((impact) =>
              [1, 2, 3, 4, 5].map((likelihood) => {
                const here = findings.filter((f) => f.impact === impact && f.likelihood === likelihood)
                return (
                  <div
                    key={`${impact}-${likelihood}`}
                    className={cn(
                      'flex aspect-square flex-wrap content-center items-center justify-center gap-0.5 rounded-md p-0.5',
                      tone(impact * likelihood),
                    )}
                  >
                    {here.map((f) => (
                      <a
                        key={f.id}
                        href={`#${f.id.toLowerCase()}`}
                        tabIndex={-1}
                        className="bg-bg-0/80 text-text-0 rounded px-1 font-mono text-[0.55rem] font-semibold hover:bg-red-500 sm:text-[0.62rem]"
                      >
                        {f.id.replace('F-', '')}
                      </a>
                    ))}
                  </div>
                )
              }),
            )}
          </div>
          <p
            aria-hidden
            className="text-text-2 mt-2 text-center font-mono text-[0.6rem] tracking-[0.2em] uppercase"
          >
            Likelihood →
          </p>
        </div>
      </div>
      <figcaption className="text-text-2 mt-3 text-xs">
        Risk heat-map: each number is a finding, placed by likelihood and business impact.
      </figcaption>
      <ul className="sr-only">
        {findings.map((f) => (
          <li key={f.id}>
            <a href={`#${f.id.toLowerCase()}`}>
              {f.id}: likelihood {f.likelihood} of 5, impact {f.impact} of 5
            </a>
          </li>
        ))}
      </ul>
    </figure>
  )
}
