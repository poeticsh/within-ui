import { useState } from 'react'
import {
  applyPoeticPalette,
  Button,
  FileUpload,
  paletteVariantsFromImage,
  POETIC_PALETTE_PRESETS,
  type PoeticPaletteSeed,
  type PoeticPaletteVariant,
  resolvePaletteSwatches,
  usePoeticTheme,
} from '@poetic/ui'

export default function ImageSeed() {
  const { theme } = usePoeticTheme()
  const [activeId, setActiveId] = useState<string>('ocean')
  const [activeSeed, setActiveSeed] = useState<PoeticPaletteSeed | null>(null)
  const [variants, setVariants] = useState<PoeticPaletteVariant[]>([])
  const [status, setStatus] = useState('Pick a preset or drop a photo to derive a full 3-anchor palette.')

  const displayedSeed = activeSeed ?? POETIC_PALETTE_PRESETS.find((p) => p.id === activeId)?.seed ?? POETIC_PALETTE_PRESETS[0]!.seed
  const swatches = resolvePaletteSwatches(displayedSeed, theme)

  function selectPreset(id: string) {
    const preset = POETIC_PALETTE_PRESETS.find((p) => p.id === id)
    if (!preset) return
    setVariants([])
    setActiveId(id)
    setActiveSeed(preset.seed)
    applyPoeticPalette(preset.seed)
    setStatus(`${preset.label} preset active.`)
  }

  function selectVariant(v: PoeticPaletteVariant) {
    setActiveId(v.id)
    setActiveSeed(v.seed)
    applyPoeticPalette(v.seed)
    setStatus(`Photo palette: ${v.label} (stock ${v.seed.stockHue}°, ink ${v.seed.inkHue}°, accent ${v.seed.accentHue}°).`)
  }

  async function onFiles(files: File[]) {
    const file = files[0]
    if (!file) return
    try {
      const next = await paletteVariantsFromImage(file)
      const first = next[0]
      if (!first) return
      setVariants(next)
      selectVariant(first)
    } catch {
      setStatus('Could not read that image.')
    }
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {POETIC_PALETTE_PRESETS.map((p) => {
          const on = variants.length === 0 && activeId === p.id
          return (
            <Button
              key={p.id}
              type="button"
              size="sm"
              variant={on ? 'secondary' : 'ghost'}
              onClick={() => selectPreset(p.id)}
            >
              {p.label}
            </Button>
          )
        })}
        {activeSeed && (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="ms-auto"
            onClick={() => {
              setVariants([])
              setActiveSeed(null)
              applyPoeticPalette(null)
              setStatus('Back to the house colours.')
            }}
          >
            Reset
          </Button>
        )}
      </div>

      {variants.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {variants.map((v) => (
            <Button
              key={v.id}
              type="button"
              size="xs"
              variant={activeId === v.id ? 'primary' : 'secondary'}
              onClick={() => selectVariant(v)}
            >
              {v.label}
            </Button>
          ))}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl bg-frame p-4 text-frame-fg shadow-frame">
        <div className="mb-3 flex items-center justify-between text-xs font-medium">
          <span>Algorithms</span>
          <span className="font-mono text-frame-muted tabular-nums">8 / 16</span>
        </div>
        <div className="flex flex-col items-center gap-5 rounded-xl bg-surface px-6 py-7 text-center text-ink shadow-card">
          <span className="text-[11px] font-semibold tracking-[0.08em] text-accent-ink uppercase">Question 08</span>
          <p className="m-0 text-base font-semibold tracking-[-0.015em]">What makes Merge Sort stable?</p>
          <Button type="button" variant="primary" className="w-full max-w-sm">
            Show answer
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {swatches.map((s) => (
          <div key={s.role} className="flex flex-col items-center gap-1">
            <span
              className="h-9 w-full rounded-lg border border-border"
              style={{ backgroundColor: s.hex }}
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium text-ink-muted">{s.label}</span>
            <span className="font-mono text-[10px] text-ink-subtle tabular-nums">{s.hex}</span>
          </div>
        ))}
      </div>

      <FileUpload
        accept="image/*"
        showList={false}
        prompt="Drop a photo to extract a palette"
        browseLabel="Choose image"
        onValueChange={(files) => void onFiles(files)}
        className="w-full"
      />
      <span className="font-mono text-[11px] text-ink-subtle" aria-live="polite">
        {status}
      </span>
    </div>
  )
}
