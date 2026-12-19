import type { ComplianceContent } from '../landing-types'
import { iso27001 } from './iso-27001'
import { soc1 } from './soc-1'
import { soc2 } from './soc-2'
import { hipaa } from './hipaa'
import { pciDss } from './pci-dss'
import { dpdpAct } from './dpdp-act'
import { gdpr } from './gdpr'
import { certIn } from './cert-in'
import { sebiCscrf } from './sebi-cscrf'
import { rbi } from './rbi'
import { irdai } from './irdai'
import { iso42001 } from './iso-42001'
import { nistCsf } from './nist-csf'
import { gapAssessment } from './gap-assessment'
import { vendorRisk } from './vendor-risk-assessment'

/** All compliance pages (spec 7.4), in hub display order. */
export const compliance: ComplianceContent[] = [
  iso27001,
  soc2,
  soc1,
  dpdpAct,
  certIn,
  sebiCscrf,
  rbi,
  irdai,
  pciDss,
  hipaa,
  gdpr,
  iso42001,
  nistCsf,
  gapAssessment,
  vendorRisk,
]

const byPath = new Map(compliance.map((c) => [c.path, c]))

export function getCompliance(path: string): ComplianceContent | undefined {
  return byPath.get(path)
}

export function complianceMetadata(c: ComplianceContent) {
  return { title: c.meta.title, description: c.meta.description, path: c.path, ogImage: `/og${c.path}` }
}
