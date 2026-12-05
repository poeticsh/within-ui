import { getThresholdMap } from './matrices'
import type { Rgba } from './tokens'

export type OrderedMethod = 'bayer4' | 'bayer8' | 'blue-noise'
export type DiffusionMethod = 'floyd-steinberg' | 'atkinson' | 'sierra-lite'
export type DitherMethod = OrderedMethod | DiffusionMethod
export type PaletteColor = readonly [number, number, number] | Rgba
export type ImagePalette = readonly [PaletteColor, PaletteColor, ...PaletteColor[]]

export interface PixelBuffer {
  readonly data: Uint8ClampedArray
  readonly width: number
  readonly height: number
}

interface SharedOptions {
  palette?: ImagePalette
  threshold?: number
}

export interface OrderedOptions extends SharedOptions {
  method: OrderedMethod
}

export interface DiffusionOptions extends SharedOptions {
  method: DiffusionMethod
  serpentine?: boolean
}

export type DiffuseOptions = OrderedOptions | DiffusionOptions

const BW: ImagePalette = [[0, 0, 0], [1, 1, 1]]
type Kernel = readonly (readonly [number, number, number])[]

const KERNELS: Record<DiffusionMethod, Kernel> = {
  atkinson: [[1, 0, 1 / 8], [2, 0, 1 / 8], [-1, 1, 1 / 8], [0, 1, 1 / 8], [1, 1, 1 / 8], [0, 2, 1 / 8]],
  'floyd-steinberg': [[1, 0, 7 / 16], [-1, 1, 3 / 16], [0, 1, 5 / 16], [1, 1, 1 / 16]],
  'sierra-lite': [[1, 0, 2 / 4], [-1, 1, 1 / 4], [0, 1, 1 / 4]],
}

const nearest = (palette: ImagePalette, r: number, g: number, b: number) => {
  let best = 0
  let bestDist = Infinity
  for (let i = 0; i < palette.length; i++) {
    const c = palette[i]
    if (!c) continue
    const dr = r - c[0], dg = g - c[1], db = b - c[2]
    const d = 0.3 * dr * dr + 0.59 * dg * dg + 0.11 * db * db
    if (d < bestDist) { bestDist = d; best = i }
  }
  return palette[best] ?? palette[0]
}

const write = (out: Uint8ClampedArray, o: number, c: PaletteColor, a: number) => {
  out[o] = c[0] * 255
  out[o + 1] = c[1] * 255
  out[o + 2] = c[2] * 255
  out[o + 3] = a
}

export const ditherImage = (
  image: PixelBuffer,
  options: DiffuseOptions = { method: 'floyd-steinberg' },
): ImageData => {
  const { data, width, height } = image
  const palette = options.palette ?? BW
  const bias = 0.5 - (options.threshold ?? 0.5)
  const out = new Uint8ClampedArray(data.length)

  if (options.method === 'bayer4' || options.method === 'bayer8' || options.method === 'blue-noise') {
    const map = getThresholdMap(options.method)
    const spread = 1 / (palette.length - 1)
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const o = (y * width + x) * 4
        const t = map.thresholds[(y % map.size) * map.size + (x % map.size)] ?? 0.5
        const shift = (0.5 - t) * spread + bias
        const c = nearest(palette, (data[o] ?? 0) / 255 + shift, (data[o + 1] ?? 0) / 255 + shift, (data[o + 2] ?? 0) / 255 + shift)
        write(out, o, c, data[o + 3] ?? 255)
      }
    }
    return new ImageData(out, width, height)
  }

  const kernel = KERNELS[options.method]
  const serpentine = (options as DiffusionOptions).serpentine ?? true
  const work = new Float32Array(width * height * 3)
  for (let i = 0; i < width * height; i++) {
    work[i * 3] = (data[i * 4] ?? 0) / 255 + bias
    work[i * 3 + 1] = (data[i * 4 + 1] ?? 0) / 255 + bias
    work[i * 3 + 2] = (data[i * 4 + 2] ?? 0) / 255 + bias
  }
  for (let y = 0; y < height; y++) {
    const rev = serpentine && y % 2 === 1
    for (let step = 0; step < width; step++) {
      const x = rev ? width - 1 - step : step
      const i = y * width + x
      const r = work[i * 3] ?? 0, g = work[i * 3 + 1] ?? 0, b = work[i * 3 + 2] ?? 0
      const c = nearest(palette, r, g, b)
      write(out, i * 4, c, data[i * 4 + 3] ?? 255)
      const er = r - c[0], eg = g - c[1], eb = b - c[2]
      for (const [dx, dy, w] of kernel) {
        const nx = rev ? x - dx : x + dx
        const ny = y + dy
        if (nx < 0 || nx >= width || ny >= height) continue
        const t = (ny * width + nx) * 3
        work[t] = (work[t] ?? 0) + er * w
        work[t + 1] = (work[t + 1] ?? 0) + eg * w
        work[t + 2] = (work[t + 2] ?? 0) + eb * w
      }
    }
  }
  return new ImageData(out, width, height)
}
