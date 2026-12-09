import { cpSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(import.meta.dir, '..')
const DIST = join(ROOT, 'dist')

rmSync(DIST, { recursive: true, force: true })

const clientBuild = await Bun.build({
  entrypoints: [
    join(ROOT, 'src/index.ts'),
    join(ROOT, 'src/editor.ts'),
    join(ROOT, 'src/charts.ts'),
    join(ROOT, 'src/tree.ts'),
    join(ROOT, 'src/icons.ts'),
    join(ROOT, 'src/lib/dither/index.ts'),
    join(ROOT, 'src/glass.ts'),
    join(ROOT, 'src/blocks.ts'),
  ],
  outdir: DIST,
  root: join(ROOT, 'src'),
  target: 'browser',
  format: 'esm',
  packages: 'external',
  splitting: true,
  banner: "'use client';",
})

if (!clientBuild.success) {
  for (const log of clientBuild.logs) console.error(log)
  process.exit(1)
}

const agentBuild = await Bun.build({
  entrypoints: [join(ROOT, 'src/agent.ts')],
  outdir: DIST,
  target: 'browser',
  format: 'esm',
  packages: 'external',
})

if (!agentBuild.success) {
  for (const log of agentBuild.logs) console.error(log)
  process.exit(1)
}

const tsc = Bun.spawnSync(['tsc', '-p', 'tsconfig.build.json'], {
  cwd: ROOT,
  stdio: ['inherit', 'inherit', 'inherit'],
})
if (tsc.exitCode !== 0) process.exit(tsc.exitCode)

mkdirSync(join(DIST, 'styles'), { recursive: true })
cpSync(join(ROOT, 'src/styles/tokens.css'), join(DIST, 'styles/tokens.css'))
