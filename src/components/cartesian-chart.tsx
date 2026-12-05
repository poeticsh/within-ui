'use client'

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ComponentProps, KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { cssColor, readDitherCell, SERIES_COLORS, type Bloom, type DitherColor, type FillVariant } from '../lib/dither'

export type KeyOfType<T, V> = { [K in keyof T]-?: T[K] extends V ? K : never }[keyof T]
export type Accessor<T, V> = KeyOfType<T, V> | ((datum: T) => V)
export type ValueFormat = Intl.NumberFormatOptions | ((value: number) => string)
export type NonEmpty<T> = readonly [T, ...T[]]

export interface ChartSeries<T> {
  label: string
  value: Accessor<T, number>
  color?: DitherColor | undefined
}

export interface Scale { min: number; max: number; ticks: readonly number[] }
export interface Plot { left: number; right: number; top: number; bottom: number }
export interface ScrubPoint { seriesIndex: number; y: number }
export interface ReadoutRow { label: string; color: DitherColor; value: string }

export interface ChartStyleProps {
  fill?: FillVariant | undefined
  bloom?: Bloom | undefined
  colors?: readonly DitherColor[] | undefined
  interactive?: boolean | undefined
  animate?: boolean | undefined
}

export interface ChartContext {
  uid: string
  width: number
  height: number
  cell: number
  plot: Plot
  xAt: (index: number) => number
  band: number
  yAt: (value: number) => number
  animate: boolean
  focus: number | null
  scrubbing: boolean
  colorOf: (index: number) => DitherColor
  opacityOf: (index: number) => number
}

export interface CartesianChartProps<T> extends Omit<ComponentProps<'div'>, 'children'> {
  data: readonly T[]
  x: Accessor<T, string | number>
  series: NonEmpty<ChartSeries<T>>
  colors: readonly DitherColor[] | undefined
  scale: Scale
  height: number
  axes: boolean
  tooltip: boolean
  legend: boolean
  interactive: boolean
  animate: boolean
  cell?: number | undefined
  formatValue: (value: number) => string
  formatTick?: ((value: number) => string) | undefined
  readout?: ((datum: T) => readonly ReadoutRow[]) | undefined
  swatch: (index: number, color: DitherColor) => ReactNode
  pointsAt: (index: number, context: ChartContext) => readonly ScrubPoint[]
  footer?: ReactNode | undefined
  activeMarks?: ((index: number, context: ChartContext) => ReactNode) | undefined
  summary: string
  children: (context: ChartContext) => ReactNode
}

const COMPACT: Intl.NumberFormatOptions = { maximumFractionDigits: 1, notation: 'compact' }
const NICE_STEPS = [1, 2, 2.5, 5, 10]
const AXIS_FONT_WIDTH = 6.1
const DIMMED = 0.18
const READOUT_GAP = 12
const GLIDE = 'transition-[transform,opacity] duration-200 ease-(--poetic-ease) motion-reduce:transition-none data-[glide=false]:transition-[opacity]'

const readLabel = <T,>(datum: T, accessor: Accessor<T, string | number>) =>
  String(typeof accessor === 'function' ? accessor(datum) : datum[accessor])

export const readValue = <T,>(datum: T, accessor: Accessor<T, number>) => {
  const raw = typeof accessor === 'function' ? accessor(datum) : datum[accessor]
  return typeof raw === 'number' && Number.isFinite(raw) ? raw : 0
}

export const toFormatter = (format: ValueFormat = COMPACT): ((value: number) => string) => {
  if (typeof format === 'function') return format
  const fmt = new Intl.NumberFormat('en', format)
  return (v) => fmt.format(v)
}

export const seriesColor = (color: DitherColor | undefined, index: number, colors: readonly DitherColor[] = []): DitherColor =>
  color ?? colors[index] ?? SERIES_COLORS[index % SERIES_COLORS.length] ?? 'ink'

export const niceScale = (values: readonly number[], { zero = true, count = 4 }: { zero?: boolean; count?: number } = {}): Scale => {
  const finite = values.filter(Number.isFinite)
  const floor = zero ? [0] : []
  const low = finite.length > 0 ? Math.min(...floor, ...finite) : 0
  const high = finite.length > 0 ? Math.max(...floor, ...finite) : 1
  const span = high - low || Math.abs(high) || 1
  const raw = span / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const whole = finite.every(Number.isInteger)
  const candidates = NICE_STEPS.filter((c) => !whole || Number.isInteger(c * mag))
  const step = (candidates.find((c) => c * mag >= raw) ?? 10) * mag
  const min = Math.floor(low / step) * step
  const max = Math.max(min + step, Math.ceil(high / step) * step)
  const ticks: number[] = []
  for (let t = min; t <= max + step / 2; t += step) ticks.push(Number(t.toPrecision(12)))
  return { max, min, ticks }
}

export const chartSummary = <T,>({ kind, series, data, x }: { kind: string; series: readonly { label: string }[]; data: readonly T[]; x: Accessor<T, string | number> }) => {
  const names = series.map((e) => e.label)
  const list = names.length < 2 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} and ${names.at(-1) ?? ''}`
  const first = data[0], last = data.at(-1)
  const range = first === undefined || last === undefined ? '' : `, ${readLabel(first, x)} to ${readLabel(last, x)}`
  return `${kind} of ${list}${range}.`
}

const useChartSize = (ref: { current: HTMLElement | null }, cell?: number) => {
  const [m, setM] = useState<{ width: number; baseCell: number; dpr: number } | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new ResizeObserver(([e]) => {
      if (!e) return
      setM({ baseCell: readDitherCell(el), dpr: window.devicePixelRatio || 1, width: Math.floor(e.contentRect.width) })
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref])
  return m ? { cell: Math.max(1, Math.round((cell ?? m.baseCell) * m.dpr)) / m.dpr, width: m.width } : null
}

const xLabelIndices = (count: number, every: number) => {
  const step = Math.max(1, every)
  const shown = new Set<number>()
  for (let i = 0; i < count; i += step) shown.add(i)
  const last = count - 1
  if (last > 0 && !shown.has(last)) {
    const prev = last - (last % step)
    if (prev > 0 && last - prev < step * 0.7) shown.delete(prev)
    shown.add(last)
  }
  return shown
}

interface Scrub { index: number; glide: boolean; visible: boolean }
const hide = (c: Scrub | null): Scrub | null => (c ? { ...c, glide: false, visible: false } : null)

const useScrub = (count: number, indexAt: (px: number) => number, onEscape: () => void) => {
  const [scrub, setScrub] = useState<Scrub | null>(null)
  const pxRef = useRef<number | null>(null)
  const rafRef = useRef(0)
  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!count) return
    pxRef.current = e.clientX - e.currentTarget.getBoundingClientRect().left
    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0
      if (pxRef.current === null) return
      const index = indexAt(pxRef.current)
      setScrub((c) => (c?.index === index && c.visible ? c : { glide: c?.visible === true, index, visible: true }))
    })
  }

  const onPointerLeave = () => {
    pxRef.current = null
    cancelAnimationFrame(rafRef.current)
    rafRef.current = 0
    setScrub(hide)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') { setScrub(hide); onEscape(); return }
    if (!count) return
    const cur = scrub?.index ?? count - 1
    const page = Math.max(1, Math.round(count / 10))
    const map: Record<string, number> = { ArrowLeft: cur - 1, ArrowRight: cur + 1, End: count - 1, Home: 0, PageDown: cur + page, PageUp: cur - page }
    const target = map[e.key]
    if (target === undefined) return
    e.preventDefault()
    e.stopPropagation()
    setScrub({ glide: false, index: Math.min(count - 1, Math.max(0, target)), visible: true })
  }

  const onFocus = () => setScrub((c) => (c?.visible ? c : { glide: false, index: c?.index ?? count - 1, visible: true }))
  return { scrub, handlers: { onBlur: () => setScrub(hide), onFocus, onKeyDown, onPointerLeave, onPointerMove } }
}

export const CartesianChart = <T,>({
  data,
  x,
  series,
  colors,
  scale,
  height,
  axes,
  tooltip,
  legend,
  interactive,
  animate,
  cell,
  formatValue,
  formatTick = formatValue,
  readout,
  swatch,
  pointsAt,
  activeMarks,
  footer,
  summary,
  children,
  className,
  'aria-label': ariaLabel,
  ...props
}: CartesianChartProps<T>) => {
  const uid = useId().replaceAll(':', '')
  const ref = useRef<HTMLDivElement>(null)
  const readoutRef = useRef<HTMLDivElement>(null)
  const size = useChartSize(ref, cell)
  const [hovered, setHovered] = useState<number | null>(null)
  const [locked, setLocked] = useState<number | null>(null)

  const count = data.length
  const width = size?.width ?? 0
  const { plot, plotWidth, band, xAt, yAt, tickLabels } = useMemo(() => {
    const labels = scale.ticks.map(formatTick)
    const longest = Math.max(1, ...labels.map((l) => l.length))
    const p: Plot = { bottom: height - (axes ? 22 : 1), left: axes ? Math.ceil(longest * AXIS_FONT_WIDTH) + 10 : 0, right: width, top: axes ? 8 : 4 }
    const pw = Math.max(1, p.right - p.left)
    const b = pw / Math.max(1, count)
    const span = scale.max - scale.min || 1
    return {
      band: b,
      plot: p,
      plotWidth: pw,
      tickLabels: labels,
      xAt: (i: number) => p.left + b * (i + 0.5),
      yAt: (v: number) => p.bottom - ((v - scale.min) / span) * (p.bottom - p.top),
    }
  }, [axes, count, formatTick, height, scale, width])

  const { scrub, handlers } = useScrub(
    count,
    (px) => Math.min(count - 1, Math.max(0, Math.floor((px - plot.left) / band))),
    () => setLocked(null),
  )

  const focus = interactive ? (hovered ?? locked) : null
  const scrubbing = scrub?.visible === true
  const colorOf = useCallback((i: number) => seriesColor(series[i]?.color, i, colors), [series, colors])

  const context = useMemo<ChartContext | null>(
    () => (size ? { animate, band, cell: size.cell, colorOf, focus, height, opacityOf: (i) => (focus === null || focus === i ? 1 : DIMMED), plot, scrubbing, uid, width, xAt, yAt } : null),
    [animate, band, size, colorOf, focus, height, plot, scrubbing, uid, width, xAt, yAt],
  )
  const marks = useMemo(() => (context ? children(context) : null), [children, context])

  const tableRows = useMemo(
    () =>
      data.map((datum) => ({
        label: readLabel(datum, x),
        values: readout?.(datum) ?? series.map((e, i) => ({ color: colorOf(i), label: e.label, value: formatValue(readValue(datum, e.value)) })),
      })),
    [data, x, readout, series, colorOf, formatValue],
  )

  const glide = String(scrub?.glide ?? false)
  const points = scrub && context ? pointsAt(scrub.index, context) : []
  const activeRow = scrub ? tableRows[scrub.index] : undefined
  const activeX = scrub ? xAt(scrub.index) : 0
  const anchorY = Math.min(plot.bottom, ...points.map((p) => p.y))
  const showReadout = interactive && tooltip && scrubbing

  useLayoutEffect(() => {
    const el = readoutRef.current
    if (!el || !showReadout) return
    const { offsetWidth: w, offsetHeight: h } = el
    const above = anchorY - h - READOUT_GAP
    let left = Math.min(Math.max(0, activeX - w / 2), Math.max(0, width - w))
    let top = above
    if (above < 0) {
      const right = activeX + READOUT_GAP
      left = right + w <= width ? right : activeX - READOUT_GAP - w
      top = plot.top
    }
    el.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`
  })

  const widest = Math.max(1, ...data.map((d) => readLabel(d, x).length))
  const shownX = xLabelIndices(count, Math.ceil(count / Math.max(1, Math.floor(plotWidth / (widest * AXIS_FONT_WIDTH + 6)))))

  return (
    <div {...props} className={cn('relative w-full', className)}>
      <div
        ref={ref}
        {...(interactive
          ? { ...handlers, 'aria-describedby': `${uid}-keys`, 'aria-label': ariaLabel ?? summary, 'aria-roledescription': 'chart', role: 'group', tabIndex: count > 0 ? 0 : -1 }
          : { 'aria-label': ariaLabel ?? summary, role: 'img' })}
        className="relative w-full touch-pan-y rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        style={{ height }}
      >
        {context && (
          <svg aria-hidden="true" width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block overflow-visible select-none">
            {axes && (
              <g>
                {scale.ticks.map((tick, i) => (
                  <g key={tick}>
                    <line x1={plot.left} x2={plot.right} y1={Math.round(yAt(tick)) + 0.5} y2={Math.round(yAt(tick)) + 0.5} className="stroke-border" strokeWidth={1} shapeRendering="crispEdges" />
                    <text x={plot.left - 10} y={yAt(tick)} dy="0.32em" textAnchor="end" className="fill-ink-muted font-mono text-[10px] tabular-nums">{tickLabels[i]}</text>
                  </g>
                ))}
                {data.map((d, i) =>
                  shownX.has(i) ? (
                    <text key={i} x={xAt(i)} y={height - 6} textAnchor="middle" className="fill-ink-muted font-mono text-[10px]">{readLabel(d, x)}</text>
                  ) : null,
                )}
              </g>
            )}
            {interactive && (
              <rect
                data-glide={glide}
                x={-band / 2}
                y={plot.top}
                width={band}
                height={plot.bottom - plot.top}
                className={cn('fill-ink/[0.06]', GLIDE)}
                style={{ opacity: scrubbing ? 1 : 0, transform: `translateX(${activeX}px)` }}
              />
            )}
            {marks}
            {scrub && scrubbing ? activeMarks?.(scrub.index, context) : null}
          </svg>
        )}
        {interactive && tooltip && (
          <div
            ref={readoutRef}
            aria-hidden="true"
            data-glide={glide}
            className={cn('bg-primary text-primary-fg pointer-events-none absolute top-0 left-0 z-10 min-w-32 rounded-lg px-2.5 py-1.5 [filter:var(--poetic-bubble-shadow-tooltip)]', GLIDE)}
            style={{ opacity: showReadout ? 1 : 0 }}
          >
            {activeRow && (
              <>
                <div className="text-primary-fg/65 mb-1.5 font-mono text-[10px] tracking-wide uppercase">{activeRow.label}</div>
                <div className="flex flex-col gap-1">
                  {activeRow.values.map((v, i) => (
                    <div key={v.label} className={cn('flex items-center gap-2 text-xs transition-opacity duration-150', focus !== null && focus !== i && 'opacity-40')}>
                      <span className="size-2 shrink-0 rounded-[2px]" style={{ background: cssColor(v.color) }} />
                      <span className="text-primary-fg/65 pr-3">{v.label}</span>
                      <span className="ml-auto font-mono font-medium tabular-nums">{v.value}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
      {legend && (
        <div className="mt-3 flex flex-wrap gap-1" {...(interactive ? { 'aria-label': 'Series', role: 'group' } : { 'aria-hidden': true })}>
          {series.map((entry, i) => {
            const cls = cn('text-ink-muted inline-flex h-7 items-center gap-1.5 rounded-md px-2 font-mono text-[11px] transition-[color,opacity,background-color] duration-150 ease-out', focus !== null && focus !== i && 'opacity-45')
            return interactive ? (
              <button
                key={entry.label}
                type="button"
                aria-pressed={locked === i}
                aria-label={`Spotlight ${entry.label}`}
                onPointerEnter={() => setHovered(i)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                onClick={() => setLocked(locked === i ? null : i)}
                onKeyDown={(e) => { if (e.key === 'Escape') setLocked(null) }}
                className={cn(cls, 'hover:text-ink aria-pressed:bg-well aria-pressed:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus')}
              >
                {swatch(i, colorOf(i))}
                {entry.label}
              </button>
            ) : (
              <span key={entry.label} className={cls}>{swatch(i, colorOf(i))}{entry.label}</span>
            )
          })}
        </div>
      )}
      {footer}
      {interactive && (
        <>
          <p id={`${uid}-keys`} className="sr-only">Use the arrow keys to move through the data, Home and End to jump to the ends, Escape to clear.</p>
          <div aria-live="polite" aria-atomic="true" className="sr-only">
            {scrubbing && activeRow ? `${activeRow.label}: ${activeRow.values.map((v) => `${v.label} ${v.value}`).join(', ')}` : ''}
          </div>
        </>
      )}
      <div className="sr-only">
        <table>
          <caption>{summary}</caption>
          <thead>
            <tr>
              <th scope="col">Category</th>
              {series.map((e) => <th key={e.label} scope="col">{e.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {tableRows.map((row, i) => (
              <tr key={i}>
                <th scope="row">{row.label}</th>
                {row.values.map((v) => <td key={v.label}>{v.value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
