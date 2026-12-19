import { SectionHeading } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { FindingShowcase } from './FindingShowcase'

/** Section 8.9 wrapper: copy + the flipping finding card. */
export function FindingSection() {
  return (
    <section aria-labelledby="finding-title" className="relative py-20 md:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="What a finding looks like"
            title={<span id="finding-title">Proof. Fix. Retest. Every time.</span>}
            description="No vague “consider improving access controls”. Every finding shows exactly how I got in, what it means for the business, the code-level fix, and my verification that the fix works."
          />
          <ul className="text-text-1 mt-8 space-y-3">
            {[
              'Reproducible steps with request/response evidence',
              'Business impact your leadership understands',
              'Fix guidance your developers can ship today',
              'Retest status your auditors can rely on',
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 text-red-400" />
                {t}
              </li>
            ))}
          </ul>
          <Button href="/resources/sample-security-report" variant="ghost" className="mt-8" arrow>
            See the full sample report
          </Button>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <FindingShowcase />
        </div>
      </div>
    </section>
  )
}
