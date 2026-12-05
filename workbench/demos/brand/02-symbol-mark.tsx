import { Button, CopyButton, POETIC_MARK_PATH, POETIC_MARK_VIEWBOX, PoeticAppIcon, PoeticMark } from '@poetic/ui'

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${POETIC_MARK_VIEWBOX}" fill="currentColor"><path d="${POETIC_MARK_PATH}" /></svg>`

export default function SymbolMark() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex min-h-[124px] items-center justify-center gap-8 rounded-lg border border-dashed border-border-strong bg-surface px-6 py-7">
        <PoeticMark className="h-16 text-ink" />
        <div className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-[#FAF6F1] shadow-card">
          <PoeticAppIcon className="h-11 text-[#151515]" />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-ink-muted">Standalone mark for favicons, avatars, and tight chrome.</span>
        <div className="flex flex-wrap items-center gap-1.5">
          <CopyButton value={SVG} label="Copy SVG" copiedLabel="Copied SVG" variant="secondary" size="xs" />
          <Button variant="outline" size="xs" render={<a href="/brand/poetic-mark.svg" download="poetic-mark.svg" />}>
            SVG
          </Button>
          <Button variant="outline" size="xs" render={<a href="/brand/poetic-mark.png" download="poetic-mark.png" />}>
            PNG
          </Button>
        </div>
      </div>
    </div>
  )
}
