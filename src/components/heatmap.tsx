'use client'

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ComponentProps, KeyboardEvent, PointerEvent } from 'react'
import { cn } from '../lib/cn'
import { BloomGroup, cssColor, MOTION, readDitherCell, useFrameLoop, type Bloom, type DitherColor } from '../lib/dither'

export interface HeatmapDatum { date: string | Date; value: number }

interface HeatmapShared {
  steps?: number | undefined
  max?: number | undefined
  unit?: string | { one: string; other: string } | undefined
  color?: DitherColor | undefined
  bloom?: Bloom | undefined
  cell?: number | undefined
  legend?: boolean | undefined
  interactive?: boolean | undefined
  animate?: boolean | undefined
}

export interface CalendarHeatmapProps extends HeatmapShared {
  mode?: 'calendar' | undefined
  data: readonly HeatmapDatum[]
  weeks?: number | undefined
  weekStart?: 0 | 1 | undefined
  rows?: never
  columns?: never
}

export interface MatrixHeatmapProps extends HeatmapShared {
  mode: 'matrix'
  data: readonly (readonly number[])[]
  rows: readonly string[]
  columns: readonly string[]
  weeks?: never
  weekStart?: never
}

export type HeatmapProps = Omit<ComponentProps<'div'>, 'children'> & (CalendarHeatmapProps | MatrixHeatmapProps)

const DAY_MS = 86_400_000
const SQUARE = 4
const PITCH = 5
const TOP = 20
const DIMMED = 0.18
const REVEAL_SECONDS = (MOTION.slow + MOTION.base * 2) / 1000
const GLIDE = 'transition-[transform,opacity] duration-200 ease-(--poetic-ease) motion-reduce:transition-none data-[glide=false]:transition-[opacity]'

const countFmt = new Intl.NumberFormat('en', { maximumFractionDigits: 1 })
const longDate = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC', weekday: 'short', year: 'numeric' })
const shortDate = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC', year: 'numeric' })
const monthFmt = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
const weekdayFmt = new Intl.DateTimeFormat('en', { timeZone: 'UTC', weekday: 'short' })

const withUnit = (v: number, unit: HeatmapShared['unit']) => {
  const t = countFmt.format(v)
  return unit === undefined ? t : typeof unit === 'string' ? `${t} ${unit}` : `${t} ${v === 1 ? unit.one : unit.other}`
}

const dayNumber = (d: string | Date) => {
  if (typeof d !== 'string') return Math.floor(d.getTime() / DAY_MS)
  const [y, m, day] = d.slice(0, 10).split('-').map(Number)
  return Math.floor(Date.UTC(y ?? 1970, (m ?? 1) - 1, day ?? 1) / DAY_MS)
}
const dateOf = (day: number) => new Date(day * DAY_MS)

interface Square { column: number; row: number; value: number; bucket: number; label: string }
interface GridModel {
  columns: number
  rows: number
  squares: readonly Square[]
  at: (col: number, row: number) => Square | undefined
  columnLabels: readonly { column: number; text: string }[]
  rowLabels: readonly { row: number; text: string }[]
  summary: string
}

const bucketOf = (v: number, max: number, steps: number) => (v <= 0 ? 0 : Math.min(steps, Math.max(1, Math.ceil((v / max) * steps))))

const indexSquares = (squares: readonly Square[], rows: number) => {
  const map = new Map<number, Square>()
  for (const s of squares) map.set(s.column * rows + s.row, s)
  return (col: number, row: number) => (row < 0 || row >= rows || col < 0 ? undefined : map.get(col * rows + row))
}

const buildModel = (props: HeatmapProps, steps: number): GridModel => {
  if (props.mode === 'matrix') {
    const vals = props.data.flatMap((r) => r.filter(Number.isFinite))
    const peak = props.max ?? Math.max(1, ...vals)
    const squares: Square[] = []
    let busiest: Square | undefined
    for (let c = 0; c < props.columns.length; c++) {
      for (let r = 0; r < props.rows.length; r++) {
        const raw = props.data[r]?.[c]
        if (raw !== undefined && Number.isFinite(raw)) {
          const value = Math.max(0, raw)
          const sq = { bucket: bucketOf(value, peak, steps), column: c, label: `${props.rows[r] ?? ''} · ${props.columns[c] ?? ''}`, row: r, value }
          if (!busiest || value > busiest.value) busiest = sq
          squares.push(sq)
        }
      }
    }
    const total = vals.reduce((s, v) => s + Math.max(0, v), 0)
    return {
      at: indexSquares(squares, props.rows.length),
      columnLabels: props.columns.map((text, column) => ({ column, text })),
      columns: props.columns.length,
      rowLabels: props.rows.map((text, row) => ({ row, text })),
      rows: props.rows.length,
      squares,
      summary: `Heatmap of ${props.rows.length} rows by ${props.columns.length} columns: ${withUnit(total, props.unit)} in total${busiest ? `, highest at ${busiest.label} with ${withUnit(busiest.value, props.unit)}` : ''}.`,
    }
  }
  const weekStart = props.weekStart ?? 0
  const columns = Math.max(1, props.weeks ?? 53)
  const totals = new Map<number, number>()
  for (const d of props.data) {
    const day = dayNumber(d.date)
    totals.set(day, (totals.get(day) ?? 0) + (Number.isFinite(d.value) ? d.value : 0))
  }
  const lastDay = totals.size > 0 ? Math.max(...totals.keys()) : 0
  const lastRow = (((lastDay + 4 - weekStart) % 7) + 7) % 7
  const firstDay = lastDay - lastRow - (columns - 1) * 7
  const peak = props.max ?? Math.max(1, ...totals.values())
  const squares: Square[] = []
  let total = 0, busiest: Square | undefined
  for (let day = firstDay; day <= lastDay; day++) {
    const value = Math.max(0, totals.get(day) ?? 0)
    const offset = day - firstDay
    const sq = { bucket: bucketOf(value, peak, steps), column: Math.floor(offset / 7), label: longDate.format(dateOf(day)), row: offset % 7, value }
    total += value
    if (!busiest || value > busiest.value) busiest = sq
    squares.push(sq)
  }
  const colLabels: { column: number; text: string }[] = []
  let prevM = dateOf(firstDay).getUTCMonth(), prevC = -10
  for (let c = 0; c < columns; c++) {
    const date = dateOf(firstDay + c * 7 + 6)
    const m = date.getUTCMonth()
    if ((c === 0 ? date.getUTCDate() <= 7 : m !== prevM) && c - prevC >= 3 && c <= columns - 2) {
      colLabels.push({ column: c, text: monthFmt.format(date) })
      prevC = c
    }
    prevM = m
  }
  const rowLabels = [1, 3, 5].map((wd) => {
    const row = (wd - weekStart + 7) % 7
    return { row, text: weekdayFmt.format(dateOf(firstDay + row)) }
  })
  const busy = !busiest || busiest.value <= 0 ? '' : `, busiest ${busiest.label} with ${withUnit(busiest.value, props.unit)}`
  return {
    at: indexSquares(squares, 7),
    columnLabels: colLabels,
    columns,
    rowLabels,
    rows: 7,
    squares,
    summary: `Calendar heatmap, ${shortDate.format(dateOf(firstDay))} to ${shortDate.format(dateOf(lastDay))}: ${withUnit(total, props.unit)} in total${busy}.`,
  }
}

const MASKS = {
  checker: ['#.#.', '.#.#', '#.#.', '.#.#'],
  dots: ['#.#.', '....', '#.#.', '....'],
  frame: ['####', '#..#', '#..#', '####'],
  pinhole: ['####', '#.##', '##.#', '####'],
  solid: ['####', '####', '####', '####'],
  sparse: ['....', '.#..', '..#.', '....'],
} as const
type MaskName = keyof typeof MASKS
const STEP_MASKS: Record<number, readonly MaskName[]> = {
  2: ['checker', 'solid'],
  3: ['dots', 'checker', 'solid'],
  4: ['dots', 'checker', 'frame', 'solid'],
  5: ['sparse', 'dots', 'checker', 'frame', 'solid'],
  6: ['sparse', 'dots', 'checker', 'frame', 'pinhole', 'solid'],
}
const squareInked = (x: number, y: number, bucket: number, steps: number) => {
  const name = STEP_MASKS[steps]?.[bucket - 1]
  return name !== undefined && MASKS[name][y]?.[x] === '#'
}

const ARROWS: Record<string, readonly [number, number]> = { ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1] }

const Swatch = ({ bucket, steps, cell, color }: { bucket: number; steps: number; cell: number; color: DitherColor }) => {
  let path = ''
  for (let y = 0; y < SQUARE; y++) for (let x = 0; x < SQUARE; x++) if (squareInked(x, y, bucket, steps)) path += `M${x} ${y}h1v1h-1z`
  const side = SQUARE * cell
  return (
    <svg aria-hidden="true" width={side} height={side} className="block">
      <g transform={`scale(${cell})`} shapeRendering="crispEdges">
        <rect width={SQUARE} height={SQUARE} className="fill-well" />
        <path d={path} fill={cssColor(color)} />
      </g>
    </svg>
  )
}

export const Heatmap = (allProps: HeatmapProps) => {
  const {
    steps: rawSteps = 4,
    max,
    unit,
    color = 'ink',
    bloom = 'off',
    cell,
    legend = true,
    interactive = true,
    animate = true,
    className,
    'aria-label': ariaLabel,
    ...rest
  } = allProps
  const { mode: _m, data: _d, weeks: _w, weekStart: _ws, rows: _r, columns: _c, ...divProps } = rest as Record<string, unknown>

  const steps = Math.min(6, Math.max(2, Math.round(rawSteps)))
  const ref = useRef<HTMLDivElement>(null)
  const readoutRef = useRef<HTMLDivElement>(null)
  const uid = useId().replaceAll(':', '')

  const [box, setBox] = useState({ base: cell ?? 3, width: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new ResizeObserver(([e]) => setBox({ base: cell ?? readDitherCell(el), width: Math.floor(e?.contentRect.width ?? 0) }))
    obs.observe(el)
    return () => obs.disconnect()
  }, [cell])

  const [reveal, setReveal] = useState(animate ? 0 : 1)
  useFrameLoop(
    (time) => {
      const lin = Math.min(1, time / REVEAL_SECONDS)
      setReveal(Math.round((1 - (1 - lin) ** 2) * 30) / 30)
    },
    { enabled: animate && reveal < 1, stillTime: REVEAL_SECONDS, target: ref },
  )

  const [hovered, setHovered] = useState<number | null>(null)
  const [locked, setLocked] = useState<number | null>(null)
  const focusBucket = interactive ? (hovered ?? locked) : null

  const full = useMemo(() => buildModel(allProps, steps), [allProps, steps])
  const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1
  const left = Math.ceil(Math.max(0, ...full.rowLabels.map((l) => l.text.length)) * 6.1) + 8
  const room = Math.max(0, box.width - left)
  const ideal = room / (full.columns * PITCH - 1)
  const fitCell = Math.max(2, Math.min(box.base, Math.max(1, Math.floor(ideal * dpr)) / dpr))
  const visibleCols = Math.min(full.columns, Math.max(1, Math.floor((room / fitCell + 1) / PITCH)))
  const colLabelTexts = allProps.mode === 'matrix' ? full.columnLabels.map((l) => l.text) : []
  const widestCol = Math.max(0, ...colLabelTexts.map((t) => t.length))
  const labelEvery = widestCol === 0 ? 1 : Math.max(1, Math.ceil((widestCol * 6.1 + 6) / (fitCell * PITCH)))
  const offset = full.columns - visibleCols

  const model = useMemo<GridModel>(() => {
    if (offset <= 0) return full
    const squares = full.squares.filter((s) => s.column >= offset).map((s) => ({ ...s, column: s.column - offset }))
    return { ...full, at: indexSquares(squares, full.rows), columns: full.columns - offset, squares }
  }, [full, offset])

  const paths = useMemo(() => {
    const ink = Array.from({ length: steps + 1 }, () => '')
    let backing = ''
    const span = model.columns + model.rows * 0.8
    for (const sq of model.squares) {
      if ((sq.column + sq.row * 0.8) / span <= reveal) {
        const lx = sq.column * PITCH, ty = sq.row * PITCH
        backing += `M${lx} ${ty}h${SQUARE}v${SQUARE}h${-SQUARE}z`
        for (let y = 0; y < SQUARE && sq.bucket > 0; y++) {
          for (let x = 0; x < SQUARE; x++) if (squareInked(x, y, sq.bucket, steps)) ink[sq.bucket] += `M${lx + x} ${ty + y}h1v1h-1z`
        }
      }
    }
    return { backing, ink }
  }, [model, reveal, steps])

  const [active, setActive] = useState<{ column: number; row: number; glide: boolean; visible: boolean } | null>(null)
  const rafRef = useRef(0)
  const ptRef = useRef<{ x: number; y: number } | null>(null)
  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const pitch = fitCell * PITCH
  const gridWidth = left + model.columns * pitch - fitCell
  const gridHeight = TOP + model.rows * pitch - fitCell
  const hide = () => setActive((c) => (c ? { ...c, glide: false, visible: false } : null))
  const last = model.squares.at(-1)

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    ptRef.current = { x: e.clientX - r.left, y: e.clientY - r.top }
    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0
      if (!ptRef.current) return
      const col = Math.floor((ptRef.current.x - left) / pitch)
      const row = Math.floor((ptRef.current.y - TOP) / pitch)
      if (!model.at(col, row)) { hide(); return }
      setActive((c) => (c?.column === col && c.row === row && c.visible ? c : { column: col, glide: c?.visible === true, row, visible: true }))
    })
  }

  const onPointerLeave = () => { ptRef.current = null; cancelAnimationFrame(rafRef.current); rafRef.current = 0; hide() }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') { hide(); setLocked(null); return }
    const from = active ?? { column: last?.column ?? 0, row: last?.row ?? 0 }
    const step = ARROWS[e.key]
    const target = step ? model.at(from.column + step[0], from.row + step[1]) : e.key === 'Home' ? model.squares[0] : e.key === 'End' ? last : undefined
    if (!target) return
    e.preventDefault()
    e.stopPropagation()
    setActive({ column: target.column, glide: false, row: target.row, visible: true })
  }

  const { column, row, glide, visible: shown } = active ?? { column: 0, glide: false, row: 0, visible: false }
  const square = model.at(column, row)
  const visible = interactive && shown && square !== undefined
  const ink = cssColor(color)
  const maxVal = max ?? Math.max(1, ...model.squares.map((s) => s.value))

  useLayoutEffect(() => {
    const el = readoutRef.current
    if (!el || !visible) return
    const ax = left + column * pitch + (SQUARE * fitCell) / 2
    const ay = TOP + row * pitch - 2
    const lx = Math.min(Math.max(0, ax - el.offsetWidth / 2), Math.max(0, gridWidth - el.offsetWidth))
    el.style.transform = `translate3d(${Math.round(lx)}px, ${Math.round(ay - el.offsetHeight - 8)}px, 0)`
  })

  const bucketLabel = (b: number) =>
    b === 0 ? 'None' : b === steps ? `More than ${withUnit((maxVal * (b - 1)) / steps, unit)}` : `Up to ${withUnit((maxVal * b) / steps, unit)}`

  return (
    <div {...divProps} className={cn('relative w-full', className)}>
      <div ref={ref} className="relative w-full">
        {box.width === 0 ? (
          <div style={{ height: TOP + model.rows * pitch }} />
        ) : (
          <div
            {...(interactive
              ? {
                  onBlur: hide,
                  onFocus: () => setActive((c) => (c?.visible ? c : { column: c?.column ?? last?.column ?? 0, glide: false, row: c?.row ?? last?.row ?? 0, visible: true })),
                  onKeyDown,
                  'aria-describedby': `${uid}-keys`,
                  'aria-label': ariaLabel ?? model.summary,
                  'aria-roledescription': 'heatmap',
                  role: 'group',
                  tabIndex: 0,
                }
              : { 'aria-label': ariaLabel ?? model.summary, role: 'img' })}
            className="relative rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            style={{ height: gridHeight, width: gridWidth }}
          >
            <svg
              aria-hidden="true"
              width={gridWidth}
              height={gridHeight}
              viewBox={`0 0 ${gridWidth} ${gridHeight}`}
              className="block overflow-visible select-none"
              {...(interactive ? { onPointerLeave, onPointerMove } : {})}
            >
              <g aria-hidden="true" className="fill-ink-muted font-mono text-[10px]">
                {model.columnLabels.map(({ column: c, text }) => {
                  const s = c - offset
                  return s >= 0 && s < visibleCols && s % labelEvery === 0 ? <text key={c} x={left + s * pitch} y={TOP - 7}>{text}</text> : null
                })}
                {model.rowLabels.map(({ row: r, text }) => (
                  <text key={r} x={0} y={TOP + r * pitch + (SQUARE * fitCell) / 2} dy="0.34em">{text}</text>
                ))}
              </g>
              <g transform={`translate(${left} ${TOP})`}>
                <g transform={`scale(${fitCell})`} shapeRendering="crispEdges">
                  <path d={paths.backing} className="fill-well" />
                  <BloomGroup bloom={bloom}><path d={`${paths.ink[steps] ?? ''}${paths.ink[steps - 1] ?? ''}`} fill={ink} /></BloomGroup>
                  {paths.ink.map((d, b) =>
                    b === 0 ? null : (
                      <path key={b} d={d} fill={ink} className="transition-opacity duration-150 ease-out motion-reduce:transition-none" style={{ opacity: focusBucket === null || focusBucket === b ? 1 : DIMMED }} />
                    ),
                  )}
                </g>
                {interactive && (
                  <rect
                    data-glide={String(glide)}
                    x={-1.5}
                    y={-1.5}
                    width={SQUARE * fitCell + 3}
                    height={SQUARE * fitCell + 3}
                    rx={1}
                    fill="none"
                    className={cn('stroke-ink', GLIDE)}
                    strokeWidth={1}
                    style={{ opacity: visible ? 1 : 0, transform: `translate(${column * pitch}px, ${row * pitch}px)` }}
                  />
                )}
              </g>
            </svg>
            {interactive && (
              <>
                <div
                  ref={readoutRef}
                  aria-hidden="true"
                  data-glide={String(glide)}
                  className={cn('bg-primary text-primary-fg pointer-events-none absolute top-0 left-0 z-10 rounded-lg px-2.5 py-1.5 whitespace-nowrap [filter:var(--poetic-bubble-shadow-tooltip)]', GLIDE)}
                  style={{ opacity: visible ? 1 : 0 }}
                >
                  {square && (
                    <>
                      <div className="text-primary-fg/65 mb-1 font-mono text-[10px] tracking-wide uppercase">{square.label}</div>
                      <div className="font-mono text-xs font-medium tabular-nums">{square.value > 0 ? withUnit(square.value, unit) : 'None'}</div>
                    </>
                  )}
                </div>
                <p id={`${uid}-keys`} className="sr-only">Use the arrow keys to move between squares, Home and End to jump to the first and last, Escape to clear.</p>
                <div aria-live="polite" aria-atomic="true" className="sr-only">{visible ? `${square.label}: ${square.value > 0 ? withUnit(square.value, unit) : 'none'}` : ''}</div>
              </>
            )}
          </div>
        )}
      </div>
      {legend && (
        <div className="text-ink-muted mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px]">
          <span className="mr-0.5">Less</span>
          <div className="flex items-center gap-0.5" {...(interactive ? { 'aria-label': 'Levels', role: 'group' } : { 'aria-hidden': true })}>
            {Array.from({ length: steps + 1 }, (_, b) => {
              const sw = <Swatch bucket={b} steps={steps} cell={fitCell} color={color} />
              const dim = focusBucket !== null && focusBucket !== b && 'opacity-35'
              return interactive ? (
                <button
                  key={b}
                  type="button"
                  aria-pressed={locked === b}
                  aria-label={bucketLabel(b)}
                  title={bucketLabel(b)}
                  onPointerEnter={() => setHovered(b)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(b)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setLocked(locked === b ? null : b)}
                  onKeyDown={(e) => { if (e.key === 'Escape') setLocked(null) }}
                  className={cn('aria-pressed:ring-ink/40 cursor-pointer rounded-[3px] p-1 transition-opacity duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-pressed:ring-1', dim)}
                >
                  {sw}
                </button>
              ) : (
                <span key={b} className={cn('p-1', dim)}>{sw}</span>
              )
            })}
          </div>
          <span className="ml-0.5">More</span>
        </div>
      )}
    </div>
  )
}
