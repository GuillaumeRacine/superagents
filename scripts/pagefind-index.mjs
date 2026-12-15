#!/usr/bin/env node
// Build the Pagefind search index after `next build`.
//
// Two build layouts exist (issue #69):
// - Plain `next build` (local, CI): prerendered HTML is in `.next/server/app`
//   as `<route>.html`. The index goes to `public/_pagefind`, which `next start`
//   serves.
// - Vercel with the Next.js adapter (`NEXT_ENABLE_ADAPTER=1`, Next >= 16.5):
//   `.next/server/app` has no HTML. The adapter writes each prerendered page to
//   `.next/output/functions/<route>.prerender-fallback.html` and copies `public/`
//   into `.next/output/static` during `next build`, so a later write to
//   `public/` never deploys. We stage the HTML as `<route>.html` (the same names
//   as the plain build, so result URLs match) and write the index straight into
//   `.next/output/static/_pagefind`.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, join, relative } from 'node:path'

const adapterOut = '.next/output'
const FALLBACK = '.prerender-fallback.html'

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })
}

function stageAdapterHtml() {
  const stage = '.next/pagefind-stage'
  rmSync(stage, { recursive: true, force: true })
  let count = 0
  const copy = (from, to) => {
    mkdirSync(dirname(to), { recursive: true })
    cpSync(from, to)
    count += 1
  }
  for (const file of walk(join(adapterOut, 'functions'))) {
    if (!file.endsWith(FALLBACK)) continue
    const route = relative(join(adapterOut, 'functions'), file).slice(0, -FALLBACK.length)
    copy(file, join(stage, `${route}.html`))
  }
  for (const file of walk(join(adapterOut, 'static'))) {
    const rel = relative(join(adapterOut, 'static'), file)
    if (file.endsWith('.html') && !rel.startsWith('_pagefind')) copy(file, join(stage, rel))
  }
  console.log(`pagefind-index: staged ${count} HTML files from the Vercel adapter output`)
  return stage
}

const adapter = existsSync(join(adapterOut, 'functions')) && existsSync(join(adapterOut, 'static'))
const [site, output] = adapter
  ? [stageAdapterHtml(), join(adapterOut, 'static', '_pagefind')]
  : ['.next/server/app', 'public/_pagefind']

console.log(`pagefind-index: site=${site} output=${output}`)
const result = spawnSync('pagefind', ['--site', site, '--output-path', output], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
})
process.exit(result.status ?? 1)
