export type Rgba = readonly [number, number, number, number]

export type DitherColorName = 'ink' | 'blue' | 'purple' | 'green' | 'pink' | 'orange' | 'red' | 'grey'

const FALLBACKS: Record<DitherColorName, string> = {
  blue: 'oklch(0.64 0.16 245)',
  green: 'oklch(0.68 0.16 152)',
  grey: 'oklch(0.6 0 0)',
  ink: 'oklch(0.6 0.2 270)',
  orange: 'oklch(0.72 0.16 58)',
  pink: 'oklch(0.66 0.19 352)',
  purple: 'oklch(0.62 0.2 302)',
  red: 'oklch(0.62 0.21 26)',
}

const DITHER_COLORS: Record<DitherColorName, `--${string}`> = {
  blue: '--dither-color-blue',
  green: '--dither-color-green',
  grey: '--dither-color-grey',
  ink: '--dither-ink',
  orange: '--dither-color-orange',
  pink: '--dither-color-pink',
  purple: '--dither-color-purple',
  red: '--dither-color-red',
}

export type DitherColor = DitherColorName | (string & {})
export type DitherPalette = readonly [DitherColor, DitherColor, ...DitherColor[]]

export const DEFAULT_PALETTE = ['--dither-paper', '--dither-ink'] as const satisfies DitherPalette

export const cssColor = (value: DitherColor): string => {
  if (Object.hasOwn(DITHER_COLORS, value)) {
    const k = value as DitherColorName
    return `var(${DITHER_COLORS[k]}, ${FALLBACKS[k]})`
  }
  return value.startsWith('--') ? `var(${value})` : value
}

export const MOTION = { base: 240, ease: 'cubic-bezier(0.23, 1, 0.32, 1)', fast: 150, slow: 600 } as const
