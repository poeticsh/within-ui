import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = join(import.meta.dir, '..')
const SRC = join(ROOT, 'src')

function walk(dir: string): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else if (p.endsWith('.ts') || p.endsWith('.tsx')) out.push(p)
  }
  return out
}

const files = walk(SRC)
const prodFiles = files.filter((f) => !f.endsWith('.test.ts') && !f.endsWith('.test.tsx'))
const errors: string[] = []

// 1. Duplicate code block check (10+ normalized non-trivial lines)
const seen = new Map<string, { file: string; line: number }[]>()
const WIN = 10
for (const f of prodFiles) {
  const norm = readFileSync(f, 'utf8')
    .split('\n')
    .map((l, i) => ({ line: i + 1, text: l.trim().replace(/\s+/g, ' ') }))
    .filter((x) => x.text && !x.text.startsWith('//') && !x.text.startsWith('*') && !x.text.startsWith('import ') && !x.text.startsWith('export {'))
  for (let i = 0; i <= norm.length - WIN; i++) {
    const joined = norm.slice(i, i + WIN).map((x) => x.text).join('\n')
    if (joined.length < 200) continue
    const arr = seen.get(joined) ?? []
    arr.push({ file: relative(ROOT, f), line: norm[i]!.line })
    seen.set(joined, arr)
  }
}
const reported = new Set<string>()
for (const locs of seen.values()) {
  const buckets = new Set(locs.map((l) => `${l.file}:${Math.floor(l.line / WIN)}`))
  if (buckets.size < 2) continue
  const key = [...new Set(locs.map((l) => l.file))].sort().join('|')
  if (reported.has(key)) continue
  reported.add(key)
  errors.push(`Duplicate block (${WIN}+ lines): ${locs.slice(0, 3).map((l) => `${l.file}:${l.line}`).join(' == ')}`)
}

// 2. Dead internal exports (exported values not re-exported by entrypoints and unused elsewhere in src/)
const ENTRY_FILES = [
  'src/index.ts',
  'src/editor.ts',
  'src/charts.ts',
  'src/tree.ts',
  'src/agent.ts',
  'src/icons.ts',
  'src/lib/dither/index.ts',
  'src/glass.ts',
  'src/blocks.ts',
]
const entryContents = ENTRY_FILES.map((p) => readFileSync(join(ROOT, p), 'utf8')).join('\n')
const allContents = new Map(files.map((f) => [f, readFileSync(f, 'utf8')]))
for (const f of prodFiles) {
  const rel = relative(ROOT, f)
  if (ENTRY_FILES.includes(rel)) continue
  if (rel.startsWith('src/lib/glass/')) continue
  const src = allContents.get(f)!
  for (const m of src.matchAll(/^export\s+(?:async\s+)?(?:function|const|class)\s+([A-Za-z0-9_$]+)/gm)) {
    const sym = m[1]!
    const re = new RegExp(`(?<![A-Za-z0-9_$])${sym.replace('$', '\\$')}(?![A-Za-z0-9_$])`)
    if (re.test(entryContents)) continue
    const usedElsewhere = files.some((o) => o !== f && re.test(allContents.get(o)!))
    if (!usedElsewhere) errors.push(`Dead internal export: ${rel} -> ${sym}`)
  }
}

// 3. Packaging & subpath isolation invariants
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')) as {
  dependencies?: Record<string, string>
  exports?: Record<string, string | { types?: string; default?: string }>
}
for (const dep of Object.keys(pkg.dependencies ?? {})) {
  if (dep === 'lexical' || dep.startsWith('@lexical/') || dep === 'katex') {
    errors.push(`Optional editor dependency "${dep}" must not be in core package.json dependencies`)
  }
}
const rootIndex = readFileSync(join(ROOT, 'src/index.ts'), 'utf8')
for (const banned of ['rich-editor', 'bar-chart', 'heatmap', 'cartesian-chart', 'sortable-tree', 'tide-field', 'lib/glass']) {
  if (rootIndex.includes(banned)) {
    errors.push(`Core entrypoint src/index.ts must not re-export heavy subpath "${banned}"`)
  }
}
if (existsSync(join(ROOT, 'dist'))) {
  for (const [subpath, target] of Object.entries(pkg.exports ?? {})) {
    const paths = typeof target === 'string' ? [target] : [target.default, target.types].filter((x): x is string => Boolean(x))
    for (const p of paths) {
      if (!existsSync(join(ROOT, p))) errors.push(`Missing built export for "${subpath}": ${p}`)
    }
  }
  const indexBytes = statSync(join(ROOT, 'dist/index.js')).size
  if (indexBytes > 210_000) {
    errors.push(`Core bundle dist/index.js (${indexBytes} bytes) exceeds 210,000-byte budget`)
  }
}

// 4. Design-system taste invariants (AGENTS.md)
const cardSrc = readFileSync(join(ROOT, 'src/components/card.tsx'), 'utf8')
if (/border-dashed/.test(cardSrc)) {
  errors.push('Design invariant violated: EmptyState/Card in src/components/card.tsx must not use dashed borders')
}
const tokensCss = readFileSync(join(ROOT, 'src/styles/tokens.css'), 'utf8')
for (const m of tokensCss.matchAll(/cubic-bezier\(\s*([\d.-]+)\s*,\s*([\d.-]+)\s*,\s*([\d.-]+)\s*,\s*([\d.-]+)\s*\)/g)) {
  const y1 = Number(m[2]), y2 = Number(m[4])
  if (y1 < 0 || y2 > 1) {
    errors.push(`Design invariant violated: bouncy cubic-bezier(${m[1]}, ${m[2]}, ${m[3]}, ${m[4]}) in tokens.css`)
  }
}

if (errors.length) {
  console.error(`poetic-ui quality check failed (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}
console.log(`poetic-ui quality check passed (${prodFiles.length} source files, 0 clones, 0 dead internal exports, packaging + taste invariants verified)`)
