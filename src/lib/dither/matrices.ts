import { BLUE_NOISE_64_BASE64 } from './blue-noise'

export type DitherMatrix = 'bayer2' | 'bayer4' | 'bayer8' | 'blue-noise'

export interface ThresholdMap {
  readonly size: number
  readonly thresholds: Float32Array
  readonly ranks: Uint8Array
  readonly steps: number
}

const fromRanks = (size: number, ranks: Uint8Array, steps: number): ThresholdMap => ({
  ranks,
  size,
  steps,
  thresholds: Float32Array.from(ranks, (rank) => (rank + 0.5) / steps),
})

const bayerRanks = (size: number): Uint8Array => {
  const ranks = new Uint8Array(size * size)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let rank = 0
      for (let bit = 1; bit < size; bit *= 2) {
        const xb = Math.floor(x / bit) % 2
        const yb = Math.floor(y / bit) % 2
        rank = rank * 4 + 2 * ((xb + yb) % 2) + yb
      }
      ranks[y * size + x] = rank
    }
  }
  return ranks
}

const BAYER_2 = fromRanks(2, bayerRanks(2), 4)
export const BAYER_4 = fromRanks(4, bayerRanks(4), 16)
const BAYER_8 = fromRanks(8, bayerRanks(8), 64)
let blueNoise: ThresholdMap | undefined

export const getThresholdMap = (matrix: DitherMatrix): ThresholdMap => {
  if (matrix === 'bayer4') return BAYER_4
  if (matrix === 'bayer2') return BAYER_2
  if (matrix === 'bayer8') return BAYER_8
  if (!blueNoise) {
    const bin = atob(BLUE_NOISE_64_BASE64)
    blueNoise = fromRanks(64, Uint8Array.from(bin, (c) => c.codePointAt(0) ?? 0), 256)
  }
  return blueNoise
}

const wrap = (v: number, s: number) => ((Math.floor(v) % s) + s) % s

export const thresholdAt = (matrix: DitherMatrix, x: number, y: number) => {
  const map = getThresholdMap(matrix)
  return map.thresholds[wrap(y, map.size) * map.size + wrap(x, map.size)] ?? 0
}

export const isInked = (matrix: DitherMatrix, x: number, y: number, tone: number) =>
  tone > thresholdAt(matrix, x, y)
