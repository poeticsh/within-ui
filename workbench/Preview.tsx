import { CopyButton, SegmentedControl, SegmentedControlItem, usePoeticTheme } from '@poetic/ui'
import { useState } from 'react'
import type { Example } from './registry'

type Frame = 'paper' | 'ink' | 'split'

export function Preview({ example }: { example: Example }) {
  const { theme } = usePoeticTheme()
  const [frame, setFrame] = useState<Frame | null>(null)
  const [view, setView] = useState('preview')
  const mode = frame ?? theme
  const { Component } = example
  const themes = mode === 'split' ? (['paper', 'ink'] as const) : [mode]

  return (
    <section className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-medium tracking-[-0.01em] text-ink">{example.title}</h2>
        <div className="flex items-center gap-2">
          <SegmentedControl aria-label={`${example.title} view`} value={view} onValueChange={(v) => v && setView(v)}>
            <SegmentedControlItem value="preview">Preview</SegmentedControlItem>
            <SegmentedControlItem value="code">Code</SegmentedControlItem>
          </SegmentedControl>
          <SegmentedControl
            aria-label={`${example.title} theme`}
            value={mode}
            onValueChange={(v) => v && setFrame(v as Frame)}
          >
            <SegmentedControlItem value="paper">Paper</SegmentedControlItem>
            <SegmentedControlItem value="ink">Ink</SegmentedControlItem>
            <SegmentedControlItem value="split">Split</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>

      {view === 'code' ? (
        <div className="relative rounded-xl border border-border bg-surface-subtle">
          <CopyButton value={example.source} iconOnly className="absolute top-2 right-2" />
          <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-ink">
            <code>{example.source}</code>
          </pre>
        </div>
      ) : (
        <div className={mode === 'split' ? 'grid gap-3 lg:grid-cols-2' : ''}>
          {themes.map((t) => (
            <div
              key={t}
              data-theme={t}
              className="flex min-h-40 items-center justify-center rounded-xl border border-border bg-canvas p-8 text-ink"
            >
              <Component />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
