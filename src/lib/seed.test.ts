import { describe, expect, test } from 'bun:test'
import { seedHueFromPixels } from './seed'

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
