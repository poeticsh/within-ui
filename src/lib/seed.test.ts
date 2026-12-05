import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { inGamut, SECOND_HUE_OFFSET, SEED_ACCENT_TOKENS, seedChromaLimits, seedHueFromPixels, seedHuesFromPixels } from './seed'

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

describe('seed chroma limits', () => {
  const css = readFileSync(join(import.meta.dir, '../styles/tokens.css'), 'utf8')
  const inkStart = css.indexOf('[data-theme="ink"] {')

  test('the token table matches tokens.css', () => {
    const parsed = [...css.matchAll(/--poetic-([a-z0-9-]+): oklch\(([\d.]+) min\(([\d.]+) \* var\(--poetic-seed-chroma, 1\), var\(--poetic-seed-max-([a-z0-9-]+), 1\)\) (?:calc\()?var\(--poetic-hue-(accent(?:-2)?)\)(?: ([+-]) (\d+)\))?/g)]
      .map((m) => {
        const name = `${(m.index ?? 0) > inkStart ? 'ink-' : ''}${m[1]}`
        expect(m[4]).toBe(name)
        return [name, Number(m[2]), Number(m[3]), m[6] ? Number(`${m[6]}${m[7]}`) : 0, m[5]]
      })
    expect(parsed).toEqual(SEED_ACCENT_TOKENS.map((t) => [...t]))
    expect(css.match(/var\(--poetic-hue-accent(?:-2)?\)/g)?.length).toBe(parsed.length)
  })

  test('every accent token lands on screen at every hue, in sRGB and P3', () => {
    for (const gamut of ['srgb', 'p3'] as const) {
      for (let hue = 0; hue < 360; hue++) {
        const hue2 = (hue * 7) % 360
        const limits = seedChromaLimits(hue, gamut, hue2)
        for (const [name, L, C, offset, seat] of SEED_ACCENT_TOKENS) {
          const max = limits[`--poetic-seed-max-${name}`] ?? 0
          expect(inGamut(L, Math.min(C, max), ((seat === 'accent' ? hue : hue2) + offset + 360) % 360, gamut)).toBe(true)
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
