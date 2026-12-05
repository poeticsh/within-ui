export default function TextAndBorders() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
      <span className="text-ink">ink primary</span>
      <span className="text-ink-muted">ink-muted secondary</span>
      <span className="text-ink-subtle">ink-subtle metadata</span>
      <span className="inline-flex items-center gap-2 font-mono text-[10px] text-ink-subtle">
        <span className="h-2.5 w-2.5 rounded-sm border border-border bg-surface" />
        border
        <span className="h-2.5 w-2.5 rounded-sm border border-border-strong bg-surface" />
        border-strong
      </span>
    </div>
  )
}
