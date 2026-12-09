'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useState } from 'react'
import { cn } from '../lib/cn'
import { BLOCK_BACKDROPS, type BlockBackdrop } from './helpers'

export interface BlockSectionProps {
  id?: string | undefined
  kicker?: ReactNode | undefined
  title?: ReactNode | undefined
  titleSize?: 'editorial' | 'feature' | 'display' | undefined
  subtitle?: ReactNode | undefined
  headerEnd?: ReactNode | undefined
  align?: 'start' | 'center' | undefined
  surface?: 'canvas' | 'well' | 'subtle' | undefined
  compact?: boolean | undefined
  className?: string | undefined
  innerClassName?: string | undefined
  children: ReactNode
}

const SURFACE_CLASSES: Record<NonNullable<BlockSectionProps['surface']>, string> = {
  canvas: 'bg-canvas',
  well: 'bg-well',
  subtle: 'bg-surface-subtle',
}

const TITLE_SIZE_CLASSES: Record<NonNullable<BlockSectionProps['titleSize']>, string> = {
  editorial: 'text-[18px] leading-[1.35] font-medium tracking-[-0.014em] text-ink sm:text-[20px]',
  feature: 'text-[24px] leading-[1.15] font-semibold tracking-[-0.025em] text-ink sm:text-[28px]',
  display: 'poetic-editorial text-[26px] leading-[1.15] tracking-[-0.026em] text-ink sm:text-[32px]',
}

export function BlockSection({
  id,
  kicker,
  title,
  titleSize = 'editorial',
  subtitle,
  headerEnd,
  align = 'start',
  surface = 'canvas',
  compact = false,
  className,
  innerClassName,
  children,
}: BlockSectionProps) {
  const hasHeader = Boolean(kicker || title || subtitle || headerEnd)

  return (
    <section
      id={id}
      className={cn(
        'w-full scroll-mt-20',
        SURFACE_CLASSES[surface],
        compact ? 'py-12 sm:py-16' : 'py-16 sm:py-24',
        className,
      )}
    >
      <div className={cn('mx-auto w-full max-w-[1200px] px-5 sm:px-8', innerClassName)}>
        {hasHeader && (
          <header
            className={cn(
              'mb-8 flex flex-col gap-4 sm:mb-9',
              align === 'center'
                ? 'items-center text-center'
                : 'sm:flex-row sm:items-end sm:justify-between sm:gap-8',
            )}
          >
            <div
              className={cn(
                'flex max-w-[560px] flex-col gap-3',
                align === 'center' ? 'items-center' : 'items-start',
              )}
            >
              {kicker && <span className="poetic-kicker">{kicker}</span>}
              {title && <h2 className={TITLE_SIZE_CLASSES[titleSize]}>{title}</h2>}
              {subtitle && (
                <p className="-mt-1 text-[14px] leading-[1.5] text-ink-muted">{subtitle}</p>
              )}
            </div>
            {headerEnd && <div className="shrink-0">{headerEnd}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}

export interface BackdropFrameProps {
  backdrop?: BlockBackdrop | undefined
  imageSrc?: string | undefined
  imageAlt?: string | undefined
  backdropNode?: ReactNode | undefined
  padding?: 'none' | 'sm' | 'md' | 'lg' | undefined
  rounded?: 'lg' | 'xl' | '2xl' | undefined
  className?: string | undefined
  contentClassName?: string | undefined
  children?: ReactNode | undefined
}

const FRAME_PADDING: Record<NonNullable<BackdropFrameProps['padding']>, string> = {
  none: 'p-0',
  sm: 'p-3 sm:p-4',
  md: 'p-5 sm:p-8',
  lg: 'p-6 sm:p-10 lg:p-12',
}

const FRAME_RADIUS: Record<NonNullable<BackdropFrameProps['rounded']>, string> = {
  lg: 'rounded-[18px]',
  xl: 'rounded-[22px]',
  '2xl': 'rounded-[26px]',
}

export function BackdropFrame({
  backdrop = 'meadow',
  imageSrc,
  imageAlt = '',
  backdropNode,
  padding = 'md',
  rounded = 'xl',
  className,
  contentClassName,
  children,
}: BackdropFrameProps) {
  const preset = BLOCK_BACKDROPS[backdrop]
  const isFlatLight = preset.darkText && !imageSrc && !backdropNode
  const style: CSSProperties | undefined = imageSrc
    ? undefined
    : {
        backgroundColor: preset.backgroundColor,
        backgroundImage: preset.background,
      }

  return (
    <div
      style={style}
      className={cn(
        'relative isolate overflow-hidden',
        isFlatLight && 'border border-border',
        FRAME_RADIUS[rounded],
        className,
      )}
    >
      {imageSrc && (
        <img
          src={imageSrc}
          alt={imageAlt}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      )}
      {backdropNode && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">{backdropNode}</div>
      )}
      <div className={cn('relative z-10', FRAME_PADDING[padding], contentClassName)}>
        {children}
      </div>
    </div>
  )
}

export type WindowMockupLayout = 'sidebar' | 'icons' | 'top-tabs' | 'split' | 'reader'

export interface WindowMockupItem {
  id: string
  label: string
  badge?: string | undefined
  active?: boolean | undefined
  dimmed?: boolean | undefined
}

export interface WindowMockupProps {
  title?: string | undefined
  subtitle?: string | undefined
  secondaryTitle?: string | undefined
  layout?: WindowMockupLayout | undefined
  chromeTint?: string | undefined
  items?: readonly WindowMockupItem[] | undefined
  pins?: readonly string[] | undefined
  lines?: number | undefined
  bleed?: boolean | undefined
  showSpaceDots?: boolean | undefined
  footerSlot?: ReactNode | undefined
  className?: string | undefined
  children?: ReactNode | undefined
}

const DEFAULT_ITEMS: readonly WindowMockupItem[] = [
  { id: 'home', label: 'Typography', badge: 'T', active: true },
  { id: 'arena', label: 'Are.na', badge: 'A' },
  { id: 'figma', label: 'Figma', badge: 'F' },
  { id: 'linear', label: 'Linear', badge: 'L' },
  { id: 'notes', label: 'Notes', badge: 'N', dimmed: true },
]

const DEFAULT_PINS: readonly string[] = ['G', 'F', 'N']

const SPACE_TINTS: readonly { id: string; tint: string; dot: string }[] = [
  { id: 'slate', tint: '#dfe8f5', dot: '#a8c2e6' },
  { id: 'rose', tint: '#f3e0e3', dot: '#e4b3bc' },
  { id: 'sage', tint: '#dcefdf', dot: '#a9d6b2' },
]

function TrafficLights({ vertical = false }: { vertical?: boolean }) {
  return (
    <span
      className={cn('inline-flex items-center gap-[5px]', vertical && 'flex-col')}
      aria-hidden="true"
    >
      <span className="h-[9px] w-[9px] rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
      <span className="h-[9px] w-[9px] rounded-full bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
      <span className="h-[9px] w-[9px] rounded-full bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
    </span>
  )
}

function SkeletonLines({ count = 5 }: { count?: number }) {
  const widths = ['w-full', 'w-[94%]', 'w-[82%]', 'w-[97%]', 'w-[64%]', 'w-[89%]', 'w-[72%]']
  return (
    <div className="space-y-2.5">
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className={cn(
            'h-[7px] rounded-full bg-black/[0.065]',
            widths[i % widths.length],
            i === 3 && 'mt-4',
          )}
        />
      ))}
    </div>
  )
}

export function WindowMockup({
  title = 'Typography',
  subtitle,
  secondaryTitle = 'Notes',
  layout = 'sidebar',
  chromeTint,
  items = DEFAULT_ITEMS,
  pins = DEFAULT_PINS,
  lines = 5,
  bleed = false,
  showSpaceDots = true,
  footerSlot,
  className,
  children,
}: WindowMockupProps) {
  const [spaceIdx, setSpaceIdx] = useState(0)
  const resolvedTint = chromeTint ?? SPACE_TINTS[spaceIdx]?.tint ?? '#dfe8f5'

  const windowShellClass = cn(
    'relative overflow-hidden text-[#171717] transition-[background-color] duration-500 ease-(--poetic-ease)',
    bleed
      ? 'rounded-tl-[12px] rounded-tr-none rounded-b-none shadow-[0_20px_50px_-24px_rgba(0,0,0,0.45)]'
      : 'rounded-[14px] shadow-[0_36px_80px_-36px_rgba(0,0,0,0.52),0_0_0_1px_rgba(0,0,0,0.06)]',
  )

  if (layout === 'reader') {
    return (
      <div className={cn(windowShellClass, 'bg-white p-6 sm:p-8', className)}>
        <div className="mx-auto max-w-md space-y-4">
          <div className="space-y-1">
            {subtitle && (
              <p className="font-mono text-[10px] tracking-[0.04em] text-black/40">{subtitle}</p>
            )}
            <h3
              className="text-[22px] leading-[1.12] font-normal tracking-[-0.015em] text-[#171717] sm:text-[26px]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {title}
            </h3>
          </div>
          {children ?? <SkeletonLines count={lines} />}
        </div>
        {footerSlot}
      </div>
    )
  }

  if (layout === 'split') {
    return (
      <div
        style={{ backgroundColor: resolvedTint }}
        className={cn(windowShellClass, 'flex flex-col p-[7px]', className)}
      >
        <div className="flex items-center gap-2 px-2 pt-1 pb-2">
          <TrafficLights />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-[6px]">
          <div className="rounded-[9px] bg-white p-4 sm:p-5">
            <h3
              className="text-[16px] leading-[1.15] font-normal text-[#171717] sm:text-[19px]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {title}
            </h3>
            <div className="mt-3.5">{children ?? <SkeletonLines count={Math.min(lines, 4)} />}</div>
          </div>
          <div className="rounded-[9px] bg-white p-4 sm:p-5">
            <h3
              className="text-[16px] leading-[1.15] font-normal text-[#171717] sm:text-[19px]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {secondaryTitle}
            </h3>
            <div className="mt-3.5">
              <SkeletonLines count={Math.max(3, Math.min(lines, 4) - 1)} />
            </div>
          </div>
        </div>
        {footerSlot}
      </div>
    )
  }

  const isTopTabs = layout === 'top-tabs'
  const isIcons = layout === 'icons'
  const chromeStyle: CSSProperties = { backgroundColor: resolvedTint }

  return (
    <div
      style={chromeStyle}
      className={cn(windowShellClass, 'flex', isTopTabs ? 'flex-col' : 'flex-row', className)}
    >
      {isTopTabs ? (
        <div className="flex items-center gap-3 px-3.5 py-2">
          <TrafficLights />
          <div className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
            {items.slice(0, 4).map((item) => (
              <span
                key={item.id}
                className={cn(
                  'inline-flex h-[26px] items-center gap-1.5 truncate rounded-[8px] px-2.5 text-[11.5px] transition-colors',
                  item.active
                    ? 'bg-white/88 font-medium text-[#171717]'
                    : 'text-[#171717]/58',
                  item.dimmed && 'opacity-45',
                )}
              >
                {item.badge && (
                  <span className="inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-[4px] bg-black/[0.07] text-[9px] font-semibold text-[#171717]/75">
                    {item.badge}
                  </span>
                )}
                <span className="truncate">{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      ) : (
        <aside
          className={cn(
            'flex shrink-0 flex-col transition-[width] duration-300 ease-(--poetic-liquid-ease)',
            isIcons ? 'w-[46px] items-center px-1.5 py-3' : 'w-[156px] px-2.5 py-3 sm:w-[176px]',
          )}
        >
          <div className={cn('mb-3', isIcons ? 'px-0' : 'px-1.5')}>
            <TrafficLights vertical={isIcons} />
          </div>

          {pins.length > 0 && (
            <div
              className={cn(
                'mb-2.5 grid gap-[5px]',
                isIcons ? 'grid-cols-1' : 'grid-cols-3',
              )}
            >
              {pins.slice(0, isIcons ? 2 : 3).map((pin) => (
                <span
                  key={pin}
                  className={cn(
                    'grid place-items-center rounded-[8px] bg-black/[0.048] text-[10px] font-semibold text-[#171717]/65',
                    isIcons ? 'h-[30px] w-[30px]' : 'h-[30px]',
                  )}
                >
                  {pin}
                </span>
              ))}
            </div>
          )}

          <ul className="flex w-full flex-col gap-[2px]">
            {items.map((item) => (
              <li
                key={item.id}
                className={cn(
                  'flex items-center gap-2 rounded-[8px] text-[11.5px] transition-colors',
                  isIcons ? 'mx-auto h-[30px] w-[30px] justify-center' : 'h-[28px] px-2',
                  item.active ? 'bg-white/88 font-medium text-[#171717]' : 'text-[#171717]/58',
                  item.dimmed && 'opacity-45',
                )}
              >
                <span className="inline-flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-[4px] bg-black/[0.07] text-[9px] font-semibold text-[#171717]/75">
                  {item.badge ?? item.label.slice(0, 1).toUpperCase()}
                </span>
                {!isIcons && <span className="truncate">{item.label}</span>}
              </li>
            ))}
          </ul>

          {!isIcons && showSpaceDots && !chromeTint && (
            <div className="mt-auto flex items-center gap-1.5 pt-4 pl-1.5">
              {SPACE_TINTS.map((space, idx) => (
                <button
                  key={space.id}
                  type="button"
                  aria-label={`Switch to ${space.id} space`}
                  onClick={() => setSpaceIdx(idx)}
                  className="grid h-4 w-4 cursor-pointer place-items-center rounded-full"
                >
                  <span
                    style={{ backgroundColor: space.dot }}
                    className={cn(
                      'h-2.5 w-2.5 rounded-full transition-transform duration-200',
                      idx === spaceIdx
                        ? 'scale-125 ring-1 ring-inset ring-black/45'
                        : 'ring-1 ring-inset ring-black/18 hover:scale-110',
                    )}
                  />
                </button>
              ))}
            </div>
          )}
        </aside>
      )}

      <div
        className={cn(
          'min-w-0 flex-1 bg-white p-5 sm:p-7',
          bleed
            ? 'mt-[7px] ml-[2px] rounded-tl-[10px]'
            : isTopTabs
              ? 'mx-[7px] mb-[7px] rounded-[10px]'
              : 'my-[7px] mr-[7px] rounded-[10px]',
        )}
      >
        <div className="max-w-lg space-y-4">
          <div className="space-y-1">
            {subtitle && (
              <p className="font-mono text-[10px] tracking-[0.04em] text-black/40">{subtitle}</p>
            )}
            <h3
              className="text-[20px] leading-[1.12] font-normal tracking-[-0.015em] text-[#171717] sm:text-[24px]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {title}
            </h3>
          </div>
          {children ?? <SkeletonLines count={lines} />}
        </div>
      </div>

      {footerSlot}
    </div>
  )
}
