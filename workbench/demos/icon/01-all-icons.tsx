import { SegmentedControl, SegmentedControlItem } from '@poetic/ui'
import { useState } from 'react'
import { PIXEL_NAMES, PixelIcon } from './lib/pixel'

type Size = 16 | 32 | 48
type Tone = 'color' | 'mono'

export default function AllIcons() {
  const [size, setSize] = useState<Size>(48)
  const [tone, setTone] = useState<Tone>('color')

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-ink-subtle">{PIXEL_NAMES.length} icons</span>
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            aria-label="Tone"
            value={tone}
            onValueChange={(v) => (v === 'color' || v === 'mono') && setTone(v)}
          >
            <SegmentedControlItem value="color">Color</SegmentedControlItem>
            <SegmentedControlItem value="mono">Mono</SegmentedControlItem>
          </SegmentedControl>
          <SegmentedControl
            aria-label="Size"
            value={String(size)}
            onValueChange={(v) => {
              const n = Number(v)
              if (n === 16 || n === 32 || n === 48) setSize(n)
            }}
          >
            <SegmentedControlItem value="16">16</SegmentedControlItem>
            <SegmentedControlItem value="32">32</SegmentedControlItem>
            <SegmentedControlItem value="48">48</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>

      <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-1.5">
        {PIXEL_NAMES.map((name) => (
          <div
            key={name}
            className="flex flex-col items-center justify-center gap-2 rounded-lg p-3 text-ink hover:bg-well/70"
          >
            <div className="flex h-12 items-center justify-center">
              <PixelIcon name={name} size={size} tone={tone} />
            </div>
            <span className="max-w-full truncate font-mono text-[10px] text-ink-subtle">{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
