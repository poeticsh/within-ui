const BINS = 36

function linear(c: number) {
  const v = c / 255
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

/** sRGB 0-255 to OKLab [L, a, b]. */
function oklab(r: number, g: number, b: number): [number, number, number] {
  const lr = linear(r)
  const lg = linear(g)
  const lb = linear(b)
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

/** How far round the wheel the second hue sits when a picture, or a hand-picked seed, has no clear one. */
export const SECOND_HUE_OFFSET = 150

/**
 * The two OKLCH hues (0-360) that dominate RGBA pixel data, weighted by chroma so vivid colours win
 * over large dull areas. The second is the strongest hue at least 90° from the first, so it reads as another colour, not a shade; when the image
 * holds little of one it sits SECOND_HUE_OFFSET round the wheel. Returns null when the image is essentially grey.
 */
export function seedHuesFromPixels(data: ArrayLike<number>): [number, number] | null {
  const weight = new Float64Array(BINS)
  const sumA = new Float64Array(BINS)
  const sumB = new Float64Array(BINS)
  let pixels = 0
  let chromatic = 0
  for (let i = 0; i + 3 < data.length; i += 4) {
    if ((data[i + 3] ?? 0) < 128) continue
    pixels++
    const [L, a, b] = oklab(data[i] ?? 0, data[i + 1] ?? 0, data[i + 2] ?? 0)
    const C = Math.hypot(a, b)
    if (C < 0.04 || L < 0.2 || L > 0.96) continue
    chromatic++
    const bin = Math.floor((((Math.atan2(b, a) * 180) / Math.PI + 360) % 360) / (360 / BINS)) % BINS
    weight[bin] = (weight[bin] ?? 0) + C
    sumA[bin] = (sumA[bin] ?? 0) + a
    sumB[bin] = (sumB[bin] ?? 0) + b
  }
  if (pixels === 0 || chromatic / pixels < 0.02) return null

  // Score each bin with its neighbours so a hue split across a bin edge is not undercounted.
  const near = (i: number) => [(i + BINS - 1) % BINS, i, (i + 1) % BINS]
  const score = (i: number) => near(i).reduce((sum, j) => sum + (weight[j] ?? 0), 0)
  const hueOf = (i: number) => {
    let a = 0
    let b = 0
    for (const j of near(i)) {
      a += sumA[j] ?? 0
      b += sumB[j] ?? 0
    }
    return Math.round(((Math.atan2(b, a) * 180) / Math.PI + 360) % 360)
  }
  let best = 0
  for (let i = 1; i < BINS; i++) if (score(i) > score(best)) best = i
  let second = -1
  for (let i = 0; i < BINS; i++) {
    const apart = Math.min(Math.abs(i - best), BINS - Math.abs(i - best))
    if (apart >= BINS / 4 && (second < 0 || score(i) > score(second))) second = i
  }
  const hue = hueOf(best)
  return [hue, second >= 0 && score(second) >= score(best) * 0.15 ? hueOf(second) : (hue + SECOND_HUE_OFFSET) % 360]
}

/** The OKLCH hue (0-360) that dominates RGBA pixel data, or null when it is essentially grey. */
export function seedHueFromPixels(data: ArrayLike<number>): number | null {
  return seedHuesFromPixels(data)?.[0] ?? null
}

/** Reads an image (a File/Blob or a same-origin or CORS-enabled URL) and returns its two seed hues. */
export async function seedHuesFromImage(source: Blob | string): Promise<[number, number] | null> {
  const blob = typeof source === 'string' ? await (await fetch(source)).blob() : source
  const bitmap = await createImageBitmap(blob, { resizeWidth: 64, resizeHeight: 64 })
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D is unavailable')
  ctx.drawImage(bitmap, 0, 0)
  bitmap.close()
  return seedHuesFromPixels(ctx.getImageData(0, 0, 64, 64).data)
}

/** Reads an image and returns its dominant seed hue. */
export async function seedHueFromImage(source: Blob | string): Promise<number | null> {
  return (await seedHuesFromImage(source))?.[0] ?? null
}

export type SeedGamut = 'srgb' | 'p3'

// OKLab LMS (cubed) to linear RGB for each display gamut.
const LMS_TO_RGB: Record<SeedGamut, readonly (readonly [number, number, number])[]> = {
  srgb: [
    [4.0767416621, -3.3077115913, 0.2309699292],
    [-1.2684380046, 2.6097574011, -0.3413193965],
    [-0.0041960863, -0.7034186147, 1.707614701],
  ],
  p3: [
    [3.1277689713618737, -2.2571357625916386, 0.12936679122976494],
    [-1.0910090184377979, 2.413331710306922, -0.32232269186912466],
    [-0.02601080193857045, -0.5080413317041669, 1.5340521336427373],
  ],
}

/**
 * Accent tokens the seed hues drive, as [name, lightness, chroma, hue offset, seed hue]. tokens.css caps
 * each one's chroma at --poetic-seed-max-<name>; seed.test.ts checks this table against tokens.css.
 */
export const SEED_ACCENT_TOKENS: readonly (readonly [string, number, number, number, 'accent' | 'accent-2'])[] = [
  ['clay-soft', 0.948, 0.032, 2, 'accent'],
  ['clay-edge', 0.82, 0.075, 2, 'accent'],
  ['clay-solid', 0.47, 0.2, 0, 'accent'],
  ['clay-hover', 0.42, 0.2, 0, 'accent'],
  ['clay-ink', 0.44, 0.18, 0, 'accent'],
  ['play-clay-shade', 0.42, 0.19, 0, 'accent'],
  ['play-clay-base', 0.53, 0.215, -3, 'accent'],
  ['play-clay-light', 0.68, 0.15, -8, 'accent'],
  ['play-clay-outline', 0.32, 0.15, 0, 'accent'],
  ['accent-2-ink', 0.46, 0.15, 0, 'accent-2'],
  ['ink-clay-soft', 0.265, 0.06, 0, 'accent'],
  ['ink-clay-edge', 0.44, 0.11, 0, 'accent'],
  ['ink-clay-solid', 0.68, 0.15, 0, 'accent'],
  ['ink-clay-hover', 0.73, 0.14, 0, 'accent'],
  ['ink-clay-ink', 0.79, 0.11, 0, 'accent'],
  ['ink-play-clay-outline', 0.8, 0.1, -4, 'accent'],
  ['ink-accent-2-ink', 0.79, 0.11, 0, 'accent-2'],
]

export function inGamut(L: number, C: number, hue: number, gamut: SeedGamut): boolean {
  const h = (hue * Math.PI) / 180
  const a = C * Math.cos(h)
  const b = C * Math.sin(h)
  const lms = [
    (L + 0.3963377774 * a + 0.2158037573 * b) ** 3,
    (L - 0.1055613458 * a - 0.0638541728 * b) ** 3,
    (L - 0.0894841775 * a - 1.291485548 * b) ** 3,
  ] as const
  return LMS_TO_RGB[gamut].every(([x, y, z]) => {
    const v = x * lms[0] + y * lms[1] + z * lms[2]
    return v >= -1e-6 && v <= 1 + 1e-6
  })
}

/** The most chroma OKLCH (L, hue) takes inside the gamut, rounded down to 0.001. */
function maxChroma(L: number, hue: number, gamut: SeedGamut): number {
  let lo = 0
  let hi = 0.5
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2
    if (inGamut(L, mid, hue, gamut)) lo = mid
    else hi = mid
  }
  return Math.floor(lo * 1000) / 1000
}

/** The --poetic-seed-max-* values that keep every accent token for these hues on screen. */
export function seedChromaLimits(hue: number, gamut: SeedGamut, hue2 = (hue + SECOND_HUE_OFFSET) % 360): Record<string, number> {
  return Object.fromEntries(
    SEED_ACCENT_TOKENS.map(([name, L, , offset, seat]) => [`--poetic-seed-max-${name}`, maxChroma(L, ((seat === 'accent' ? hue : hue2) + offset + 360) % 360, gamut)]),
  )
}
