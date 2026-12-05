import { Button, CopyButton, POETIC_WORDMARK_PATH, POETIC_WORDMARK_VIEWBOX, PoeticWordmark } from '@poetic/ui'

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${POETIC_WORDMARK_VIEWBOX}" fill="currentColor"><path d="${POETIC_WORDMARK_PATH}" /></svg>`

export default function Wordmark() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex min-h-[124px] items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface px-6 py-8">
        <PoeticWordmark className="h-14 text-ink sm:h-16" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-ink-muted">
          Integrated W-figure wordmark. Keep clearspace equal to the dot height.
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <CopyButton value={SVG} label="Copy SVG" copiedLabel="Copied SVG" variant="secondary" size="xs" />
          <Button variant="outline" size="xs" render={<a href="/brand/poetic-wordmark.svg" download="poetic-wordmark.svg" />}>
            SVG
          </Button>
          <Button variant="outline" size="xs" render={<a href="/brand/poetic-wordmark.png" download="poetic-wordmark.png" />}>
            PNG
          </Button>
        </div>
      </div>
    </div>
  )
}
