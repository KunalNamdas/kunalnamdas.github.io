/**
 * Gated downloads. PDFs are generated at build time by scripts/build-pdfs.mjs
 * into .generated/downloads (outside /public, so they are never served
 * directly) and released by POST /api/download after the form is submitted.
 * Client-safe: no fs or zod here.
 */
export const downloads = {
  'sample-vapt-report': { file: 'zenforce-sample-vapt-report-northwind-pay.pdf', title: 'Sample VAPT report (Northwind Pay — fictional)' },
  'checklist-web-app': { file: 'zenforce-web-application-security-checklist.pdf', title: 'Web application security checklist' },
  'checklist-api': { file: 'zenforce-api-security-checklist.pdf', title: 'API security checklist' },
  'checklist-cloud': { file: 'zenforce-cloud-security-checklist.pdf', title: 'Cloud security checklist' },
  'checklist-iso-27001': { file: 'zenforce-iso-27001-readiness-checklist.pdf', title: 'ISO 27001 readiness checklist' },
  'checklist-soc-2': { file: 'zenforce-soc-2-readiness-checklist.pdf', title: 'SOC 2 readiness checklist' },
  'checklist-dpdp': { file: 'zenforce-dpdp-act-readiness-checklist.pdf', title: 'DPDP Act readiness checklist' },
  'checklist-llm': { file: 'zenforce-llm-application-security-checklist.pdf', title: 'LLM application security checklist' },
} as const

export type DownloadId = keyof typeof downloads
export const downloadIds = Object.keys(downloads) as [DownloadId, ...DownloadId[]]
