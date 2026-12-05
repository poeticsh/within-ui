export type PlayHue = 'clay' | 'vermilion' | 'moss' | 'ochre'

const BAYER_4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const STEPS = ['light', 'base', 'shade'] as const

// Big-cell ordered dither between the three steps of one hue, light at the top-left.
export function BlockField({ hue, cols = 24, rows = 12 }: { hue: PlayHue; cols?: number; rows?: number }) {
  const cells = []
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const tone = Math.min(0.999, (x / cols) * 0.45 + (y / rows) * 0.55 + Math.sin(x * 0.7 + y) * 0.06) * 2
      const step = Math.floor(tone) + (tone % 1 > (BAYER_4[(y % 4) * 4 + (x % 4)]! + 0.5) / 16 ? 1 : 0)
      cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={`var(--poetic-play-${hue}-${STEPS[Math.min(2, Math.max(0, step))]})`} />)
    }
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox={`0 0 ${cols} ${rows}`} preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      {cells}
    </svg>
  )
}

// White die-cut edge plus a soft lift, so a pixel icon reads as a sticker on a loud field.
export const STICKER = {
  filter:
    'drop-shadow(3px 0 0 white) drop-shadow(-3px 0 0 white) drop-shadow(0 3px 0 white) drop-shadow(0 -3px 0 white) drop-shadow(0 4px 6px oklch(0.2 0.04 265 / 0.25))',
}
