'use client'

import { Fragment, useMemo, type ComponentProps, type ReactNode } from 'react'
import { BloomGroup, cssColor, FillPattern, type DitherColor, type DitherMatrix, type FillRamp } from '../lib/dither'
import {
  CartesianChart,
  chartSummary,
  niceScale,
  readValue,
  seriesColor,
  toFormatter,
  type Accessor,
  type ChartContext,
  type ChartSeries,
  type ChartStyleProps,
  type NonEmpty,
  type Scale,
  type ValueFormat,
} from './cartesian-chart'

export type { Accessor, ChartSeries, ValueFormat } from './cartesian-chart'
export type BarLayout = 'grouped' | 'stacked' | 'percent'

export interface BarChartProps<T> extends Omit<ComponentProps<'div'>, 'children'>, ChartStyleProps {
  data: readonly T[]
  x: Accessor<T, string | number>
  series: NonEmpty<ChartSeries<T>>
  layout?: BarLayout | undefined
  highlight?: number | 'last' | 'max' | 'none' | undefined
  guide?: { value: number; label: string } | undefined
  caption?: ReactNode | undefined
  height?: number | undefined
  level?: number | undefined
  matrix?: DitherMatrix | undefined
  cell?: number | undefined
  axes?: boolean | undefined
  tooltip?: boolean | undefined
  legend?: boolean | undefined
  format?: ValueFormat | undefined
}

const MAX_BAR = 36
const GAP = 2
const CAP = 2
const FADE = 0.7
const FLOOR = 0.125
const PERCENT_SCALE: Scale = { max: 100, min: 0, ticks: [0, 25, 50, 75, 100] }
const formatPercent = (v: number) => `${Math.round(v)}%`

interface Bar { key: string; seriesIndex: number; x: number; y: number; width: number; height: number }

const Swatch = ({ color }: { color: DitherColor }) => (
  <svg aria-hidden="true" width={10} height={10} className="shrink-0">
    <rect width={10} height={10} fill={cssColor(color)} opacity={0.4} />
    <rect width={10} height={CAP} fill={cssColor(color)} />
  </svg>
)

const resolveHighlight = (highlight: NonNullable<BarChartProps<unknown>['highlight']>, totals: readonly number[]) => {
  if (!totals.length || highlight === 'none') return null
  if (highlight === 'last') return totals.length - 1
  if (highlight === 'max') return totals.indexOf(Math.max(...totals))
  return highlight >= 0 && highlight < totals.length ? highlight : null
}

export const BarChart = <T,>({
  data,
  x,
  series,
  layout = 'grouped',
  highlight = 'last',
  guide,
  caption,
  height = 240,
  fill = 'gradient',
  bloom = 'off',
  colors,
  level = 0.75,
  matrix = 'bayer4',
  cell,
  axes = true,
  tooltip = true,
  legend,
  interactive = true,
  animate = true,
  format,
  ...props
}: BarChartProps<T>) => {
  const stacked = layout !== 'grouped'
  const formatValue = useMemo(() => toFormatter(format), [format])

  const { values, totals, scale } = useMemo(() => {
    const raw = data.map((d) => series.map((s) => readValue(d, s.value)))
    const sums = raw.map((row) => row.reduce((a, v) => a + Math.max(0, v), 0))
    const shown = layout === 'percent' ? raw.map((row, i) => row.map((v) => (Math.max(0, v) / (sums[i] || 1)) * 100)) : raw
    const ref = guide ? [guide.value] : []
    const range: Scale = layout === 'stacked' ? niceScale([...sums, ...ref]) : layout === 'grouped' ? niceScale([...raw.flat(), ...ref]) : PERCENT_SCALE
    return { scale: range, totals: sums, values: shown }
  }, [data, series, layout, guide?.value])

  const highlighted = resolveHighlight(highlight, totals)
  const summary = chartSummary({ data, kind: stacked ? 'Stacked bar chart' : 'Bar chart', series, x })

  const readout = useMemo(
    () =>
      layout !== 'percent'
        ? undefined
        : (datum: T) => {
            const idx = data.indexOf(datum)
            return series.map((s, si) => ({
              color: seriesColor(s.color, si, colors),
              label: s.label,
              value: `${formatValue(readValue(datum, s.value))} · ${formatPercent(values[idx]?.[si] ?? 0)}`,
            }))
          },
    [layout, data, series, colors, formatValue, values],
  )

  const barsAt = (index: number, { band, xAt, yAt }: Pick<ChartContext, 'band' | 'xAt' | 'yAt'>): Bar[] => {
    const row = values[index] ?? []
    const zero = yAt(0)
    if (stacked) {
      const width = Math.max(2, Math.round(Math.min(MAX_BAR, band * 0.6)))
      const left = Math.round(xAt(index) - width / 2)
      let top = zero, running = 0
      return row.flatMap((v, si) => {
        if (v <= 0) return []
        running += v
        const next = Math.round(yAt(running))
        const bottom = top === zero ? Math.round(zero) : top - GAP
        const h = Math.max(0, bottom - next)
        top = next
        return h > 0 ? [{ height: h, key: `${index}-${si}`, seriesIndex: si, width, x: left, y: next }] : []
      })
    }
    const count = row.length
    const width = Math.max(2, Math.floor(Math.min(MAX_BAR, (band * 0.7 - GAP * (count - 1)) / count)))
    const left = Math.round(xAt(index) - (width * count + GAP * (count - 1)) / 2)
    const base = Math.round(zero)
    return row.map((v, si) => {
      const end = Math.round(yAt(v))
      return { height: Math.abs(base - end), key: `${index}-${si}`, seriesIndex: si, width, x: left + si * (width + GAP), y: Math.min(base, end) }
    })
  }

  const denseFill = (uid: string, bar: Bar, i: number) => `url(#${uid}-d${i}-${bar.seriesIndex})`
  const barFill = (uid: string, bar: Bar, i: number) => (fill === 'gradient' ? `url(#${uid}-b${i}-${bar.seriesIndex})` : `url(#${uid}-bar-${bar.seriesIndex})`)

  return (
    <CartesianChart
      {...props}
      data={data}
      x={x}
      series={series}
      colors={colors}
      scale={scale}
      height={height}
      axes={axes}
      tooltip={tooltip}
      legend={legend ?? series.length > 1}
      interactive={interactive}
      animate={animate}
      cell={cell}
      formatValue={formatValue}
      formatTick={layout === 'percent' ? formatPercent : formatValue}
      readout={readout}
      swatch={(_, c) => <Swatch color={c} />}
      pointsAt={(i, ctx) => barsAt(i, ctx).map((b) => ({ seriesIndex: b.seriesIndex, y: b.y }))}
      activeMarks={(i, ctx) =>
        fill === 'solid' ? null : (
          <g key={i} clipPath={`url(#${ctx.uid}-bar-clip)`} className="opacity-100 transition-opacity duration-150 ease-out motion-reduce:transition-none starting:opacity-0">
            {barsAt(i, ctx).map((bar) => (
              <g key={bar.key} opacity={ctx.opacityOf(bar.seriesIndex)}>
                {fill !== 'gradient' && <rect x={bar.x} y={bar.y} width={bar.width} height={bar.height} fill={cssColor('--dither-paper')} shapeRendering="crispEdges" />}
                <rect x={bar.x} y={bar.y} width={bar.width} height={bar.height} fill={denseFill(ctx.uid, bar, i)} shapeRendering="crispEdges" />
              </g>
            ))}
          </g>
        )
      }
      summary={summary}
      footer={
        caption === undefined && (!guide || layout === 'percent') ? undefined : (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] leading-snug text-ink-muted">
            {caption !== undefined && <span>{caption}</span>}
            {guide && layout !== 'percent' && (
              <span className="ms-auto flex items-center gap-1.5 whitespace-nowrap font-mono tabular-nums">
                <span aria-hidden="true" className="w-3 border-t border-dashed border-current" />
                {guide.label} {formatValue(guide.value)}
              </span>
            )}
          </div>
        )
      }
    >
      {(ctx) => {
        const { uid, cell: px, plot, xAt, yAt, scrubbing, animate: motion, colorOf, opacityOf } = ctx
        const plotHeight = plot.bottom - plot.top
        const ramp: FillRamp = { at: 0, edge: 'top', extent: plotHeight + px * 8, length: plotHeight * FADE }
        const columns = data.map((_, i) => barsAt(i, ctx))
        const denseIdx = scrubbing || fill === 'solid' ? null : highlighted
        const labelBar = scrubbing || highlighted === null ? undefined : columns[highlighted]?.at(-1)
        const labelVal = highlighted === null ? 0 : layout === 'grouped' ? Math.max(...(values[highlighted] ?? [0])) : (totals[highlighted] ?? 0)
        return (
          <>
            <defs>
              {series.map((s, si) => (
                <Fragment key={s.label}>
                  <FillPattern id={`${uid}-bar-${si}`} fill={fill} color={colorOf(si)} cell={px} level={level} floor={FLOOR} matrix={matrix} ramp={ramp} />
                  <FillPattern id={`${uid}-dense-${si}`} fill="gradient" color={colorOf(si)} cell={px} level={1} floor={Math.max(level, FLOOR)} matrix={matrix} ramp={ramp} />
                </Fragment>
              ))}
              {columns.flatMap((bars, i) =>
                bars.map((bar) => (
                  <Fragment key={bar.key}>
                    {fill === 'gradient' && <pattern id={`${uid}-b${i}-${bar.seriesIndex}`} href={`#${uid}-bar-${bar.seriesIndex}`} y={bar.y} />}
                    <pattern id={`${uid}-d${i}-${bar.seriesIndex}`} href={`#${uid}-dense-${bar.seriesIndex}`} y={bar.y} />
                  </Fragment>
                )),
              )}
              <clipPath id={`${uid}-bar-clip`}>
                <rect x={plot.left} y={plot.top} width={plot.right - plot.left} height={plotHeight + 1} />
              </clipPath>
            </defs>
            <BloomGroup bloom={bloom} clipPath={`url(#${uid}-bar-clip)`}>
              {columns.flatMap((bars) =>
                bars.map((bar) => (
                  <rect key={bar.key} x={bar.x} y={bar.y} width={bar.width} height={bar.height} fill={cssColor(colorOf(bar.seriesIndex))} opacity={opacityOf(bar.seriesIndex)} />
                )),
              )}
            </BloomGroup>
            <g clipPath={`url(#${uid}-bar-clip)`}>
              {columns.map((bars, i) => (
                <g
                  key={i}
                  className={motion ? 'ease-(--poetic-ease) translate-y-0 transition-[translate] duration-700 [transform-box:fill-box] motion-reduce:transition-none starting:translate-y-full' : undefined}
                  style={motion ? { transitionDelay: `${Math.min(i * 30, 360)}ms` } : undefined}
                >
                  {bars.map((bar) => (
                    <g key={bar.key} opacity={opacityOf(bar.seriesIndex)} className="transition-opacity duration-200 ease-out motion-reduce:transition-none">
                      <rect x={bar.x} y={bar.y} width={bar.width} height={bar.height} fill={i === denseIdx ? denseFill(uid, bar, i) : barFill(uid, bar, i)} shapeRendering="crispEdges" />
                      <rect x={bar.x} y={bar.y} width={bar.width} height={Math.min(CAP, bar.height)} fill={cssColor(colorOf(bar.seriesIndex))} shapeRendering="crispEdges" />
                    </g>
                  ))}
                </g>
              ))}
            </g>
            {guide && layout !== 'percent' && (
              <line x1={plot.left} x2={plot.right} y1={Math.round(yAt(guide.value)) + 0.5} y2={Math.round(yAt(guide.value)) + 0.5} strokeDasharray="3 3" className="pointer-events-none stroke-ink-muted" />
            )}
            {labelBar && highlighted !== null && (
              <text
                x={xAt(highlighted)}
                y={(layout === 'grouped' ? Math.min(labelBar.y, yAt(labelVal)) : labelBar.y) - 6}
                textAnchor="middle"
                className="fill-ink ease-(--poetic-ease) font-mono text-[10px] font-medium tabular-nums transition-opacity delay-700 duration-300 motion-reduce:transition-none starting:opacity-0"
              >
                {formatValue(labelVal)}
              </text>
            )}
          </>
        )
      }}
    </CartesianChart>
  )
}
