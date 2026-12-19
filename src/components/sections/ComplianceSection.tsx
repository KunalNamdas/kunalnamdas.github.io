import { SectionHeading } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { ComplianceChips } from './ComplianceChips'

/** Section 8.7 wrapper (server): heading + interactive chips. */
export function ComplianceSection() {
  return (
    <section id="compliance" aria-labelledby="compliance-title" className="relative py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Compliance"
            title={<span id="compliance-title">Built for regulated India. Ready for the world.</span>}
            description="We get you audit-ready and stay with you through the audit. Certificates come from accredited bodies and SOC reports from licensed CPA firms. A pentest alone does not make you compliant, and we will tell you exactly what else you need."
          />
          <Button href="/tools/framework-finder" variant="ghost" className="shrink-0">
            Which framework do I need?
          </Button>
        </div>
        <div className="mt-12">
          <ComplianceChips />
        </div>
      </div>
    </section>
  )
}
