import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { renderToFile } from '@react-pdf/renderer'
import { downloads } from '@/lib/downloads'
import { checklists } from '@/data/checklists'
import { SampleReportPdf } from './SampleReportPdf'
import { ChecklistPdf } from './ChecklistPdf'

/** Entry bundled by scripts/build-pdfs.mjs. Writes every gated PDF to outDir. */
export async function buildAll(outDir: string) {
  await mkdir(outDir, { recursive: true })
  const jobs: [string, React.ReactElement][] = [
    [downloads['sample-vapt-report'].file, <SampleReportPdf key="r" />],
    ...checklists.map((l): [string, React.ReactElement] => [downloads[l.id].file, <ChecklistPdf key={l.id} list={l} />]),
  ]
  const failed: string[] = []
  for (const [file, doc] of jobs) {
    const out = path.join(outDir, file)
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- renderToFile expects a <Document> element
      await renderToFile(doc as any, out)
      console.log(`  ✓ ${file}`)
    } catch (e) {
      failed.push(file)
      console.error(`  ✗ ${file}: ${e instanceof Error ? e.message : e}`)
    }
  }
  if (failed.length) throw new Error(`PDF generation failed for: ${failed.join(", ")}`)
  return jobs.length
}
