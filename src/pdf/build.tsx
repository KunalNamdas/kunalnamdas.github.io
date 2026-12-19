import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { renderToFile } from '@react-pdf/renderer'
import { sampleReports } from '@/data/sample-reports'
import { SampleReportPdf } from './SampleReportPdf'

/** Entry bundled by scripts/build-pdfs.mjs. Writes every sample report PDF to outDir. */
export async function buildAll(outDir: string) {
  await mkdir(outDir, { recursive: true })
  const failed: string[] = []
  for (const entry of sampleReports) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- renderToFile expects a <Document> element
      await renderToFile((<SampleReportPdf entry={entry} />) as any, path.join(outDir, entry.file))
      console.log(`  ✓ ${entry.file}`)
    } catch (e) {
      failed.push(entry.file)
      console.error(`  ✗ ${entry.file}: ${e instanceof Error ? e.message : e}`)
    }
  }
  if (failed.length) throw new Error(`PDF generation failed for: ${failed.join(', ')}`)
  return sampleReports.length
}
