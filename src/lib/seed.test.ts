import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  contrastRatio,
  inGamut,
  normalizePaletteSeed,
  paletteVariantsFromPixels,
  POETIC_PALETTE_PRESETS,
  resolvePaletteSwatches,
  SECOND_HUE_OFFSET,
  SEED_ACCENT_TOKENS,
  seedChromaLimits,
  seedHueFromPixels,
  seedHuesFromPixels,
} from './seed'

function fill(pixels: [number, number, number, number][], count: number) {
  return pixels.flatMap((p) => Array.from({ length: count }, () => p)).flat()
}

describe('seedHueFromPixels', () => {
  test('finds the hue of a solid colour', () => {
    // sRGB red is OKLCH hue ~29; blue ~264
    expect(seedHueFromPixels(fill([[255, 0, 0, 255]], 10))).toBeCloseTo(29, -1)
    expect(seedHueFromPixels(fill([[0, 0, 255, 255]], 10))).toBeCloseTo(264, -1)
  })

  test('a small vivid area beats a large dull one', () => {
    const data = fill([[140, 130, 120, 255]], 90).concat(fill([[0, 160, 80, 255]], 30))
    const hue = seedHueFromPixels(data) ?? -1
    expect(hue).toBeGreaterThan(140)
    expect(hue).toBeLessThan(160)
  })

  test('returns null for greyscale or transparent images', () => {
    expect(seedHueFromPixels(fill([[0, 0, 0, 255], [128, 128, 128, 255], [255, 255, 255, 255]], 20))).toBeNull()
    expect(seedHueFromPixels(fill([[255, 0, 0, 0]], 20))).toBeNull()
  })
})

describe('seedHuesFromPixels', () => {
  test('an orange and teal picture yields both, strongest first', () => {
    const [hue, hue2] = seedHuesFromPixels(fill([[230, 110, 40, 255]], 60).concat(fill([[40, 150, 160, 255]], 30))) ?? [-1, -1]
    expect(hue).toBeGreaterThan(40)
    expect(hue).toBeLessThan(70)
    expect(hue2).toBeGreaterThan(190)
    expect(hue2).toBeLessThan(220)
  })

  test('a one-hue picture puts the second hue round the wheel', () => {
    const [hue, hue2] = seedHuesFromPixels(fill([[255, 0, 0, 255]], 10)) ?? [-1, -1]
    expect(hue2).toBe((hue + SECOND_HUE_OFFSET) % 360)
  })
})

describe('paletteVariantsFromPixels', () => {
  test('splits warm light ground from deep cool shadow and offers an alternate accent variant', () => {
    const sunset = fill([[248, 232, 206, 255]], 50)
      .concat(fill([[226, 102, 54, 255]], 35))
      .concat(fill([[22, 46, 74, 255]], 40))
      .concat(fill([[46, 148, 156, 255]], 25))
    const variants = paletteVariantsFromPixels(sunset)
    expect(variants.map((v) => v.id)).toEqual(['balanced', 'vivid', 'quiet', 'alternate'])
    const balanced = variants[0]!.seed
    expect(balanced.stockHue).toBeGreaterThan(50)
    expect(balanced.stockHue).toBeLessThan(95)
    expect(balanced.inkHue).toBeGreaterThan(220)
    expect(balanced.inkHue).toBeLessThan(275)
    expect(balanced.accentHue).toBeGreaterThan(25)
    expect(balanced.accentHue).toBeLessThan(65)
    const alt = variants[3]!.seed
    expect(alt.accentHue).not.toBe(balanced.accentHue)
  })

  test('keeps moody low-chroma images refined instead of neon', () => {
    const mistyForest = fill([[216, 224, 214, 255]], 60).concat(fill([[64, 92, 74, 255]], 40))
    const [balanced, vivid, quiet] = paletteVariantsFromPixels(mistyForest)
    expect(balanced!.seed.accentChroma).toBeLessThan(0.75)
    expect(vivid!.seed.accentChroma).toBeGreaterThan(balanced!.seed.accentChroma)
    expect(quiet!.seed.accentChroma).toBeLessThan(balanced!.seed.accentChroma)
  })

  test('handles monochrome and extreme bright or dark images cleanly', () => {
    const grey = paletteVariantsFromPixels(fill([[40, 40, 40, 255], [220, 220, 220, 255]], 40))
    expect(grey).toHaveLength(1)
    expect(grey[0]!.seed.chroma).toBe(0)

    const snow = paletteVariantsFromPixels(fill([[246, 250, 255, 255]], 100))
    expect(snow.length).toBeGreaterThanOrEqual(1)
    const swatches = resolvePaletteSwatches(snow[0]!.seed, 'paper')
    expect(contrastRatio(swatches[0]!.hex, swatches[4]!.hex)).toBeGreaterThan(10)
  })
})

describe('resolvePaletteSwatches contrast guarantees', () => {
  test('all curated presets pass WCAG AA for text and controls in Paper and Ink', () => {
    for (const preset of POETIC_PALETTE_PRESETS) {
      const paper = resolvePaletteSwatches(preset.seed, 'paper')
      const [pBase, pAccent, pMuted, pSurface, pCard] = paper.map((s) => s.hex) as [string, string, string, string, string]
      expect(contrastRatio(pBase, pCard)).toBeGreaterThanOrEqual(10)
      expect(contrastRatio(pAccent, pCard)).toBeGreaterThanOrEqual(4.5)
      expect(contrastRatio(pMuted, pBase)).toBeGreaterThanOrEqual(4.5)
      expect(pSurface).not.toBe(pCard)

      const ink = resolvePaletteSwatches(preset.seed, 'ink')
      const [iBase, iAccent, iMuted, iSurface, iCard] = ink.map((s) => s.hex) as [string, string, string, string, string]
      expect(contrastRatio(iAccent, iSurface)).toBeGreaterThanOrEqual(4.5)
      expect(contrastRatio(iMuted, iBase)).toBeGreaterThanOrEqual(4.5)
      expect(iSurface).not.toBe(iCard)
    }
  })

  test('every hue across 0-359 holds >= 4.5:1 on primary button and frame metadata', () => {
    for (let h = 0; h < 360; h += 5) {
      const seed = normalizePaletteSeed({ accentHue: h, inkHue: (h + 15) % 360, stockHue: (h + 345) % 360, accent2Hue: (h + 30) % 360, accentChroma: 1 })
      const paper = resolvePaletteSwatches(seed, 'paper')
      expect(contrastRatio(paper[1]!.hex, paper[4]!.hex)).toBeGreaterThanOrEqual(4.5)
      expect(contrastRatio(paper[2]!.hex, paper[0]!.hex)).toBeGreaterThanOrEqual(4.5)
      const ink = resolvePaletteSwatches(seed, 'ink')
      expect(contrastRatio(ink[1]!.hex, ink[3]!.hex)).toBeGreaterThanOrEqual(4.5)
      expect(contrastRatio(ink[2]!.hex, ink[0]!.hex)).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('seed chroma limits', () => {
  const css = readFileSync(join(import.meta.dir, '../styles/tokens.css'), 'utf8')
  const inkStart = css.indexOf('\n[data-theme="ink"] {')

  test('the token table matches tokens.css', () => {
    const parsed = [
      ...css.matchAll(
        /--poetic-([a-z0-9-]+): oklch\(([\d.]+) min\(([\d.]+) \* var\(--poetic-(?:seed-chroma|accent-scale), 1\), var\(--poetic-seed-max-([a-z0-9-]+), 1\)\) (?:calc\()?var\(--poetic-hue-(accent(?:-2)?|ink)\)(?: ([+-]) (\d+)\))?/g,
      ),
    ].map((m) => {
      const name = `${(m.index ?? 0) > inkStart ? 'ink-' : ''}${m[1]}`
      expect(m[4]).toBe(name)
      return [name, Number(m[2]), Number(m[3]), m[6] ? Number(`${m[6]}${m[7]}`) : 0, m[5]]
    })
    expect(parsed).toEqual(SEED_ACCENT_TOKENS.map((t) => [...t]))
    expect(css.match(/var\(--poetic-hue-accent(?:-2)?\)/g)?.length).toBe(
      SEED_ACCENT_TOKENS.filter((t) => t[4] === 'accent' || t[4] === 'accent-2').length,
    )
  })

  test('every accent and frame token lands on screen at every hue, in sRGB and P3', () => {
    for (const gamut of ['srgb', 'p3'] as const) {
      for (let hue = 0; hue < 360; hue++) {
        const hue2 = (hue * 7) % 360
        const inkHue = (hue + 23) % 360
        const limits = seedChromaLimits(hue, gamut, hue2, inkHue)
        for (const [name, L, C, offset, seat] of SEED_ACCENT_TOKENS) {
          const max = limits[`--poetic-seed-max-${name}`] ?? 0
          const seatHue = seat === 'accent' ? hue : seat === 'accent-2' ? hue2 : inkHue
          expect(inGamut(L, Math.min(C, max), (seatHue + offset + 360) % 360, gamut)).toBe(true)
          expect(max).toBeGreaterThan(0.02)
        }
      }
    }
  })

  test('the house hue keeps its saturated accents, and P3 allows more than sRGB', () => {
    const srgb = seedChromaLimits(266, 'srgb')
    expect(srgb['--poetic-seed-max-clay-solid']).toBeGreaterThanOrEqual(0.2)
    expect(srgb['--poetic-seed-max-ink-clay-solid']).toBeGreaterThanOrEqual(0.15)
    expect(seedChromaLimits(195, 'srgb')['--poetic-seed-max-clay-solid']).toBeLessThan(0.1)
    expect(seedChromaLimits(195, 'p3')['--poetic-seed-max-clay-solid']).toBeGreaterThan(seedChromaLimits(195, 'srgb')['--poetic-seed-max-clay-solid'] ?? 1)
  })
})
