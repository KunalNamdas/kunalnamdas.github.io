import type { SolutionContent } from '../landing-types'
import { preLaunchSecurity } from './pre-launch-security'
import { customerSecurityReview } from './customer-security-review'
import { complianceReadiness } from './compliance-readiness'
import { cloudSecurity } from './cloud-security'
import { securityLeadership } from './security-leadership'
import { paymentSecurity } from './payment-security'

/** "By challenge" solution pages, in nav order. */
export const solutions: SolutionContent[] = [preLaunchSecurity, customerSecurityReview, complianceReadiness, cloudSecurity, securityLeadership, paymentSecurity]

const byPath = new Map(solutions.map((s) => [s.path, s]))

export function getSolution(path: string): SolutionContent | undefined {
  return byPath.get(path)
}

export function solutionMetadata(s: SolutionContent) {
  return { title: s.meta.title, description: s.meta.description, path: s.path, ogImage: `/og${s.path}` }
}
