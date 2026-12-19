import { comparison, type Cell } from '@/data/home'
import { SectionHeading } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

function CellView({ v, highlight }: { v: Cell; highlight?: boolean }) {
  if (v === 'yes')
    return (
      <span className={cn('inline-flex items-center gap-1.5', highlight ? 'text-text-0' : 'text-text-1')}>
        <Icon name="check" className={cn('h-5 w-5', highlight ? 'text-red-400' : 'text-text-2')} />
        <span className="sr-only">Yes</span>
      </span>
    )
  if (v === 'no')
    return (
      <span className="text-text-2 inline-flex items-center">
        <Icon name="close" className="h-4 w-4" />
        <span className="sr-only">No</span>
      </span>
    )
  if (v === 'partial') return <span className="text-text-2 text-xs">Sometimes</span>
  return <span className="text-text-2 text-xs">{v}</span>
}

/** Automated scanner vs typical VAPT vendor vs working with Kunal. */
export function WhyMe() {
  return (
    <section aria-labelledby="why-title" className="border-line bg-bg-1 relative border-y py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow="Why work with me"
          title={
            <span id="why-title">A tester who reads your agent&rsquo;s tool list, not just your headers</span>
          }
          description="Scanners are useful, and I use them too. But they can’t reason about prompts, agents or business logic, and they won’t sit with your developers until the fix is right."
        />
        <div
          className="border-line bg-bg-0/60 mx-auto mt-12 max-w-4xl overflow-x-auto rounded-2xl border"
          data-lenis-prevent-horizontal
        >
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparison of automated scanners, typical pentest vendors and Kunal Namdas
            </caption>
            <thead>
              <tr className="border-line border-b">
                <th scope="col" className="text-text-2 w-[44%] px-4 py-4 font-medium md:px-6">
                  Capability
                </th>
                <th scope="col" className="text-text-1 px-3 py-4 text-center font-medium">
                  Automated scanner
                </th>
                <th scope="col" className="text-text-1 px-3 py-4 text-center font-medium">
                  Typical pentest vendor
                </th>
                <th
                  scope="col"
                  className="font-display text-text-0 relative bg-red-500/10 px-3 py-4 text-center font-semibold"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-red-500" />
                  Kunal
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((r) => (
                <tr key={r.feature} className="border-line border-b last:border-0">
                  <th scope="row" className="text-text-0 px-4 py-3.5 font-normal md:px-6">
                    {r.feature}
                  </th>
                  <td className="px-3 py-3.5 text-center">
                    <CellView v={r.scanner} />
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    <CellView v={r.vendor} />
                  </td>
                  <td className="bg-red-500/10 px-3 py-3.5 text-center">
                    <CellView v={r.kunal} highlight />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-text-2 mx-auto mt-4 max-w-4xl text-center text-xs">
          “Typical VAPT vendor” describes common market practice. Individual providers vary.
        </p>
      </div>
    </section>
  )
}
