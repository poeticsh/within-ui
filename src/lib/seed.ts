const BINS = 36

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const wrapHue = (h: number) => ((Math.round(h) % 360) + 360) % 360
const hueDistance = (a: number, b: number) => {
  const d = Math.abs((((a - b) % 360) + 360) % 360)
  return d > 180 ? 360 - d : d
}

function linear(c: number) {
  const v = c / 255
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

function linToSrgb(v: number) {
  const c = clamp(v, 0, 1)
  return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055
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
 * 3-anchor OKLCH seed that drives Poetic's tonal ramps: split neutral ground (stock + ink),
 * primary accent, and secondary companion (accent-2), plus natural saturation and surface tint.
 */
export interface PoeticPaletteSeed {
  /** OKLCH hue (0-359) for light Paper surfaces and Ink text. */
  stockHue: number
  /** OKLCH hue (0-359) for dark ink, borders, shadows, framed chrome, and Ink surfaces. */
  inkHue: number
  /** OKLCH hue (0-359) for primary actions, active states, and accent highlights. */
  accentHue: number
  /** OKLCH hue (0-359) for secondary charts, counts, heatmap, and muted chrome metadata. */
  accent2Hue: number
  /** Overall vibrancy multiplier, 0 (monochrome) to 1 (full). */
  chroma: number
  /** Natural accent saturation proportion (0.35 to 1), keeping moody photos refined. */
  accentChroma: number
  /** Surface tint multiplier (0.5 to 1.5). */
  surfaceTint: number
}

export interface PoeticPaletteVariant {
  id: string
  label: string
  seed: PoeticPaletteSeed
}

export interface PoeticPalettePreset extends PoeticPaletteVariant {
  description: string
}

export interface PoeticSwatch {
  role: 'base' | 'accent' | 'muted' | 'surface' | 'card'
  label: string
  hex: string
}

/** Curated 3-anchor presets tuned for both Paper and Ink. */
export const POETIC_PALETTE_PRESETS: readonly PoeticPalettePreset[] = [
  {
    id: 'ocean',
    label: 'Ocean',
    description: 'Deep navy chrome, slate teal actions, and sea-mist paper.',
    seed: { stockHue: 214, inkHue: 241, accentHue: 231, accent2Hue: 219, chroma: 1, accentChroma: 0.36, surfaceTint: 1 },
  },
  {
    id: 'forest',
    label: 'Forest',
    description: 'Pine shadow chrome, moss actions, and pale eucalyptus paper.',
    seed: { stockHue: 138, inkHue: 158, accentHue: 148, accent2Hue: 132, chroma: 1, accentChroma: 0.48, surfaceTint: 1 },
  },
  {
    id: 'sunset',
    label: 'Sunset',
    description: 'Espresso chrome, terracotta actions, and warm parchment.',
    seed: { stockHue: 58, inkHue: 28, accentHue: 36, accent2Hue: 54, chroma: 1, accentChroma: 0.72, surfaceTint: 1 },
  },
  {
    id: 'lavender',
    label: 'Lavender',
    description: 'Twilight indigo chrome, iris actions, and cool lilac mist.',
    seed: { stockHue: 282, inkHue: 286, accentHue: 292, accent2Hue: 268, chroma: 1, accentChroma: 0.58, surfaceTint: 1 },
  },
]

export function normalizePaletteSeed(input: Partial<PoeticPaletteSeed> & { hue?: number; hue2?: number }): PoeticPaletteSeed {
  const accentHue = wrapHue(input.accentHue ?? input.hue ?? 266)
  const inkHue = wrapHue(input.inkHue ?? accentHue)
  const stockHue = wrapHue(input.stockHue ?? accentHue)
  const accent2Hue = wrapHue(input.accent2Hue ?? input.hue2 ?? accentHue + SECOND_HUE_OFFSET)
  return {
    stockHue,
    inkHue,
    accentHue,
    accent2Hue,
    chroma: clamp(Number.isFinite(input.chroma) ? (input.chroma as number) : 1, 0, 1),
    accentChroma: clamp(Number.isFinite(input.accentChroma) ? (input.accentChroma as number) : 1, 0.3, 1),
    surfaceTint: clamp(Number.isFinite(input.surfaceTint) ? (input.surfaceTint as number) : 1, 0.5, 1.5),
  }
}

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

type LabSample = [L: number, a: number, b: number, C: number]
type LabCluster = { L: number; a: number; b: number; C: number; H: number; share: number; score: number }

function clusterPixelsOklab(data: ArrayLike<number>, maxClusters = 8): { clusters: LabCluster[]; chromaticShare: number } {
  const samples: LabSample[] = []
  let chromatic = 0
  for (let i = 0; i + 3 < data.length; i += 4) {
    if ((data[i + 3] ?? 0) < 128) continue
    const [L, a, b] = oklab(data[i] ?? 0, data[i + 1] ?? 0, data[i + 2] ?? 0)
    const C = Math.hypot(a, b)
    if (C >= 0.032) chromatic++
    samples.push([L, a, b, C])
  }
  const total = samples.length
  if (total === 0) return { clusters: [], chromaticShare: 0 }

  const buckets: LabSample[][] = [samples]
  while (buckets.length < maxClusters) {
    let bestIdx = -1
    let bestScore = 0
    let bestChan: 0 | 1 | 2 = 0
    for (let bi = 0; bi < buckets.length; bi++) {
      const bucket = buckets[bi]!
      if (bucket.length < 4) continue
      let minL = 1, maxL = 0, minA = 1, maxA = -1, minB = 1, maxB = -1, cSum = 0
      for (const p of bucket) {
        if (p[0] < minL) minL = p[0]
        if (p[0] > maxL) maxL = p[0]
        if (p[1] < minA) minA = p[1]
        if (p[1] > maxA) maxA = p[1]
        if (p[2] < minB) minB = p[2]
        if (p[2] > maxB) maxB = p[2]
        cSum += p[3]
      }
      const spanL = maxL - minL
      const spanA = (maxA - minA) * 1.6
      const spanB = (maxB - minB) * 1.6
      const span = Math.max(spanL, spanA, spanB)
      const sc = span * Math.sqrt(bucket.length) * (1 + (cSum / bucket.length) * 5)
      if (sc > bestScore) {
        bestScore = sc
        bestIdx = bi
        bestChan = spanL >= spanA && spanL >= spanB ? 0 : spanA >= spanB ? 1 : 2
      }
    }
    if (bestIdx < 0 || bestScore <= 1e-4) break
    const picked = buckets[bestIdx]!
    picked.sort((x, y) => x[bestChan] - y[bestChan])
    const mid = picked.length >> 1
    buckets.splice(bestIdx, 1, picked.slice(0, mid), picked.slice(mid))
  }

  let centroids: [number, number, number][] = buckets.map((bucket) => {
    let sL = 0, sA = 0, sB = 0, wSum = 0
    for (const p of bucket) {
      const w = 1 + p[3] * 3
      sL += p[0] * w
      sA += p[1] * w
      sB += p[2] * w
      wSum += w
    }
    return [sL / wSum, sA / wSum, sB / wSum]
  })

  const counts = new Float64Array(centroids.length)
  for (let iter = 0; iter < 4; iter++) {
    const sums = centroids.map(() => [0, 0, 0, 0] as [number, number, number, number])
    counts.fill(0)
    for (const p of samples) {
      let best = 0
      let bestD = Infinity
      for (let ci = 0; ci < centroids.length; ci++) {
        const c = centroids[ci]!
        const dL = p[0] - c[0]
        const dA = p[1] - c[1]
        const dB = p[2] - c[2]
        const d = dL * dL + 1.8 * (dA * dA + dB * dB)
        if (d < bestD) {
          bestD = d
          best = ci
        }
      }
      const w = 1 + p[3] * 2
      const s = sums[best]!
      s[0] += p[0] * w
      s[1] += p[1] * w
      s[2] += p[2] * w
      s[3] += w
      counts[best] = (counts[best] ?? 0) + 1
    }
    centroids = centroids.map((prev, ci) => {
      const s = sums[ci]!
      return s[3] > 0 ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : prev
    })
  }

  const clusters: LabCluster[] = []
  for (let ci = 0; ci < centroids.length; ci++) {
    const share = (counts[ci] ?? 0) / total
    if (share <= 0) continue
    const [L, a, b] = centroids[ci]!
    const C = Math.hypot(a, b)
    const H = wrapHue((Math.atan2(b, a) * 180) / Math.PI)
    const midtone = clamp(1 - Math.abs(L - 0.54) * 1.15, 0.25, 1)
    const score = share ** 0.45 * C ** 1.35 * (0.45 + 0.55 * midtone)
    clusters.push({ L, a, b, C, H, share, score })
  }
  clusters.sort((x, y) => y.score - x.score)
  return { clusters, chromaticShare: chromatic / total }
}

function naturalAccentChroma(c: number): number {
  return Math.round(clamp(0.36 + c * 3.0, 0.4, 1) * 100) / 100
}

/**
 * Extracts 3 to 4 harmonized 3-anchor palette variants from RGBA pixel data.
 * Splits neutral ground (stockHue + inkHue) from standout accent and companion hues,
 * keeping natural photo chroma instead of forcing every picture to full saturation.
 */
export function paletteVariantsFromPixels(data: ArrayLike<number>): PoeticPaletteVariant[] {
  const { clusters, chromaticShare } = clusterPixelsOklab(data, 8)
  if (clusters.length === 0 || chromaticShare < 0.02) {
    const mono: PoeticPaletteSeed = {
      stockHue: 80,
      inkHue: 265,
      accentHue: 266,
      accent2Hue: 56,
      chroma: 0,
      accentChroma: 0.5,
      surfaceTint: 1,
    }
    return [{ id: 'balanced', label: 'Monochrome', seed: mono }]
  }

  const accentCluster = clusters.find((c) => c.C >= 0.032) ?? clusters[0]!
  const accentHue = accentCluster.H
  const altCluster =
    clusters.find((c) => c !== accentCluster && c.C >= 0.03 && c.share >= 0.025 && hueDistance(c.H, accentHue) >= 34) ??
    null
  const nearCompanion =
    clusters.find((c) => c !== accentCluster && c.C >= 0.022 && hueDistance(c.H, accentHue) >= 12 && hueDistance(c.H, accentHue) < 34) ??
    null
  const accent2Hue = altCluster ? altCluster.H : nearCompanion ? nearCompanion.H : wrapHue(accentHue - 16)

  // Deepest prominent chromatic shadow anchors Base/Ink; lightest prominent region anchors Paper stock.
  let inkCluster: LabCluster | null = null
  let bestInk = -1
  for (const c of clusters) {
    if (c.L > 0.58 || c.C < 0.014) continue
    const sc = c.share ** 0.5 * (1 - c.L) * (0.35 + c.C * 6)
    if (sc > bestInk) {
      bestInk = sc
      inkCluster = c
    }
  }
  const inkHue = inkCluster ? inkCluster.H : wrapHue(accentHue + 10)

  let stockCluster: LabCluster | null = null
  let bestStock = -1
  for (const c of clusters) {
    if (c.L < 0.52 || c.share < 0.05 || c.C < 0.01) continue
    const sc = c.share * (0.45 + c.L) * (1 - Math.min(0.6, c.C * 2.5))
    if (sc > bestStock) {
      bestStock = sc
      stockCluster = c
    }
  }
  const stockHue = stockCluster ? stockCluster.H : nearCompanion ? nearCompanion.H : wrapHue(inkHue - 12)

  const baseChroma = naturalAccentChroma(accentCluster.C)
  const balanced: PoeticPaletteSeed = {
    stockHue,
    inkHue,
    accentHue,
    accent2Hue,
    chroma: 1,
    accentChroma: baseChroma,
    surfaceTint: 1,
  }
  const vivid: PoeticPaletteSeed = {
    stockHue: accentHue,
    inkHue,
    accentHue,
    accent2Hue,
    chroma: 1,
    accentChroma: Math.round(clamp(Math.max(0.82, baseChroma * 1.28), 0.4, 1) * 100) / 100,
    surfaceTint: 1.25,
  }
  const quiet: PoeticPaletteSeed = {
    stockHue,
    inkHue,
    accentHue,
    accent2Hue,
    chroma: 1,
    accentChroma: Math.round(clamp(baseChroma * 0.68, 0.36, 0.72) * 100) / 100,
    surfaceTint: 0.72,
  }

  const variants: PoeticPaletteVariant[] = [
    { id: 'balanced', label: 'Balanced', seed: balanced },
    { id: 'vivid', label: 'Vivid', seed: vivid },
    { id: 'quiet', label: 'Quiet', seed: quiet },
  ]

  if (altCluster) {
    variants.push({
      id: 'alternate',
      label: 'Alt accent',
      seed: {
        stockHue,
        inkHue,
        accentHue: altCluster.H,
        accent2Hue: accentHue,
        chroma: 1,
        accentChroma: naturalAccentChroma(altCluster.C),
        surfaceTint: 1,
      },
    })
  }
  return variants
}

async function readPixels64(source: Blob | string): Promise<Uint8ClampedArray> {
  const blob = typeof source === 'string' ? await (await fetch(source)).blob() : source
  const bitmap = await createImageBitmap(blob, { resizeWidth: 64, resizeHeight: 64 })
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D is unavailable')
  ctx.drawImage(bitmap, 0, 0)
  bitmap.close()
  return ctx.getImageData(0, 0, 64, 64).data
}

/** Reads an image (a File/Blob or a same-origin or CORS-enabled URL) and returns its two seed hues. */
export async function seedHuesFromImage(source: Blob | string): Promise<[number, number] | null> {
  return seedHuesFromPixels(await readPixels64(source))
}

/** Reads an image and returns its dominant seed hue. */
export async function seedHueFromImage(source: Blob | string): Promise<number | null> {
  return (await seedHuesFromImage(source))?.[0] ?? null
}

/** Reads an image and returns 3 to 4 harmonized palette variants derived from its pixel clusters. */
export async function paletteVariantsFromImage(source: Blob | string): Promise<PoeticPaletteVariant[]> {
  return paletteVariantsFromPixels(await readPixels64(source))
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

export type SeedHueSeat = 'accent' | 'accent-2' | 'ink'

/**
 * Accent and frame tokens the seed hues drive, as [name, lightness, chroma, hue offset, seed hue].
 * tokens.css caps each one's chroma at --poetic-seed-max-<name>; seed.test.ts checks this table against tokens.css.
 */
export const SEED_ACCENT_TOKENS: readonly (readonly [string, number, number, number, SeedHueSeat])[] = [
  ['clay-soft', 0.948, 0.032, 2, 'accent'],
  ['clay-edge', 0.82, 0.075, 2, 'accent'],
  ['clay-solid', 0.465, 0.2, 0, 'accent'],
  ['clay-hover', 0.415, 0.2, 0, 'accent'],
  ['clay-ink', 0.435, 0.18, 0, 'accent'],
  ['play-clay-shade', 0.42, 0.19, 0, 'accent'],
  ['play-clay-base', 0.53, 0.215, -3, 'accent'],
  ['play-clay-light', 0.68, 0.15, -8, 'accent'],
  ['play-clay-outline', 0.32, 0.15, 0, 'accent'],
  ['accent-2-ink', 0.46, 0.15, 0, 'accent-2'],
  ['frame-bg', 0.255, 0.04, 0, 'ink'],
  ['frame-muted', 0.73, 0.095, 0, 'accent-2'],
  ['ink-clay-soft', 0.265, 0.06, 0, 'accent'],
  ['ink-clay-edge', 0.44, 0.11, 0, 'accent'],
  ['ink-clay-solid', 0.7, 0.15, 0, 'accent'],
  ['ink-clay-hover', 0.745, 0.14, 0, 'accent'],
  ['ink-clay-ink', 0.79, 0.11, 0, 'accent'],
  ['ink-play-clay-outline', 0.8, 0.1, -4, 'accent'],
  ['ink-accent-2-ink', 0.79, 0.11, 0, 'accent-2'],
  ['ink-frame-bg', 0.125, 0.026, 0, 'ink'],
  ['ink-frame-muted', 0.75, 0.095, 0, 'accent-2'],
]

function oklchToLinearRgb(L: number, C: number, hue: number, gamut: SeedGamut): [number, number, number] {
  const h = (hue * Math.PI) / 180
  const a = C * Math.cos(h)
  const b = C * Math.sin(h)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const [rx, ry, rz] = LMS_TO_RGB[gamut][0]!
  const [gx, gy, gz] = LMS_TO_RGB[gamut][1]!
  const [bx, by, bz] = LMS_TO_RGB[gamut][2]!
  return [rx * l + ry * m + rz * s, gx * l + gy * m + gz * s, bx * l + by * m + bz * s]
}

export function inGamut(L: number, C: number, hue: number, gamut: SeedGamut): boolean {
  return oklchToLinearRgb(L, C, hue, gamut).every((v) => v >= -1e-6 && v <= 1 + 1e-6)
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

/** Converts an OKLCH colour to a gamut-safe #RRGGBB sRGB hex string. */
export function oklchToHex(L: number, C: number, hue: number): string {
  const safeC = Math.min(Math.max(0, C), maxChroma(L, wrapHue(hue), 'srgb'))
  const rgb = oklchToLinearRgb(L, safeC, wrapHue(hue), 'srgb').map((v) => Math.round(linToSrgb(v) * 255))
  return `#${rgb.map((n) => n.toString(16).padStart(2, '0')).join('').toUpperCase()}`
}

/** WCAG 2 contrast ratio between two #RRGGBB hex colours. */
export function contrastRatio(hexA: string, hexB: string): number {
  const lum = (hex: string) => {
    const clean = hex.startsWith('#') ? hex.slice(1) : hex
    const r = linear(parseInt(clean.slice(0, 2), 16))
    const g = linear(parseInt(clean.slice(2, 4), 16))
    const b = linear(parseInt(clean.slice(4, 6), 16))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const la = lum(hexA)
  const lb = lum(hexB)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/** The 5 headline design-token swatches (Base, Accent, Muted, Surface, Card) projected from a palette seed. */
export function resolvePaletteSwatches(seed: PoeticPaletteSeed, theme: 'paper' | 'ink' = 'paper'): PoeticSwatch[] {
  const scale = seed.chroma * seed.accentChroma
  const tint = seed.chroma * seed.surfaceTint
  if (theme === 'ink') {
    return [
      { role: 'base', label: 'Base', hex: oklchToHex(0.125, 0.026 * seed.chroma, seed.inkHue) },
      { role: 'accent', label: 'Accent', hex: oklchToHex(0.7, 0.15 * scale, seed.accentHue) },
      { role: 'muted', label: 'Muted', hex: oklchToHex(0.75, 0.095 * scale, seed.accent2Hue) },
      { role: 'surface', label: 'Surface', hex: oklchToHex(0.16, 0.022 * tint, seed.inkHue) },
      { role: 'card', label: 'Card', hex: oklchToHex(0.215, 0.024 * tint, seed.inkHue) },
    ]
  }
  return [
    { role: 'base', label: 'Base', hex: oklchToHex(0.255, 0.04 * seed.chroma, seed.inkHue) },
    { role: 'accent', label: 'Accent', hex: oklchToHex(0.465, 0.2 * scale, seed.accentHue) },
    { role: 'muted', label: 'Muted', hex: oklchToHex(0.73, 0.095 * scale, seed.accent2Hue) },
    { role: 'surface', label: 'Surface', hex: oklchToHex(0.932, 0.017 * tint, seed.stockHue) },
    { role: 'card', label: 'Card', hex: oklchToHex(0.978, 0.006 * tint, seed.stockHue) },
  ]
}

/** The --poetic-seed-max-* values that keep every accent and frame token for these hues on screen. */
export function seedChromaLimits(
  hue: number,
  gamut: SeedGamut,
  hue2 = (hue + SECOND_HUE_OFFSET) % 360,
  inkHue = hue,
): Record<string, number> {
  return Object.fromEntries(
    SEED_ACCENT_TOKENS.map(([name, L, , offset, seat]) => {
      const seatHue = seat === 'accent' ? hue : seat === 'accent-2' ? hue2 : inkHue
      return [`--poetic-seed-max-${name}`, maxChroma(L, (seatHue + offset + 360) % 360, gamut)]
    }),
  )
}
