import { Badge } from '@poetic/ui'

export default function AccentsAndData() {
  return (
    <div className="grid w-full items-start gap-5 sm:grid-cols-3">
      <div>
        <div className="font-mono text-[10px] text-ink-subtle">Playful Accents · Allo 500–700 · ROND 80</div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Badge tone="accent">New release</Badge>
          <Badge tone="success">Ready</Badge>
          <Badge tone="info">Tip</Badge>
          <span className="poetic-playful text-xs font-semibold text-ink-muted">Softness saved for accents.</span>
        </div>
      </div>
      <div>
        <div className="font-mono text-[10px] text-ink-subtle">Data &amp; Metrics · Allo tnum · ROND 8</div>
        <div className="poetic-data mt-1.5 space-y-0.5 text-sm leading-[1.45] font-medium text-ink">
          <div>18.96:1 Paper · 18.89:1 Ink</div>
          <div className="text-ink-muted">$1,240.00 · 00:42.8s · 99.94%</div>
        </div>
      </div>
      <div>
        <div className="font-mono text-[10px] text-ink-subtle">Mono · Tabular</div>
        <p className="mt-1.5 font-mono text-xs leading-[1.55] text-ink-muted tabular-nums">
          canvas oklch(0.985 0 0) · 18.96:1
          <br />
          ink oklch(0.135 0 0) · 18.89:1
        </p>
      </div>
    </div>
  )
}
