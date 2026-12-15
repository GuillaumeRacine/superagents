#!/usr/bin/env node
// Build the Pagefind search index after `next build`.
//
// Two build layouts exist (issue #69):
// - Plain `next build` (local, CI): prerendered HTML is in `.next/server/app`.
//   The index goes to `public/_pagefind`, which `next start` serves.
// - Vercel with the Next.js adapter (`NEXT_ENABLE_ADAPTER=1`, Next >= 16.5):
//   during `next build` the adapter copies `public/` and the prerendered HTML
//   into `.next/output/static`. A later write to `public/` never deploys, so the
//   index must go straight into `.next/output/static/_pagefind`.
import { existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

const adapterStatic = '.next/output/static'
const [site, output] = existsSync(adapterStatic)
  ? [adapterStatic, `${adapterStatic}/_pagefind`]
  : ['.next/server/app', 'public/_pagefind']

console.log(`pagefind-index: site=${site} output=${output}`)
const result = spawnSync('pagefind', ['--site', site, '--output-path', output], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
})
process.exit(result.status ?? 1)
