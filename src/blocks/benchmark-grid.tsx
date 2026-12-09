'use client'

import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { BLOCK_BACKDROPS, computeBenchmarkBars, type BenchmarkEntry, type BlockBackdrop } from './helpers'
import { BlockSection } from './primitives'

export interface BenchmarkSeries {
  id: string
  title: string
  icon?: ReactNode | undefined
  subtitle?: string | undefined
  unit?: string | undefined
  entries: readonly BenchmarkEntry[]
}

export interface BenchmarkGridProps {
  id?: string | undefined
  kicker?: ReactNode | undefined
  title: ReactNode
  subtitle?: ReactNode | undefined
  methodology?: ReactNode | undefined
  series: readonly BenchmarkSeries[]
  backdrop?: BlockBackdrop | undefined
  imageSrc?: string | undefined
  surface?: 'canvas' | 'well' | 'subtle' | undefined
  className?: string | undefined
}

export function BenchmarkGrid({
  id,
  kicker,
  title,
  subtitle,
  methodology,
  series,
  backdrop,
  imageSrc,
  surface = 'subtle',
  className,
}: BenchmarkGridProps) {
  const hasPaintBand = Boolean(imageSrc || backdrop)
  const preset = backdrop ? BLOCK_BACKDROPS[backdrop] : undefined

  const gridColsClass =
    series.length === 1
      ? 'grid-cols-1'
      : series.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'

  const chartCard = (
    <div
      className={cn(
        'grid gap-7 rounded-[22px] p-6 sm:gap-x-11 sm:px-9 sm:py-8',
        gridColsClass,
        hasPaintBand
          ? 'bg-white/94 text-[#0b0b0b] backdrop-blur-[16px] backdrop-saturate-125'
          : 'bg-surface text-ink',
      )}
    >
      {series.map((chart) => {
        const bars = computeBenchmarkBars(chart.entries, chart.unit)
        return (
          <div key={chart.id} className="min-w-0">
            <div className="mb-3 space-y-0.5">
              <h3
                className={cn(
                  'flex items-center gap-1.5 text-[13px] font-medium tracking-[-0.01em]',
                  hasPaintBand ? 'text-[#0b0b0b]' : 'text-ink',
                )}
              >
                {chart.icon && <span className="inline-flex shrink-0">{chart.icon}</span>}
                <span>{chart.title}</span>
              </h3>
              {chart.subtitle && (
                <p
                  className={cn(
                    'text-[12px]',
                    hasPaintBand ? 'text-black/52' : 'text-ink-subtle',
                  )}
                >
                  {chart.subtitle}
                </p>
              )}
            </div>

            <ol className="flex flex-col">
              {bars.map((bar) => (
                <li
                  key={bar.label}
                  className="grid h-[27px] grid-cols-[58px_minmax(0,1fr)_68px] items-center gap-2.5 text-[12px]"
                >
                  <span
                    className={cn(
                      'truncate',
                      bar.highlight
                        ? hasPaintBand
                          ? 'font-medium text-[#0b0b0b]'
                          : 'font-medium text-ink'
                        : hasPaintBand
                          ? 'text-black/52'
                          : 'text-ink-muted',
                    )}
                  >
                    {bar.label}
                  </span>
                  <span
                    className={cn(
                      'block h-[8px] w-full overflow-hidden rounded-[5px]',
                      hasPaintBand ? 'bg-black/[0.06]' : 'bg-ink/[0.06]',
                    )}
                  >
                    <span
                      style={{ width: `${bar.widthPercent}%` }}
                      className={cn(
                        'block h-full rounded-[5px] transition-[width] duration-700 ease-(--poetic-ease)',
                        bar.highlight
                          ? hasPaintBand
                            ? 'bg-[#111111]'
                            : 'bg-ink'
                          : hasPaintBand
                            ? 'bg-black/[0.15]'
                            : 'bg-ink/18',
                      )}
                    />
                  </span>
                  <span
                    className={cn(
                      'poetic-data text-right whitespace-nowrap',
                      bar.highlight
                        ? hasPaintBand
                          ? 'font-medium text-[#0b0b0b]'
                          : 'font-medium text-ink'
                        : hasPaintBand
                          ? 'text-black/52'
                          : 'text-ink-muted',
                    )}
                  >
                    {bar.formattedValue}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )
      })}
    </div>
  )

  if (hasPaintBand) {
    const bandStyle: CSSProperties | undefined =
      !imageSrc && preset
        ? {
            backgroundColor: preset.backgroundColor,
            backgroundImage: preset.background,
          }
        : undefined

    return (
      <section
        id={id}
        style={bandStyle}
        className={cn(
          'relative isolate w-full scroll-mt-20 overflow-hidden bg-[#9aa6a8] py-16 sm:py-24',
          className,
        )}
      >
        {imageSrc && (
          <img
            src={imageSrc}
            alt=""
            loading="lazy"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full scale-[1.06] object-cover"
          />
        )}

        <div className="relative mx-auto flex w-full max-w-[1200px] flex-col gap-7 px-5 sm:gap-9 sm:px-8">
          <header className="flex flex-col justify-between gap-4 rounded-[22px] bg-white/92 p-5 text-[#0b0b0b] backdrop-blur-[16px] backdrop-saturate-125 sm:flex-row sm:items-end sm:gap-8 sm:px-6 sm:py-5">
            <div className="flex flex-col items-start gap-3">
              {kicker && (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-[6px] bg-[#f5f5f4] px-2.5 py-1 text-[12px] font-medium text-black/55">
                  {kicker}
                </span>
              )}
              <h2 className="text-[18px] leading-[1.35] font-medium tracking-[-0.014em] text-[#0b0b0b] sm:text-[20px]">
                {title}
              </h2>
              {subtitle && (
                <p className="-mt-1 text-[13.5px] leading-[1.5] text-black/55">{subtitle}</p>
              )}
            </div>
            {methodology && (
              <p className="max-w-[34em] text-[13px] leading-[1.55] text-black/52 sm:text-right">
                {methodology}
              </p>
            )}
          </header>

          {chartCard}
        </div>
      </section>
    )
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
        methodology ? (
          <p className="max-w-[34em] text-[13px] leading-[1.55] text-ink-muted sm:text-right">
            {methodology}
          </p>
        ) : undefined
      }
    >
      {chartCard}
    </BlockSection>
  )
}
