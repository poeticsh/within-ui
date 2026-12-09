'use client'

import type { ReactNode } from 'react'
import { useId, useState } from 'react'
import { cn } from '../lib/cn'
import { BLOCK_BACKDROPS, type BlockBackdrop } from './helpers'

export interface InteractiveStageMode {
  id: string
  label: string
  icon?: ReactNode | undefined
  stage: ReactNode
}

export interface InteractiveStageProps {
  id?: string | undefined
  kicker?: ReactNode | undefined
  title: ReactNode
  subtitle?: ReactNode | undefined
  modes: readonly InteractiveStageMode[]
  defaultModeId?: string | undefined
  value?: string | undefined
  onValueChange?: ((modeId: string) => void) | undefined
  backdrop?: BlockBackdrop | undefined
  imageSrc?: string | undefined
  backdropNode?: ReactNode | undefined
  fullBleed?: boolean | undefined
  className?: string | undefined
}

export function InteractiveStage({
  id,
  kicker,
  title,
  subtitle,
  modes,
  defaultModeId,
  value,
  onValueChange,
  backdrop = 'coast',
  imageSrc,
  backdropNode,
  fullBleed = true,
  className,
}: InteractiveStageProps) {
  const baseId = useId()
  const [internalId, setInternalId] = useState(defaultModeId ?? modes[0]?.id ?? '')
  const activeId = value ?? internalId
  const activeMode = modes.find((m) => m.id === activeId) ?? modes[0]
  const preset = BLOCK_BACKDROPS[backdrop]
  const isLightBackdrop = preset.darkText && !imageSrc

  const selectMode = (nextId: string) => {
    if (value === undefined) setInternalId(nextId)
    onValueChange?.(nextId)
  }

  return (
    <section
      id={id}
      style={
        imageSrc
          ? undefined
          : {
              backgroundColor: preset.backgroundColor,
              backgroundImage: preset.background,
            }
      }
      className={cn(
        'relative isolate w-full scroll-mt-20 overflow-hidden py-20 sm:py-24',
        !fullBleed && 'mx-auto max-w-[1200px] rounded-[26px]',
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
      {backdropNode && (
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">{backdropNode}</div>
      )}
      {!isLightBackdrop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-black/14 via-transparent to-black/22"
        />
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col items-center px-5 sm:px-8">
        <header className="mb-8 flex max-w-[560px] flex-col items-center gap-3 text-center sm:mb-10">
          {kicker && (
            <span
              className={cn(
                'inline-flex w-fit items-center gap-1.5 rounded-[7px] py-[5px] pr-[11px] pl-[9px] text-[12.5px] font-medium backdrop-blur-[14px] backdrop-saturate-120',
                isLightBackdrop
                  ? 'border border-border bg-surface/90 text-ink-muted'
                  : 'bg-white/18 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22)]',
              )}
            >
              {kicker}
            </span>
          )}
          <h2
            className={cn(
              'text-[22px] leading-[1.25] font-medium tracking-[-0.018em] text-balance sm:text-[24px]',
              isLightBackdrop
                ? 'text-ink'
                : 'text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.35),0_0_2px_rgba(0,0,0,0.15)]',
            )}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={cn(
                'text-[14px] leading-[1.55] sm:text-[15px]',
                isLightBackdrop ? 'text-ink-muted' : 'text-white/85',
              )}
            >
              {subtitle}
            </p>
          )}
        </header>

        {activeMode && (
          <div
            role="tabpanel"
            id={`${baseId}-panel-${activeMode.id}`}
            aria-labelledby={`${baseId}-tab-${activeMode.id}`}
            className="w-full max-w-[700px]"
          >
            {activeMode.stage}
          </div>
        )}

        {modes.length > 0 && (
          <div
            role="tablist"
            aria-label={typeof title === 'string' ? title : 'Stage modes'}
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
            onKeyDown={(e) => {
              const currentIdx = modes.findIndex((m) => m.id === activeMode?.id)
              if (currentIdx < 0) return
              if (e.key === 'ArrowRight') {
                e.preventDefault()
                const next = modes[(currentIdx + 1) % modes.length]
                if (next) selectMode(next.id)
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault()
                const prev = modes[(currentIdx - 1 + modes.length) % modes.length]
                if (prev) selectMode(prev.id)
              }
            }}
          >
            {modes.map((mode) => {
              const selected = mode.id === activeMode?.id
              return (
                <button
                  key={mode.id}
                  id={`${baseId}-tab-${mode.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${mode.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectMode(mode.id)}
                  className={cn(
                    'inline-flex h-[36px] cursor-pointer items-center gap-[7px] rounded-full pr-[14px] pl-[11px] text-[12.5px] font-medium whitespace-nowrap transition-[color,background-color,box-shadow,transform] duration-300 ease-(--poetic-ease) hover:-translate-y-[1px] active:scale-(--poetic-press-scale)',
                    selected
                      ? isLightBackdrop
                        ? 'bg-primary text-primary-fg'
                        : 'bg-white text-[#0b0b0b] shadow-[0_10px_30px_-14px_rgba(0,0,0,0.45)] [text-shadow:none]'
                      : isLightBackdrop
                        ? 'border border-border bg-surface/85 text-ink-muted hover:bg-surface hover:text-ink'
                        : 'bg-white/20 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.26)] backdrop-blur-[14px] backdrop-saturate-120 [text-shadow:0_1px_6px_rgba(0,0,0,0.25)] hover:bg-white/30',
                  )}
                >
                  {mode.icon && <span className="inline-flex shrink-0">{mode.icon}</span>}
                  <span>{mode.label}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
