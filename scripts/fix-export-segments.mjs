/**
 * Windows-only fix for `output: 'export'` segment prefetch files.
 *
 * next/dist/export/index.js builds each segment file name with
 * convertSegmentPathToStaticExportFilename(), which replaces only "/" with ".".
 * On Windows the collected segment paths use "\", so a file the client router
 * requests as  out/contact/__next.contact.__PAGE__.txt
 * is written as out/contact/__next.contact/__PAGE__.txt  (a folder), and every
 * client-side prefetch of a nested route 404s. Linux builds (GitHub Actions)
 * are unaffected; this script is a no-op there.
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'

const OUT = path.resolve('out')

async function flatten(dir) {
  let moved = 0
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (!entry.isDirectory()) continue
    if (entry.name.startsWith('__next.')) {
      for (const file of await walk(full)) {
        const rel = path.relative(full, file).split(path.sep).join('.')
        await fs.rename(file, path.join(dir, `${entry.name}.${rel}`))
        moved++
      }
      await fs.rm(full, { recursive: true, force: true })
    } else {
      moved += await flatten(full)
    }
  }
  return moved
}

async function walk(dir) {
  const files = []
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(full)))
    else files.push(full)
  }
  return files
}

if (process.platform === 'win32') {
  const moved = await flatten(OUT)
  console.log(`[fix-export-segments] flattened ${moved} segment files in out/`)
}
