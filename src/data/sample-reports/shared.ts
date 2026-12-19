/**
 * Helpers shared by the per-service sample reports. Every company in these
 * reports is fictional, every host uses the reserved .example domain, and
 * every person is a role. Every CVSS v4.0 base score was checked against
 * FIRST's v4.0 scoring logic.
 */
import { report as webReport, type SampleReport } from '@/data/sample-report'

export const cwe = (n: number) => `https://cwe.mitre.org/data/definitions/${n}.html`
export const cheat = (slug: string) => `https://cheatsheetseries.owasp.org/cheatsheets/${slug}.html`
export const apiTop10 = (slug: string) => `https://owasp.org/API-Security/editions/2023/en/${slug}/`
export const llmTop10 = (slug: string) => `https://genai.owasp.org/llmrisk/${slug}/`
export const attack = (id: string) => `https://attack.mitre.org/techniques/${id.replace('.', '/')}/`

/** Same rating model in every report. */
export const rating: SampleReport['rating'] = webReport.rating

export function versions(draft: string, final: string, retest: string): SampleReport['versions'] {
  return [
    { version: '0.9', date: draft, change: 'Draft for technical review', by: 'Lead tester' },
    { version: '1.0', date: final, change: 'Final report issued', by: 'Engagement lead' },
    { version: '1.1', date: retest, change: 'Retest results and retest letter added', by: 'Lead tester' },
  ]
}

export function distribution(
  company: string,
  extra: { role: string; copy: string }[] = [],
): SampleReport['distribution'] {
  return [
    { role: `CTO, ${company}`, copy: 'Full report' },
    ...extra,
    { role: 'Engagement lead (Kunal Namdas)', copy: 'Full report (retained 3 years, encrypted)' },
  ]
}

export const commonRules = [
  'Critical findings reported to the named technical contact within 4 hours by phone and encrypted email.',
  'No data retained after proof; screenshots redacted; evidence stored encrypted and deleted after the retention period.',
  'Either party could pause testing at any time through the agreed emergency contact.',
]

export const ptes = {
  name: 'PTES',
  use: 'Engagement phases: pre-engagement, intelligence gathering, threat modelling, exploitation, reporting.',
  href: 'http://www.pentest-standard.org/',
}
export const nist115 = {
  name: 'NIST SP 800-115',
  use: 'Technical guide to information security testing; planning, execution and post-test activities.',
  href: 'https://csrc.nist.gov/pubs/sp/800/115/final',
}
