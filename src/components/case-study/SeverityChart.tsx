'use client'

import { useReducedMotionSafe } from '@/lib/use-reduced-motion'
import * as m from 'motion/react-m'
import type { Severity } from '@/components/ui/Badge'

const order: Severity[] = ['critical', 'high', 'medium', 'low', 'info']
const label: Record<Severity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
  info: 'Info',
}
const bar: Record<Severity, string> = {
  critical: 'bg-sev-critical',
  high: 'bg-sev-high',
  medium: 'bg-sev-medium',
  low: 'bg-sev-low',
  info: 'bg-sev-info',
}

/**
 * Horizontal bar chart of findings by severity. Bars grow on first view.
 * The numbers are always printed, so the chart never relies on colour alone,
 * and a visually hidden table carries the same data for screen readers.
 */
export function SeverityChart({
  findings,
  title = 'Findings by severity',
  className,
}: {
  findings: { severity: Severity }[]
  title?: string
  className?: string
}) {
  const reduced = useReducedMotionSafe()
  const counts = order.map((s) => ({ s, n: findings.filter((f) => f.severity === s).length }))
  const max = Math.max(1, ...counts.map((c) => c.n))
  return (
    <figure className={className}>
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="text-text-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">{title}</span>
        <span className="text-text-1 font-mono text-xs">{findings.length} total</span>
      </figcaption>
      <m.div
        aria-hidden
        className="mt-5 grid gap-3"
        initial="hidden"
        animate={reduced ? 'show' : undefined}
        whileInView="show"
        viewport={{ once: true }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {counts.map(({ s, n }) => (
          <div key={s} className="grid grid-cols-[4.5rem_1fr_1.5rem] items-center gap-3">
            <span className="text-text-1 font-mono text-[0.7rem]">{label[s]}</span>
            <span className="bg-bg-2 h-2.5 overflow-hidden rounded-full">
              <m.span
                className={`block h-full origin-left rounded-full ${bar[s]}`}
                style={{ width: `${(n / max) * 100}%` }}
                variants={{
                  hidden: { scaleX: 0 },
                  show: { scaleX: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
                }}
              />
            </span>
            <span className="text-text-0 text-right font-mono text-sm font-semibold">{n}</span>
          </div>
        ))}
      </m.div>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {counts.map(({ s, n }) => (
            <tr key={s}>
              <th scope="row">{label[s]}</th>
              <td>{n}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
