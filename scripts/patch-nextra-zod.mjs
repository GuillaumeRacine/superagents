#!/usr/bin/env node
// Make `children` optional in the nextra-theme-docs Layout props schema.
//
// Why: nextra-theme-docs 4.6.1 `Layout` removes `children` from its props and
// then validates the rest with `LayoutPropsSchema`, where `children` is required.
// zod 4.3.6 accepted the missing key. zod 4.6.6 and later (the versions that fix
// the high-severity advisory) reject it, and every page fails to prerender with
// "Invalid input: expected nonoptional, received undefined → at children".
// No nextra release fixes this yet (issue #69).
//
// The script is idempotent. It exits 1 when the file no longer has the expected
// shape, so a nextra upgrade forces a review instead of a silent no-op.
// Remove this script and its `postinstall` entry when nextra ships a fix.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const checkOnly = process.argv.includes('--check')

let file
try {
  // The package exports map hides package.json; resolve the main entry (dist/index.js).
  file = join(dirname(fileURLToPath(import.meta.resolve('nextra-theme-docs'))), 'schemas.js')
} catch {
  console.error('patch-nextra-zod: cannot resolve nextra-theme-docs. Run the install first.')
  process.exit(1)
}
if (!existsSync(file)) {
  console.error(`patch-nextra-zod: ${file} not found. Review this patch against the installed nextra-theme-docs.`)
  process.exit(1)
}

const BEFORE = '  children: reactNode,\n  copyPageButton:'
const AFTER = '  children: reactNode.optional(),\n  copyPageButton:'
const source = readFileSync(file, 'utf8')

if (source.includes(AFTER)) {
  console.log('patch-nextra-zod: already patched.')
  process.exit(0)
}
if (!source.includes(BEFORE)) {
  console.error('patch-nextra-zod: expected LayoutPropsSchema `children: reactNode` line not found. Review this patch against the installed nextra-theme-docs.')
  process.exit(1)
}
if (checkOnly) {
  console.error('patch-nextra-zod: not patched. Run `node scripts/patch-nextra-zod.mjs`.')
  process.exit(1)
}
writeFileSync(file, source.replace(BEFORE, AFTER))
console.log('patch-nextra-zod: made LayoutPropsSchema.children optional.')
