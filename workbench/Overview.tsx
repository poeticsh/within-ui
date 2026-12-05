import { Card, Toggle } from '@poetic/ui'
import { TideField } from '@poetic/ui/dither'
import { useState } from 'react'
import { entries, GROUPS } from './registry'

function Grid({ compact }: { compact: boolean }) {
  return (
    <div className="space-y-8">
      {GROUPS.map((group) => {
        const items = entries.filter((e) => e.meta.group === group)
        if (!items.length) return null
        return (
          <section key={group} className="space-y-2.5">
            <h2 className="poetic-display px-0.5 text-xl text-ink">
              {group}
            </h2>
            <div className={compact ? 'grid gap-3' : 'grid gap-3 lg:grid-cols-2'}>
              {items.map(({ slug, meta, examples }) => {
                const First = examples[0]?.Component
                return (
                  <Card key={slug} className="flex flex-col gap-3.5 p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <a href={`#/${slug}`} className="text-xs font-medium text-ink underline-offset-2 hover:underline">
                        {meta.title}
                      </a>
                      <span className="font-mono text-[10px] text-ink-subtle">
                        {examples.length} {examples.length === 1 ? 'example' : 'examples'}
                      </span>
                    </div>
                    <div className="flex flex-1 items-center justify-center">{First && <First />}</div>
                  </Card>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export function Overview() {
  const [split, setSplit] = useState(false)

  return (
    <div className="mx-auto max-w-[1440px] space-y-4">
      <section className="poetic-arrive relative isolate h-64 overflow-hidden rounded-2xl border border-border">
        <TideField className="absolute inset-0 -z-10" level={0.05} shore={0.3} />
        <div className="max-w-md p-6 sm:p-8">
          <h1 className="poetic-display text-5xl text-ink">Tide</h1>
          <p className="mt-3 text-sm text-ink-muted">
            Everything arrives, stays and leaves in rhythm. Solid ink is what is current, pixels are what is changing,
            paper is where you rest.
          </p>
        </div>
      </section>
      <div className="flex justify-end">
        <Toggle pressed={split} onPressedChange={setSplit}>
          Split
        </Toggle>
      </div>
      {split ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {(['paper', 'ink'] as const).map((t) => (
            <div key={t} data-theme={t} className="rounded-2xl border border-border bg-canvas p-4 text-ink">
              <Grid compact />
            </div>
          ))}
        </div>
      ) : (
        <Grid compact={false} />
      )}
    </div>
  )
}
