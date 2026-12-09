'use client'

import type { ReactNode } from 'react'
import { Icon } from '../components/icon'
import { cn } from '../lib/cn'
import {
  resolveComparisonCell,
  type ComparisonCellStatus,
  type ComparisonCellValue,
} from './helpers'
import { BlockSection } from './primitives'

export interface ComparisonColumn {
  id: string
  label: string
  badge?: string | undefined
  highlight?: boolean | undefined
}

export interface ComparisonRow {
  id: string
  label: string
  note?: string | undefined
  cells: Readonly<Record<string, ComparisonCellValue>>
}

export interface ComparisonGroup {
  id: string
  label: string
  rows: readonly ComparisonRow[]
}

export interface ComparisonMatrixProps {
  id?: string | undefined
  kicker?: ReactNode | undefined
  title: ReactNode
  subtitle?: ReactNode | undefined
  methodLink?: { label: string; href: string } | undefined
  columns: readonly ComparisonColumn[]
  groups: readonly ComparisonGroup[]
  showLegend?: boolean | undefined
  surface?: 'canvas' | 'well' | 'subtle' | undefined
  className?: string | undefined
}

function StatusGlyph({ status, small = false }: { status: ComparisonCellStatus; small?: boolean }) {
  const sizeClass = small ? 'h-4 w-4' : 'h-5 w-5'
  if (status === 'yes') {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-full bg-success-soft text-success-ink',
          sizeClass,
        )}
      >
        <Icon name="checkmark" size={small ? 10 : 12} />
      </span>
    )
  }
  if (status === 'partial') {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-full bg-warning-soft text-warning-ink',
          sizeClass,
        )}
      >
        <Icon name="minus" size={small ? 10 : 11} />
      </span>
    )
  }
  if (status === 'no') {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-full bg-well text-ink-subtle',
          sizeClass,
        )}
      >
        <Icon name="close" size={small ? 9 : 10} />
      </span>
    )
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-well font-mono text-[10px] font-medium text-ink-subtle',
        sizeClass,
      )}
    >
      ?
    </span>
  )
}

export function ComparisonMatrix({
  id,
  kicker,
  title,
  subtitle,
  methodLink,
  columns,
  groups,
  showLegend = true,
  surface = 'canvas',
  className,
}: ComparisonMatrixProps) {
  const flatRows: Array<
    | { kind: 'group'; id: string; label: string }
    | { kind: 'row'; row: ComparisonRow; rowIndex: number; isLast: boolean }
  > = []

  let runningIndex = 0
  const totalRows = groups.reduce((acc, g) => acc + g.rows.length, 0)
  for (const group of groups) {
    if (group.label) {
      flatRows.push({ kind: 'group', id: group.id, label: group.label })
    }
    for (const row of group.rows) {
      runningIndex += 1
      flatRows.push({
        kind: 'row',
        row,
        rowIndex: runningIndex,
        isLast: runningIndex === totalRows,
      })
    }
  }

  return (
    <BlockSection
      id={id}
      kicker={kicker}
      title={title}
      titleSize="editorial"
      subtitle={subtitle}
      surface={surface}
      className={className}
      headerEnd={
        showLegend || methodLink ? (
          <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-ink-muted">
            {showLegend && (
              <>
                <span className="inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-well pr-2.5 pl-1.5">
                  <StatusGlyph status="yes" small /> Yes
                </span>
                <span className="inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-well pr-2.5 pl-1.5">
                  <StatusGlyph status="partial" small /> Partly
                </span>
                <span className="inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-well pr-2.5 pl-1.5">
                  <StatusGlyph status="no" small /> No
                </span>
              </>
            )}
            {methodLink && (
              <a
                href={methodLink.href}
                className="inline-flex h-7 items-center gap-1 rounded-[8px] bg-well px-2.5 font-medium text-ink transition-colors hover:bg-well-strong"
              >
                {methodLink.label}
                <Icon name="forward-chevron" size={12} />
              </a>
            )}
          </div>
        ) : undefined
      }
    >
      <div className="overflow-x-auto overscroll-x-contain rounded-[22px] bg-surface p-2 sm:p-3">
        <table className="w-full min-w-[620px] border-separate border-spacing-0 text-left text-[13px]">
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-10 w-[200px] min-w-[200px] bg-surface px-3.5 pt-4 pb-3 text-[12.5px] font-normal text-ink-muted"
              >
                Compare
              </th>
              {columns.map((col) => (
                <th
                  key={col.id}
                  scope="col"
                  className={cn(
                    'min-w-[132px] px-3.5 pt-4 pb-3 text-[12.5px] font-medium whitespace-nowrap text-ink',
                    col.highlight && 'min-w-[164px] rounded-t-[14px] bg-accent-soft/55',
                  )}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span>{col.label}</span>
                    {col.badge && (
                      <span className="rounded-full bg-ink/[0.06] px-1.5 py-0.5 text-[10.5px] font-medium text-ink-muted">
                        {col.badge}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {flatRows.map((entry) => {
              if (entry.kind === 'group') {
                return (
                  <tr key={`group-${entry.id}`}>
                    <th
                      scope="colgroup"
                      className="sticky left-0 z-10 bg-surface px-3.5 pt-5 pb-2 text-[11px] font-medium tracking-[0.04em] text-ink-subtle uppercase"
                    >
                      {entry.label}
                    </th>
                    {columns.map((col) => (
                      <td
                        key={col.id}
                        className={cn(
                          'bg-surface pt-5 pb-2',
                          col.highlight && 'bg-accent-soft/55',
                        )}
                      />
                    ))}
                  </tr>
                )
              }

              const { row, rowIndex, isLast } = entry
              const isZebra = rowIndex % 2 === 1
              const rowBg = isZebra ? 'bg-surface-subtle/75' : 'bg-surface'

              return (
                <tr key={row.id} className="group">
                  <th
                    scope="row"
                    className={cn(
                      'sticky left-0 z-10 px-3.5 py-3.5 align-top font-normal text-ink-muted transition-colors',
                      rowBg,
                      isZebra && 'rounded-l-[10px]',
                    )}
                  >
                    <div>{row.label}</div>
                    {row.note && (
                      <div className="mt-0.5 text-[11.5px] leading-[1.35] text-ink-subtle">
                        {row.note}
                      </div>
                    )}
                  </th>
                  {columns.map((col, colIdx) => {
                    const raw = row.cells[col.id]
                    const cell = raw
                      ? resolveComparisonCell(raw)
                      : resolveComparisonCell('unknown')
                    const isLastCol = colIdx === columns.length - 1

                    return (
                      <td
                        key={col.id}
                        className={cn(
                          'poetic-data px-3.5 py-3.5 align-middle transition-colors',
                          col.highlight ? 'bg-accent-soft/55' : rowBg,
                          col.highlight && isLast && 'rounded-b-[14px]',
                          !col.highlight && isZebra && isLastCol && 'rounded-r-[10px]',
                        )}
                      >
                        {cell.kind === 'status' && cell.status ? (
                          <span className="inline-flex items-center gap-2">
                            <StatusGlyph status={cell.status} />
                            <span className="sr-only">{cell.text}</span>
                          </span>
                        ) : (
                          <span
                            className={cn(
                              cell.tone === 'accent' && 'font-medium text-ink',
                              cell.tone === 'muted' && 'text-ink-subtle',
                              cell.tone === 'default' && 'text-ink-muted',
                            )}
                          >
                            {cell.text}
                          </span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </BlockSection>
  )
}
