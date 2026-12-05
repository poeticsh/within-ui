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

/**
 * The OKLCH hue (0-360) that dominates RGBA pixel data, weighted by chroma so vivid colours win
 * over large dull areas. Returns null when the image is essentially grey.
 */
export function seedHueFromPixels(data: ArrayLike<number>): number | null {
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
  let best = 0
  let bestScore = -1
  for (let i = 0; i < BINS; i++) {
    const score = (weight[(i + BINS - 1) % BINS] ?? 0) + (weight[i] ?? 0) + (weight[(i + 1) % BINS] ?? 0)
    if (score > bestScore) {
      bestScore = score
      best = i
    }
  }
  let a = 0
  let b = 0
  for (const i of [(best + BINS - 1) % BINS, best, (best + 1) % BINS]) {
    a += sumA[i] ?? 0
    b += sumB[i] ?? 0
  }
  return Math.round(((Math.atan2(b, a) * 180) / Math.PI + 360) % 360)
}

/** Reads an image (a File/Blob or a same-origin or CORS-enabled URL) and returns its seed hue. */
export async function seedHueFromImage(source: Blob | string): Promise<number | null> {
  const blob = typeof source === 'string' ? await (await fetch(source)).blob() : source
  const bitmap = await createImageBitmap(blob, { resizeWidth: 64, resizeHeight: 64 })
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D is unavailable')
  ctx.drawImage(bitmap, 0, 0)
  bitmap.close()
  return seedHueFromPixels(ctx.getImageData(0, 0, 64, 64).data)
}
