import type { CSSProperties } from 'react'
import { getThresholdMap, type DitherMatrix } from './matrices'
import { cssColor, type DitherColor, type DitherColorName } from './tokens'

export type FillVariant = 'gradient' | 'dotted' | 'hatched' | 'solid'
export type FillEdge = 'top' | 'bottom' | 'left' | 'right'
export type Bloom = 'off' | 'low' | 'high'

export const SERIES_COLORS = [
  'ink',
  'orange',
  'green',
  'pink',
  'purple',
  'blue',
  'red',
  'grey',
] as const satisfies readonly [DitherColorName, ...DitherColorName[]]

export const seriesColor = (color: DitherColor | undefined, index: number) =>
  color ?? SERIES_COLORS[index % SERIES_COLORS.length] ?? 'ink'

const cellsPath = (width: number, height: number, inked: (x: number, y: number) => boolean) => {
  let path = ''
  for (let y = 0; y < height; y++) {
    let start = -1
    for (let x = 0; x <= width; x++) {
      const on = x < width && inked(x, y)
      if (on && start === -1) start = x
      else if (!on && start !== -1) {
        path += `M${start} ${y}h${x - start}v1h${start - x}z`
        start = -1
      }
    }
  }
  return path
}

const pathCache = new Map<string, string>()

export const ditherPath = (level: number, matrix: DitherMatrix = 'bayer4') => {
  const key = `${matrix}:${level}`
  const cached = pathCache.get(key)
  if (cached !== undefined) return cached
  const { size, thresholds } = getThresholdMap(matrix)
  const path = cellsPath(size, size, (x, y) => level > (thresholds[y * size + x] ?? 1))
  pathCache.set(key, path)
  return path
}

const svgUrl = (width: number, height: number, path: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges"><path d="${path}"/></svg>`)}")`

const ditherMask = (level: number, matrix: DitherMatrix = 'bayer4') => {
  const { size } = getThresholdMap(matrix)
  return svgUrl(size, size, ditherPath(level, matrix))
}

export interface DitherMaskStyleOptions {
  matrix?: DitherMatrix
  cell?: number | string
}

const times = (cell: number | string, count: number) =>
  typeof cell === 'number' ? `${cell * count}px` : `calc(${cell} * ${count})`

export const ditherMaskStyle = (
  level: number,
  { matrix = 'bayer4', cell = 'var(--dither-cell)' }: DitherMaskStyleOptions = {},
): CSSProperties => {
  const { size } = getThresholdMap(matrix)
  const image = ditherMask(level, matrix)
  const tile = times(cell, size)
  return { WebkitMaskImage: image, WebkitMaskRepeat: 'repeat', WebkitMaskSize: tile, maskImage: image, maskRepeat: 'repeat', maskSize: tile }
}

const DOTTED = { path: cellsPath(4, 4, (x, y) => y % 2 === 0 && (x + y / 2) % 2 === 0), size: 4 }
const HATCHED = { path: cellsPath(4, 4, (x, y) => (x + y) % 4 === 3), size: 4 }
export const fillTile = (variant: 'dotted' | 'hatched') => (variant === 'dotted' ? DOTTED : HATCHED)

export interface RampOptions {
  edge: FillEdge
  length: number
  extent?: number
  from: number
  to: number
  matrix?: DitherMatrix
}

export interface RampTile {
  width: number
  height: number
  path: string
}

const rampCache = new Map<string, RampTile>()

export const ditherRamp = ({ edge, length, extent = length, from, to, matrix = 'bayer4' }: RampOptions): RampTile => {
  const key = `${edge}:${length}:${extent}:${from}:${to}:${matrix}`
  const cached = rampCache.get(key)
  if (cached) return cached
  const { size, thresholds } = getThresholdMap(matrix)
  const fade = Math.max(1, Math.round(length))
  const along = Math.ceil(Math.max(fade, extent) / size) * size
  const vertical = edge === 'top' || edge === 'bottom'
  const width = vertical ? size : along
  const height = vertical ? along : size
  const levelAt = (i: number) => {
    const step = edge === 'top' || edge === 'left' ? i : along - 1 - i
    return step >= fade ? to : from + (to - from) * ((step + 0.5) / fade)
  }
  const tile: RampTile = {
    width,
    height,
    path: cellsPath(width, height, (x, y) => levelAt(vertical ? y : x) > (thresholds[(y % size) * size + (x % size)] ?? 1)),
  }
  rampCache.set(key, tile)
  return tile
}

const EDGE_POS: Record<FillEdge, string> = { bottom: 'left bottom', left: 'left top', right: 'right top', top: 'left top' }

export interface FillStyleOptions {
  color?: DitherColor
  cell?: number | string
  edge?: FillEdge
  length?: number
  from?: number
  to?: number
  matrix?: DitherMatrix
}

export const fillStyle = (
  variant: FillVariant,
  { color = 'ink', cell = 'var(--dither-cell)', edge = 'bottom', length = 24, from = 1, to = 0.0625, matrix = 'bayer4' }: FillStyleOptions = {},
): CSSProperties => {
  const backgroundColor = cssColor(color)
  if (variant === 'solid') return { backgroundColor }
  if (variant === 'dotted' || variant === 'hatched') {
    const { size, path } = fillTile(variant)
    const image = svgUrl(size, size, path)
    const tile = times(cell, size)
    return { WebkitMaskImage: image, WebkitMaskSize: tile, backgroundColor, maskImage: image, maskSize: tile }
  }
  const ramp = ditherRamp({ edge, from, length, matrix, to })
  const { size } = getThresholdMap(matrix)
  const image = `${svgUrl(ramp.width, ramp.height, ramp.path)}, ${ditherMask(to, matrix)}`
  const maskSize = `${times(cell, ramp.width)} ${times(cell, ramp.height)}, ${times(cell, size)}`
  const maskRepeat = `${edge === 'top' || edge === 'bottom' ? 'repeat-x' : 'repeat-y'}, repeat`
  const maskPosition = `${EDGE_POS[edge]}, ${EDGE_POS[edge]}`
  return {
    WebkitMaskImage: image,
    WebkitMaskPosition: maskPosition,
    WebkitMaskRepeat: maskRepeat,
    WebkitMaskSize: maskSize,
    backgroundColor,
    maskImage: image,
    maskPosition,
    maskRepeat,
    maskSize,
  }
}

const BLOOM_LEVELS = { high: { blur: 18, strength: 0.55 }, low: { blur: 10, strength: 0.3 } } as const

export const bloomLayerStyle = (bloom: Bloom): CSSProperties | undefined => {
  if (bloom === 'off') return undefined
  const { blur, strength } = BLOOM_LEVELS[bloom]
  return { filter: `blur(${blur}px)`, opacity: `calc(var(--dither-bloom, 1) * ${strength})` }
}
