'use client'

import type { HTMLAttributes, SVGProps } from 'react'
import { cn } from '../lib/cn'
import { isInked } from '../lib/dither/matrices'
import { POETIC_MARK_PATH, POETIC_MARK_VIEWBOX } from './brand'

/** Cheap deterministic 0..1 noise per cell and frame. */
function cellNoise(x: number, y: number, frame: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + frame * 74.7) * 43758.5453
  return n - Math.floor(n)
}

/**
 * Inked pixel cells, as [column, row], for a tone that falls from solid ink (column 0) to paper.
 * Frame 0 is the calm shoreline; later frames reach a little further or shorter and scatter the pixels.
 */
export function shorelineCells(
  columns: number,
  rows: number,
  frame = 0,
): Array<readonly [number, number]> {
  const reach = frame === 0 ? 1 : 0.85 + cellNoise(frame, 0, frame) * 0.3
  const cells: Array<readonly [number, number]> = []
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      // Foam grows with distance: the cells next to the solid ink stay calm so ink thins, never snaps.
      const jitter = frame === 0 ? 0 : (cellNoise(x, y, frame) - 0.5) * 0.6 * (x / columns)
      if (isInked('bayer4', x, y, 1 - x / (columns * reach) + jitter)) cells.push([x, y])
    }
  }
  return cells
}

export interface ShorelineProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Width of the dissolve in pixel cells. */
  columns?: number | undefined
  /** Size of one pixel cell in CSS px. */
  cell?: number | undefined
  /** Rows of cells to draw; extra is clipped by the parent. */
  rows?: number | undefined
  /** Shuffle the pixels through a few frames so the edge foams. Still under reduced motion. */
  foam?: boolean | undefined
}

/**
 * The shoreline: where solid ink (done, current) breaks into ordered square pixels (arriving,
 * in progress) and then into paper. Draws in currentColor; place it against the edge of a solid fill.
 */
// Must match the slot length in the poetic-foam keyframes (100% / 6).
const FOAM_FRAMES = 6

export function Shoreline({
  columns = 12,
  cell = 2,
  rows = 8,
  foam = false,
  className,
  style,
  ...props
}: ShorelineProps) {
  const paths = Array.from({ length: foam ? FOAM_FRAMES : 1 }, (_, f) =>
    shorelineCells(columns, rows, f)
      .map(([x, y]) => `M${x * cell} ${y * cell}h${cell}v${cell}h-${cell}z`)
      .join(''),
  )
  return (
    <svg
      aria-hidden="true"
      width={columns * cell}
      height={rows * cell}
      shapeRendering="crispEdges"
      className={cn('pointer-events-none fill-current', foam && 'poetic-foam', className)}
      style={style}
      {...props}
    >
      {paths.map((d, f) => (
        <path key={f} d={d} style={{ ['--poetic-foam-i' as string]: f }} />
      ))}
    </svg>
  )
}

export interface TideLoaderProps extends HTMLAttributes<HTMLSpanElement> {
  /** Accessible label. */
  label?: string | undefined
}

/** The wave mark filling like a tide: solid ink below the waterline, dots at it, paper above. */
export function TideLoader({ label = 'Loading', className, ...props }: TideLoaderProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn('inline-flex w-10 text-accent', className)}
      {...props}
    >
      <span className="relative block w-full">
        <svg viewBox={POETIC_MARK_VIEWBOX} className="block w-full fill-current opacity-15" aria-hidden="true">
          <path d={POETIC_MARK_PATH} />
        </svg>
        <svg
          viewBox={POETIC_MARK_VIEWBOX}
          className="poetic-tide absolute inset-0 block w-full fill-current"
          aria-hidden="true"
        >
          <path d={POETIC_MARK_PATH} />
        </svg>
      </span>
    </span>
  )
}
