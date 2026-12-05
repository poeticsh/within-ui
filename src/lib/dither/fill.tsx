import type { ComponentProps } from 'react'
import { getThresholdMap, type DitherMatrix } from './matrices'
import { bloomLayerStyle, ditherPath, ditherRamp, fillTile, type Bloom, type FillEdge, type FillVariant } from './style'
import { cssColor, type DitherColor } from './tokens'

export interface FillRamp {
  edge: FillEdge
  at: number
  length: number
  extent?: number
}

export interface FillPatternProps {
  id: string
  fill: FillVariant
  color?: DitherColor
  cell?: number
  level?: number
  floor?: number
  matrix?: DitherMatrix
  ramp?: FillRamp
}

export const FillPattern = ({
  id,
  fill,
  color = 'ink',
  cell = 3,
  level = 1,
  floor = 0.0625,
  matrix = 'bayer4',
  ramp,
}: FillPatternProps) => {
  const ink = { fill: cssColor(color) }
  if (fill === 'solid') {
    return (
      <pattern id={id} width={cell} height={cell} patternUnits="userSpaceOnUse">
        <rect width={cell} height={cell} style={ink} />
      </pattern>
    )
  }
  if (fill === 'dotted' || fill === 'hatched') {
    const { size, path } = fillTile(fill)
    return (
      <pattern id={id} width={size * cell} height={size * cell} patternUnits="userSpaceOnUse" shapeRendering="crispEdges">
        <path d={path} transform={`scale(${cell})`} style={ink} />
      </pattern>
    )
  }
  if (!ramp) {
    const tile = getThresholdMap(matrix).size * cell
    return (
      <pattern id={id} width={tile} height={tile} patternUnits="userSpaceOnUse" shapeRendering="crispEdges">
        <path d={ditherPath(level, matrix)} transform={`scale(${cell})`} style={ink} />
      </pattern>
    )
  }
  const tile = ditherRamp({ edge: ramp.edge, extent: (ramp.extent ?? ramp.length) / cell, from: level, length: ramp.length / cell, matrix, to: floor })
  const width = tile.width * cell
  const height = tile.height * cell
  const origin = {
    bottom: { x: 0, y: ramp.at - height },
    left: { x: ramp.at, y: 0 },
    right: { x: ramp.at - width, y: 0 },
    top: { x: 0, y: ramp.at },
  }[ramp.edge]
  return (
    <pattern id={id} x={origin.x} y={origin.y} width={width} height={height} patternUnits="userSpaceOnUse" shapeRendering="crispEdges">
      <path d={tile.path} transform={`scale(${cell})`} style={ink} />
    </pattern>
  )
}

export interface BloomGroupProps extends ComponentProps<'g'> {
  bloom: Bloom
}

export const BloomGroup = ({ bloom, style, ...props }: BloomGroupProps) => {
  const layer = bloomLayerStyle(bloom)
  return layer ? <g aria-hidden="true" {...props} style={{ ...layer, ...style }} /> : null
}
