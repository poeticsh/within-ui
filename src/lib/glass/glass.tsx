'use client'

import {
  Children,
  cloneElement,
  useMemo,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react'

import { GlassLayer, type GlassOptics } from './glass-layer'

export type GlassProps = {
  children?: ReactNode
  /** Frosted backdrop blur in px, like CSS `blur()`. Default `8`. */
  blur?: number
  /** Translucent tint opacity over the refracted backdrop (0–1). Default `0.18`. */
  tint?: number
  /** Rim refraction strength multiplier. Default `1.4`. */
  refraction?: number
  /** Repaint the backdrop every frame when content moves behind the glass. */
  live?: boolean
  /** CSS selector of the ancestor whose content is refracted (default: page). */
  backdrop?: string
  /** CSS selector of elements excluded from refraction. */
  except?: string
  /** Attach the glass layer to the single child element (`<button>`, `<a>`, etc.) instead of a `<div>`. */
  asChild?: boolean
  /** Disable WebGL2 refraction and keep only the CSS fallback. */
  disabled?: boolean
  /** Optical overrides merged over the static frosted glass defaults. */
  optics?: GlassOptics
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export const DEFAULT_GLASS_OPTICS: GlassOptics = {
  bendMode: 'bezel',
  bendDepth: 0.34,
  refraction: 1.4,
  dispersion: 0.18,
  frostMix: 0.88,
  frostEdge: 0.72,
  saturation: 1.32,
  borderColor: '#ffffff',
  borderAlpha: 0.42,
  borderWidth: 1,
  rimShine: 0.22,
  light: 0,
  shadow: 0,
  cursorLight: false,
  pointerLight: false,
}

const DEFAULT_BLUR = 8
const DEFAULT_TINT = 0.18

const FALLBACK_CLASS =
  'border border-white/35 bg-white/(--poetic-glass-tint) backdrop-blur-(--poetic-glass-blur) backdrop-saturate-135'

export function Glass({
  children,
  blur = DEFAULT_BLUR,
  tint = DEFAULT_TINT,
  refraction,
  live = false,
  backdrop,
  except,
  asChild = false,
  disabled = false,
  optics,
  className = '',
  style,
  ...rest
}: GlassProps) {
  const clampedTint = Math.min(1, Math.max(0, tint))
  const clampedBlur = Math.max(0, blur)

  const vars = {
    '--poetic-glass-tint': `${clampedTint * 100}%`,
    '--poetic-glass-blur': `${clampedBlur}px`,
  } as CSSProperties

  const mergedOptics = useMemo<GlassOptics>(
    () => ({
      ...DEFAULT_GLASS_OPTICS,
      ...(refraction !== undefined ? { refraction } : {}),
      ...optics,
      cursorLight: false,
      pointerLight: false,
      dark: {
        tintColor: optics?.tintColor ?? '#ffffff',
        tint: clampedTint,
        borderColor: optics?.borderColor ?? '#ffffff',
        borderAlpha: optics?.borderAlpha ?? 0.42,
        ...optics?.dark,
      },
    }),
    [clampedTint, optics, refraction],
  )

  const layer = (
    <GlassLayer
      material="clear"
      tint={clampedTint}
      blur={clampedBlur}
      live={live}
      {...(backdrop !== undefined ? { backdrop } : {})}
      {...(except !== undefined ? { except } : {})}
      disabled={disabled}
      swell={false}
      pull={false}
      optics={mergedOptics}
    />
  )

  if (asChild) {
    const child = Children.only(children) as ReactElement<{
      className?: string
      style?: CSSProperties
      children?: ReactNode
    }>
    return cloneElement(
      child,
      {
        ...rest,
        'data-glass-host': '',
        className: `${FALLBACK_CLASS} ${child.props.className ?? ''} ${className}`.trim(),
        style: { ...vars, ...child.props.style, ...style },
      } as Record<string, unknown>,
      <>
        {layer}
        {child.props.children}
      </>,
    )
  }

  return (
    <div
      data-glass-host=""
      className={`${FALLBACK_CLASS} ${className}`.trim()}
      style={{ ...vars, ...style }}
      {...rest}
    >
      {layer}
      {children}
    </div>
  )
}

export default Glass
