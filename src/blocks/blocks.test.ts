import { expect, test } from 'bun:test'
import {
  BLOCK_BACKDROPS,
  clampCarouselIndex,
  computeBenchmarkBars,
  resolveComparisonCell,
  type BlockBackdrop,
} from './helpers'

test('computeBenchmarkBars scales widths proportionally and clamps minimum visible width', () => {
  const bars = computeBenchmarkBars(
    [
      { label: 'App', value: 14.9, highlight: true },
      { label: 'Small', value: 36.1 },
      { label: 'Heavy', value: 1268 },
      { label: 'Empty', value: 0 },
    ],
    'MB',
  )

  expect(bars).toHaveLength(4)
  expect(bars[0]!.widthPercent).toBe(4)
  expect(bars[0]!.formattedValue).toBe('14.9 MB')
  expect(bars[0]!.highlight).toBe(true)
  expect(bars[2]!.widthPercent).toBe(100)
  expect(bars[2]!.formattedValue).toBe('1,268 MB')
  expect(bars[3]!.widthPercent).toBe(0)
})

test('resolveComparisonCell normalizes status shortcuts, status objects, and text cells', () => {
  expect(resolveComparisonCell('yes')).toEqual({
    kind: 'status',
    status: 'yes',
    text: 'Yes',
    tone: 'accent',
  })
  expect(resolveComparisonCell({ status: 'partial', label: 'Beta' })).toEqual({
    kind: 'status',
    status: 'partial',
    text: 'Beta',
    tone: 'default',
  })
  expect(resolveComparisonCell({ text: '14.9 MB', tone: 'accent' })).toEqual({
    kind: 'text',
    text: '14.9 MB',
    tone: 'accent',
  })
})

test('clampCarouselIndex stays within bounds for empty and populated lists', () => {
  expect(clampCarouselIndex(0, -1, 6)).toBe(0)
  expect(clampCarouselIndex(5, 1, 6)).toBe(5)
  expect(clampCarouselIndex(2, 1, 6)).toBe(3)
  expect(clampCarouselIndex(0, 1, 0)).toBe(0)
})

test('BLOCK_BACKDROPS defines background styles for every backdrop preset', () => {
  const keys = Object.keys(BLOCK_BACKDROPS) as BlockBackdrop[]
  expect(keys.length).toBeGreaterThanOrEqual(7)
  for (const key of keys) {
    const preset = BLOCK_BACKDROPS[key]
    expect(preset.label.length).toBeGreaterThan(0)
    expect(preset.background.length).toBeGreaterThan(0)
    expect(preset.backgroundColor.length).toBeGreaterThan(0)
  }
})
