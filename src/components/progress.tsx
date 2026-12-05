'use client'

import {
  Progress as SdkProgress,
  ProgressIndicator as SdkProgressIndicator,
  ProgressLabel as SdkProgressLabel,
  ProgressTrack as SdkProgressTrack,
  ProgressValue as SdkProgressValue,
} from '@ui-sdk/react/progress'
import { useId, useLayoutEffect, useRef, useState, type ComponentProps, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { DewLayers, type DewTone } from '../lib/dew'
import { getThresholdMap, usePrefersReducedMotion } from '../lib/dither'

export type ProgressTone = 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
export type ProgressSize = 'xs' | 'sm' | 'md'

const TRACK_SIZE: Record<ProgressSize, string> = { xs: 'h-1.5', sm: 'h-2', md: 'h-2.5' }
const DEW_TONE: Partial<Record<ProgressTone, DewTone>> = { accent: 'accent', success: 'success', warning: 'warning', danger: 'danger', info: 'info' }
const INDICATOR_TONE: Record<ProgressTone, string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  success: 'bg-success-ink',
  warning: 'bg-warning-ink',
  danger: 'bg-danger-solid',
  info: 'bg-info-ink',
}
const RING_STROKE_TONE: Record<ProgressTone, string> = {
  primary: 'stroke-primary',
  accent: 'stroke-accent',
  success: 'stroke-success-ink',
  warning: 'stroke-warning-ink',
  danger: 'stroke-danger-solid',
  info: 'stroke-info-ink',
}

const SURGE_MS = 560
const SURGE_CELL = 2
const BAYER_4 = getThresholdMap('bayer4')

function buildShorelinePath(solidX: number, frontX: number, width: number, height: number, band: number, t: number, rtl: boolean): string {
  const from = Math.max(0, Math.floor(solidX / SURGE_CELL))
  const to = Math.min(Math.ceil(width / SURGE_CELL), Math.ceil(Math.min(width, frontX) / SURGE_CELL))
  if (to <= from) return ''
  const rows = Math.max(1, Math.ceil(height / SURGE_CELL))
  const waveAmp = 0.14 * (1 - t), phase = t * 5.2
  let d = ''
  for (let row = 0; row < rows; row++) {
    const wave = Math.sin((row / rows) * Math.PI + phase) * waveAmp
    const rowMask = (row & 3) * 4, py = row * SURGE_CELL
    for (let col = from; col < to; col++) {
      const tone = 1 - (col * SURGE_CELL + SURGE_CELL * 0.5 - solidX) / band + wave
      if (tone >= (BAYER_4.ranks[rowMask + (col & 3)]! + 0.5) / BAYER_4.steps) {
        d += `M${rtl ? width - (col + 1) * SURGE_CELL : col * SURGE_CELL} ${py}h${SURGE_CELL}v${SURGE_CELL}h-${SURGE_CELL}z`
      }
    }
  }
  return d
}

export interface ProgressProps extends Omit<ComponentProps<typeof SdkProgress>, 'className'> { className?: string | undefined }
export function Progress({ className, ...props }: ProgressProps) {
  return <SdkProgress className={cn('flex w-full flex-col gap-1.5', className)} {...props} />
}

export interface ProgressLabelProps extends Omit<ComponentProps<typeof SdkProgressLabel>, 'className'> { className?: string | undefined }
export function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return <SdkProgressLabel className={cn('text-xs font-medium tracking-[-0.01em] text-ink', className)} {...props} />
}

export interface ProgressValueProps extends Omit<ComponentProps<typeof SdkProgressValue>, 'className'> { className?: string | undefined }
export function ProgressValue({ className, ...props }: ProgressValueProps) {
  return <SdkProgressValue className={cn('poetic-data text-xs text-ink-muted', className)} {...props} />
}

export interface ProgressTrackProps extends Omit<ComponentProps<typeof SdkProgressTrack>, 'className'> {
  size?: ProgressSize | undefined
  className?: string | undefined
}
export function ProgressTrack({ size = 'sm', className, ...props }: ProgressTrackProps) {
  return <SdkProgressTrack className={cn('poetic-dew-well relative w-full overflow-hidden rounded-full', TRACK_SIZE[size], className)} {...props} />
}

export interface ProgressIndicatorProps extends Omit<ComponentProps<typeof SdkProgressIndicator>, 'className'> {
  tone?: ProgressTone | undefined
  className?: string | undefined
}
export function ProgressIndicator({ tone = 'primary', className, ...props }: ProgressIndicatorProps) {
  return (
    <SdkProgressIndicator
      className={cn('relative h-full overflow-hidden rounded-full transition-[width] duration-300 ease-(--poetic-liquid-ease) [&:has([data-surging])]:transition-none motion-reduce:transition-none', className)}
      {...props}
    >
      {({ percent }) => <ProgressFill percent={percent} tone={tone} />}
    </SdkProgressIndicator>
  )
}

function ProgressFill({ percent, tone }: { percent: number | null; tone: ProgressTone }) {
  const reducedMotion = usePrefersReducedMotion()
  const maskId = `poetic-prog-${useId().replaceAll(':', '')}`
  const [surging, setSurging] = useState(false)
  const fillRef = useRef<HTMLSpanElement>(null)
  const maskRef = useRef<SVGMaskElement>(null)
  const solidRef = useRef<SVGRectElement>(null)
  const pixelsRef = useRef<SVGPathElement>(null)
  const lastPctRef = useRef<number | null>(percent)
  const runRef = useRef<{ fromPct: number; toPct: number; headPct: number; startMs: number } | null>(null)
  const rafRef = useRef(0)

  useLayoutEffect(() => {
    cancelAnimationFrame(rafRef.current)
    const prev = lastPctRef.current
    lastPctRef.current = percent
    if (reducedMotion || percent == null || prev == null || percent <= prev || percent <= 0) {
      runRef.current = null; setSurging(false); return
    }
    const fromPct = runRef.current ? Math.min(runRef.current.headPct, prev) : prev
    const run = { fromPct, toPct: percent, headPct: fromPct, startMs: performance.now() }
    runRef.current = run
    setSurging(true)

    const paint = (now: number) => {
      const fill = fillRef.current, mask = maskRef.current, solid = solidRef.current, pixels = pixelsRef.current
      if (!fill || !mask || !solid || !pixels) return false
      const width = fill.clientWidth, height = fill.clientHeight
      if (width <= 0 || height <= 0) return true
      const t = Math.min(1, (now - run.startMs) / SURGE_MS)
      const eased = 1 - (1 - t) ** 3
      const startX = (run.fromPct / run.toPct) * width
      const span = Math.max(0, width - startX)
      const band = Math.min(Math.max(14, span * 0.65), 28)
      const frontX = startX + eased * (span + band)
      const solidX = Math.max(startX, Math.min(width, frontX - band))
      run.headPct = run.fromPct + eased * (run.toPct - run.fromPct)
      const rtl = getComputedStyle(fill).direction === 'rtl'
      mask.setAttribute('width', String(width))
      mask.setAttribute('height', String(height))
      solid.setAttribute('x', String(rtl ? width - solidX : 0))
      solid.setAttribute('width', String(solidX))
      solid.setAttribute('height', String(height))
      pixels.setAttribute('d', t >= 1 ? '' : buildShorelinePath(solidX, frontX, width, height, band, t, rtl))
      return t < 1
    }

    paint(run.startMs)
    const step = (now: number) => {
      if (paint(now)) rafRef.current = requestAnimationFrame(step)
      else { runRef.current = null; setSurging(false) }
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [percent, reducedMotion])

  const dewTone = DEW_TONE[tone]
  const maskUrl = surging ? `url(#${maskId})` : undefined

  return (
    <>
      <svg aria-hidden="true" width={0} height={0} className="pointer-events-none absolute">
        <defs>
          <mask ref={maskRef} id={maskId} maskUnits="userSpaceOnUse" x={0} y={0} width={0} height={0}>
            <rect ref={solidRef} x={0} y={0} width={0} height={0} fill="white" />
            <path ref={pixelsRef} fill="white" shapeRendering="crispEdges" />
          </mask>
        </defs>
      </svg>
      <span
        ref={fillRef}
        data-surging={surging ? '' : undefined}
        data-dew-tone={dewTone}
        data-flush={dewTone ? '' : undefined}
        className={cn('absolute inset-0 rounded-full', dewTone ? 'poetic-dew' : INDICATOR_TONE[tone])}
        style={maskUrl ? { mask: maskUrl, WebkitMask: maskUrl } : undefined}
      >
        {dewTone && <DewLayers />}
      </span>
    </>
  )
}

export interface ProgressBarProps extends Omit<ProgressProps, 'children'> {
  label?: ReactNode | undefined
  showValue?: boolean | undefined
  size?: ProgressSize | undefined
  tone?: ProgressTone | undefined
}
export function ProgressBar({ label, showValue = false, size = 'sm', tone = 'primary', ...props }: ProgressBarProps) {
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
export function StackedProgressBar({ segments, total, size = 'sm', className, ...props }: StackedProgressBarProps) {
  const sum = total ?? segments.reduce((acc, s) => acc + Math.max(0, s.value), 0)
  const denom = sum > 0 ? sum : 1
  return (
    <div role="img" className={cn('poetic-dew-well flex w-full gap-0.5 overflow-hidden rounded-full', TRACK_SIZE[size], className)} {...props}>
      {segments.map((seg, i) => {
        const pct = Math.max(0, Math.min(100, (Math.max(0, seg.value) / denom) * 100))
        if (pct <= 0) return null
        return (
          <span
            key={seg.label ?? i}
            title={seg.label ? `${seg.label}: ${seg.value}` : undefined}
            className={cn('h-full transition-[width] duration-300 ease-(--poetic-ease) motion-reduce:transition-none', !seg.color && INDICATOR_TONE[seg.tone ?? 'primary'])}
            style={{ width: `${pct}%`, backgroundColor: seg.color }}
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
export function ProgressRing({ value = 0, max = 100, size = 28, strokeWidth = 3, tone = 'primary', color, empty = false, children, className, ...props }: ProgressRingProps) {
  const safeMax = max > 0 ? max : 100
  const clamped = value == null ? 0 : Math.max(0, Math.min(safeMax, value))
  const ratio = clamped / safeMax
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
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
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={strokeWidth} strokeDasharray={empty ? '2.5 2.5' : undefined} className="stroke-well-focus" />
        {!empty && ratio > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - ratio)}
            style={color ? { stroke: color } : undefined}
            className={cn('transition-[stroke-dashoffset] duration-300 ease-(--poetic-ease) motion-reduce:transition-none', !color && RING_STROKE_TONE[tone])}
          />
        )}
      </svg>
      {children && <span className="absolute inset-0 flex items-center justify-center">{children}</span>}
    </div>
  )
}
