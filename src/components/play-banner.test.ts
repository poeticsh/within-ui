import { expect, test } from 'bun:test'
import {
  generatePlayBanner,
  pickPlayBannerPattern,
  pickPlayHue,
  PLAY_BANNER_PATTERNS,
  PLAY_HUES,
  spreadPlayHues,
} from './play-banner'

test('generatePlayBanner is deterministic and covers all three playground steps for every pattern', () => {
  for (const pattern of PLAY_BANNER_PATTERNS) {
    const a = generatePlayBanner({ seed: 'cs-186', hue: 'clay', pattern, cols: 32, rows: 10 })
    const b = generatePlayBanner({ seed: 'cs-186', hue: 'clay', pattern, cols: 32, rows: 10 })
    expect(a).toEqual(b)
    expect(a.paths.every((d) => d.length > 0)).toBe(true)
  }
})

test('pickPlayHue and pickPlayBannerPattern disperse across the full palette and pattern set', () => {
  const seeds = Array.from({ length: 40 }, (_, i) => `deck-${i}-subject`)
  const hues = new Set(seeds.map(pickPlayHue))
  const patterns = new Set(seeds.map(pickPlayBannerPattern))
  expect(hues.size).toBe(PLAY_HUES.length)
  expect(patterns.size).toBe(PLAY_BANNER_PATTERNS.length)
})

test('spreadPlayHues avoids hue repeats within every 4-card window', () => {
  const hues = spreadPlayHues(['a', 'a', 'a', 'a', 'b', 'b', 'c', 'd'])
  expect(hues).toHaveLength(8)
  for (let i = 0; i <= hues.length - PLAY_HUES.length; i++) {
    expect(new Set(hues.slice(i, i + PLAY_HUES.length)).size).toBe(PLAY_HUES.length)
  }
})
