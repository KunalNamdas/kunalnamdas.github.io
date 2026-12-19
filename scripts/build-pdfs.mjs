#!/usr/bin/env node
/**
 * Generates the sample report PDFs into public/reports before `next build`
 * (npm "prebuild"). Bundles src/pdf/build.tsx with esbuild (resolving the @/
 * alias and JSON), runs it, then deletes the temporary bundle.
 */
import { build } from 'esbuild'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const tmp = path.join(root, '.generated', 'pdf-build')
const outDir = path.join(root, 'public', 'reports')
const entryOut = path.join(tmp, 'build.mjs')

const started = Date.now()
await mkdir(tmp, { recursive: true })
await build({
  entryPoints: [path.join(root, 'src/pdf/build.tsx')],
  outfile: entryOut,
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  jsx: 'automatic',
  alias: { '@': path.join(root, 'src') },
  packages: 'external',
  logLevel: 'warning',
})
const { buildAll } = await import(pathToFileURL(entryOut).href)
console.log('Generating sample report PDFs →', path.relative(root, outDir))
const n = await buildAll(outDir)
await rm(tmp, { recursive: true, force: true })
console.log(`Generated ${n} PDFs in ${((Date.now() - started) / 1000).toFixed(1)}s`)
