'use client'

import {
  Progress as SdkProgress,
  ProgressIndicator as SdkProgressIndicator,
  ProgressLabel as SdkProgressLabel,
  ProgressTrack as SdkProgressTrack,
  ProgressValue as SdkProgressValue,
} from '@ui-sdk/react/progress'
import { useEffect, useRef, useState } from 'react'
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { DitherShader, usePrefersReducedMotion } from '../lib/dither'

export type ProgressTone = 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
export type ProgressSize = 'xs' | 'sm' | 'md'

const TRACK_SIZE: Record<ProgressSize, string> = {
  xs: 'h-1',
  sm: 'h-1.5',
  md: 'h-2.5',
}

const INDICATOR_TONE: Record<ProgressTone, string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  success: 'bg-success-ink',
  warning: 'bg-warning-ink',
  danger: 'bg-danger-solid',
  info: 'bg-info-ink',
}

// Same colours as INDICATOR_TONE, as variables the dither engine can resolve.
const DITHER_TONE: Record<ProgressTone, string> = {
  primary: '--color-primary',
  accent: '--color-accent',
  success: '--color-success-ink',
  warning: '--color-warning-ink',
  danger: '--color-danger-solid',
  info: '--color-info-ink',
}

// Seconds the arriving stretch takes to crash in and settle; the swap waits ~400ms more because
// a fresh WebGL context takes a few hundred ms to draw its first frame.
const SURGE_SECONDS = 0.8

// One-shot, over only the stretch that just arrived: a curl crashes from the old edge to the new
// one, foam at its lip, water settling to solid behind it. Ends fully solid so the swap is seamless.
const SURGE_FIELD = `
float field(vec2 uv, vec2 res, float t) {
  float p = clamp(t / surgeDuration, 0.0, 1.0);
  float run = 1.0 - pow(1.0 - p, 3.0);
  float lean = res.y * 1.2;
  float x = uv.x * res.x - uv.y * lean;
  float behind = run * (res.x + lean + 12.0) - x;
  float lip = exp(-behind * behind / 6.0) * mix(0.55, 1.0, fbm(vec2(x * 0.4, uv.y * 2.0 - t * 3.0)));
  float wash = behind < 0.0 ? 0.3 * exp(behind / 2.0) : mix(0.35, 1.0, smoothstep(0.0, 12.0, behind));
  return max(max(wash, lip * 0.9), smoothstep(0.8, 1.0, p));
}
`

const RING_STROKE_TONE: Record<ProgressTone, string> = {
  primary: 'stroke-primary',
  accent: 'stroke-accent',
  success: 'stroke-success-ink',
  warning: 'stroke-warning-ink',
  danger: 'stroke-danger-solid',
  info: 'stroke-info-ink',
}

export interface ProgressProps extends Omit<ComponentProps<typeof SdkProgress>, 'className'> {
  className?: string | undefined
}

export function Progress({ className, ...props }: ProgressProps) {
  return <SdkProgress className={cn('flex w-full flex-col gap-1.5', className)} {...props} />
}

export interface ProgressLabelProps
  extends Omit<ComponentProps<typeof SdkProgressLabel>, 'className'> {
  className?: string | undefined
}

export function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <SdkProgressLabel
      className={cn('text-xs font-medium tracking-[-0.01em] text-ink', className)}
      {...props}
    />
  )
}

export interface ProgressValueProps
  extends Omit<ComponentProps<typeof SdkProgressValue>, 'className'> {
  className?: string | undefined
}

export function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <SdkProgressValue
      className={cn('poetic-data text-xs text-ink-muted', className)}
      {...props}
    />
  )
}

export interface ProgressTrackProps
  extends Omit<ComponentProps<typeof SdkProgressTrack>, 'className'> {
  size?: ProgressSize | undefined
  className?: string | undefined
}

export function ProgressTrack({ size = 'sm', className, ...props }: ProgressTrackProps) {
  return (
    <SdkProgressTrack
      className={cn(
        'relative w-full overflow-hidden rounded-xs bg-well',
        TRACK_SIZE[size],
        className,
      )}
      {...props}
    />
  )
}

export interface ProgressIndicatorProps
  extends Omit<ComponentProps<typeof SdkProgressIndicator>, 'className'> {
  tone?: ProgressTone | undefined
  className?: string | undefined
}

export function ProgressIndicator({
  tone = 'primary',
  className,
  ...props
}: ProgressIndicatorProps) {
  return (
    <SdkProgressIndicator
      className={cn('relative h-full overflow-hidden', className)}
      {...props}
    >
      {({ percent }) => <ProgressFill percent={percent} tone={tone} />}
    </SdkProgressIndicator>
  )
}

/**
 * Solid ink at rest. When the value rises, only the new stretch arrives as pixels and settles to
 * solid; falls, the first render and reduced motion just snap.
 */
function ProgressFill({ percent, tone }: { percent: number | null; tone: ProgressTone }) {
  const reducedMotion = usePrefersReducedMotion()
  const [surge, setSurge] = useState<{ from: number; id: number } | null>(null)
  const last = useRef(percent)

  useEffect(() => {
    const from = last.current
    last.current = percent
    if (reducedMotion || percent == null || from == null || percent <= from) {
      setSurge(null)
      return
    }
    setSurge((s) => ({ from, id: (s?.id ?? 0) + 1 }))
    const timer = setTimeout(() => setSurge(null), SURGE_SECONDS * 1000 + 400)
    return () => clearTimeout(timer)
  }, [percent, reducedMotion])

  // Share of the indicator (which already spans the new value) that is settled ink.
  const settled = surge && percent ? `${(surge.from / percent) * 100}%` : '100%'
  return (
    <>
      <span
        className={cn('absolute inset-y-0 start-0', INDICATOR_TONE[tone])}
        // 1px under the dither so the two antialiased edges never leave a hairline between them.
        style={{ width: surge ? `calc(${settled} + 1px)` : settled }}
      />
      {surge && (
        <DitherShader
          key={surge.id}
          className="absolute inset-y-0 end-0 rtl:-scale-x-100 [&_canvas]:transition-none"
          style={{ insetInlineStart: settled }}
          field={SURGE_FIELD}
          palette={['transparent', DITHER_TONE[tone]]}
          uniforms={{ surgeDuration: SURGE_SECONDS }}
          cell={2}
        />
      )}
    </>
  )
}

export interface ProgressBarProps extends Omit<ProgressProps, 'children'> {
  label?: ReactNode | undefined
  showValue?: boolean | undefined
  size?: ProgressSize | undefined
  tone?: ProgressTone | undefined
}

export function ProgressBar({
  label,
  showValue = false,
  size = 'sm',
  tone = 'primary',
  ...props
}: ProgressBarProps) {
  return (
    <Progress {...props}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2">
          {label ? <ProgressLabel>{label}</ProgressLabel> : <span />}
          {showValue && <ProgressValue />}
        </div>
      )}
      <ProgressTrack size={size}>
        <ProgressIndicator tone={tone} />
      </ProgressTrack>
    </Progress>
  )
}

export interface ProgressSegment {
  value: number
  tone?: ProgressTone | undefined
  color?: string | undefined
  label?: string | undefined
}

export interface StackedProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  segments: ProgressSegment[]
  total?: number | undefined
  size?: ProgressSize | undefined
}

export function StackedProgressBar({
  segments,
  total,
  size = 'sm',
  className,
  ...props
}: StackedProgressBarProps) {
  const sum = total ?? segments.reduce((acc, s) => acc + Math.max(0, s.value), 0)
  const denom = sum > 0 ? sum : 1

  return (
    <div
      role="img"
      className={cn(
        'flex w-full gap-0.5 overflow-hidden rounded-xs bg-well',
        TRACK_SIZE[size],
        className,
      )}
      {...props}
    >
      {segments.map((seg, i) => {
        const pct = Math.max(0, Math.min(100, (Math.max(0, seg.value) / denom) * 100))
        if (pct <= 0) return null
        return (
          <span
            key={seg.label ?? i}
            title={seg.label ? `${seg.label}: ${seg.value}` : undefined}
            className={cn(
              'h-full transition-[width] duration-300 ease-(--poetic-ease) motion-reduce:transition-none',
              !seg.color && INDICATOR_TONE[seg.tone ?? 'primary'],
            )}
            style={{
              width: `${pct}%`,
              backgroundColor: seg.color,
            }}
          />
        )
      })}
    </div>
  )
}

export interface ProgressRingProps extends HTMLAttributes<HTMLDivElement> {
  value?: number | null | undefined
  max?: number | undefined
  size?: number | undefined
  strokeWidth?: number | undefined
  tone?: ProgressTone | undefined
  color?: string | undefined
  empty?: boolean | undefined
  children?: ReactNode | undefined
}

export function ProgressRing({
  value = 0,
  max = 100,
  size = 28,
  strokeWidth = 3,
  tone = 'primary',
  color,
  empty = false,
  children,
  className,
  ...props
}: ProgressRingProps) {
  const safeMax = max > 0 ? max : 100
  const clamped = value == null ? 0 : Math.max(0, Math.min(safeMax, value))
  const ratio = clamped / safeMax
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - ratio)

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={value == null ? undefined : clamped}
      className={cn('relative inline-flex shrink-0 items-center justify-center', className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={empty ? '2.5 2.5' : undefined}
          className="stroke-well-focus"
        />
        {!empty && ratio > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={color ? { stroke: color } : undefined}
            className={cn(
              'transition-[stroke-dashoffset] duration-300 ease-(--poetic-ease) motion-reduce:transition-none',
              !color && RING_STROKE_TONE[tone],
            )}
          />
        )}
      </svg>
      {children && (
        <span className="absolute inset-0 flex items-center justify-center">{children}</span>
      )}
    </div>
  )
}
