import { readdirSync, readFileSync, statSync } from 'node:fs'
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
const entryContents = ['src/index.ts', 'src/agent.ts', 'src/icons.ts']
  .map((p) => readFileSync(join(ROOT, p), 'utf8'))
  .join('\n')
const allContents = new Map(files.map((f) => [f, readFileSync(f, 'utf8')]))
for (const f of prodFiles) {
  const rel = relative(ROOT, f)
  if (rel === 'src/index.ts' || rel === 'src/agent.ts' || rel === 'src/icons.ts') continue
  const src = allContents.get(f)!
  for (const m of src.matchAll(/^export\s+(?:async\s+)?(?:function|const|class)\s+([A-Za-z0-9_$]+)/gm)) {
    const sym = m[1]!
    const re = new RegExp(`(?<![A-Za-z0-9_$])${sym.replace('$', '\\$')}(?![A-Za-z0-9_$])`)
    if (re.test(entryContents)) continue
    const usedElsewhere = files.some((o) => o !== f && re.test(allContents.get(o)!))
    if (!usedElsewhere) errors.push(`Dead internal export: ${rel} -> ${sym}`)
  }
}

if (errors.length) {
  console.error(`poetic-ui quality check failed (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}
console.log(`poetic-ui quality check passed (${prodFiles.length} source files, 0 clones, 0 dead internal exports)`)
