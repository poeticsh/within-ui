'use client'

import {
  createToolbarController,
  Toolbar as SdkToolbar,
  ToolbarButton as SdkToolbarButton,
  ToolbarGroup as SdkToolbarGroup,
  ToolbarInput as SdkToolbarInput,
  ToolbarLink as SdkToolbarLink,
  ToolbarSeparator as SdkToolbarSeparator,
} from '@ui-sdk/react/toolbar'
import { createContext, useContext, type ComponentProps, type HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export { createToolbarController }

export type ToolbarSize = 'sm' | 'md' | 'lg'
export type ToolbarMaterial = 'bar' | 'secondary'
export type ToolbarEnd = 'cap' | 'open'

const BAR_HEIGHT: Record<ToolbarSize, number> = { sm: 34, md: 40, lg: 48 }
const BAR_CAP: Record<ToolbarSize, number> = { sm: 11, md: 14, lg: 16 }
const ITEM_SHAPE: Record<ToolbarSize, string> = { sm: 'min-h-7 rounded-[8px] px-2 text-[12.5px] gap-1.5', md: 'min-h-8 rounded-[10px] px-2.5 text-[13.5px] gap-1.5', lg: 'min-h-10 rounded-[12px] px-3.5 text-[14.5px] gap-2' }
const ITEM_ICON: Record<ToolbarSize, string> = { sm: 'size-7 min-h-0 rounded-[8px] p-0', md: 'size-8 min-h-0 rounded-[10px] p-0', lg: 'size-10 min-h-0 rounded-[12px] p-0' }
const ACTION_SIZE: Record<ToolbarSize, string> = { sm: 'h-7 px-3.5 text-[13.5px] gap-1.5', md: 'h-8 px-4 text-[14.5px] gap-1.5', lg: 'h-10 px-5 text-[15.5px] gap-2' }

const END_RADII = {
  h: {
    cap: { start: { sm: 'rounded-s-[11px]', md: 'rounded-s-[14px]', lg: 'rounded-s-[16px]' }, end: { sm: 'rounded-e-[11px]', md: 'rounded-e-[14px]', lg: 'rounded-e-[16px]' } },
    open: { start: { sm: 'rounded-s-[17px]', md: 'rounded-s-[20px]', lg: 'rounded-s-[24px]' }, end: { sm: 'rounded-e-[17px]', md: 'rounded-e-[20px]', lg: 'rounded-e-[24px]' } },
  },
  v: {
    cap: { start: { sm: 'rounded-t-[11px]', md: 'rounded-t-[14px]', lg: 'rounded-t-[16px]' }, end: { sm: 'rounded-b-[11px]', md: 'rounded-b-[14px]', lg: 'rounded-b-[16px]' } },
    open: { start: { sm: 'rounded-t-[17px]', md: 'rounded-t-[20px]', lg: 'rounded-t-[24px]' }, end: { sm: 'rounded-b-[17px]', md: 'rounded-b-[20px]', lg: 'rounded-b-[24px]' } },
  },
} as const

const ToolbarContext = createContext<{ size: ToolbarSize; vertical: boolean }>({ size: 'sm', vertical: false })

export interface ToolbarProps extends Omit<ComponentProps<typeof SdkToolbar>, 'className'> {
  size?: ToolbarSize | undefined
  material?: ToolbarMaterial | undefined
  start?: ToolbarEnd | undefined
  end?: ToolbarEnd | undefined
  className?: string | undefined
}
export function Toolbar({ size = 'sm', material = 'bar', start = 'cap', end = 'cap', orientation, className, ...props }: ToolbarProps) {
  const vertical = orientation === 'vertical'
  const axis = vertical ? 'v' : 'h'
  return (
    <ToolbarContext.Provider value={{ size, vertical }}>
      <SdkToolbar
        {...(orientation !== undefined ? { orientation } : {})}
        className={cn(
          'relative isolate inline-flex flex-wrap items-center gap-0.5 border border-border bg-surface text-ink data-[orientation=vertical]:flex-col',
          material === 'bar' && 'shadow-bar',
          size === 'sm' ? 'p-[2px]' : 'p-[3px]',
          END_RADII[axis][start].start[size],
          END_RADII[axis][end].end[size],
          className,
        )}
        {...props}
      />
    </ToolbarContext.Provider>
  )
}

export interface ToolbarButtonProps extends Omit<ComponentProps<typeof SdkToolbarButton>, 'className'> {
  size?: ToolbarSize | undefined
  icon?: boolean | undefined
  selected?: boolean | undefined
  className?: string | undefined
}
export function ToolbarButton({ size: sizeProp, icon = false, selected = false, className, ...props }: ToolbarButtonProps) {
  const size = sizeProp ?? useContext(ToolbarContext).size
  return (
    <SdkToolbarButton
      aria-pressed={selected ? true : props['aria-pressed']}
      data-selected={selected ? '' : undefined}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center border border-transparent bg-transparent font-medium tracking-[-0.01em] whitespace-nowrap text-ink-muted transition-[color,background-color,scale] duration-150 ease-out select-none hover:bg-well/75 hover:text-ink enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100 data-pressed:bg-well data-pressed:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40',
        icon ? ITEM_ICON[size] : ITEM_SHAPE[size],
        selected && 'bg-accent text-accent-fg hover:bg-accent-hover hover:text-accent-fg',
        className,
      )}
      {...props}
    />
  )
}

export interface ToolbarActionProps extends Omit<ComponentProps<typeof SdkToolbarButton>, 'className'> {
  size?: ToolbarSize | undefined
  className?: string | undefined
}
export function ToolbarAction({ size: sizeProp, className, ...props }: ToolbarActionProps) {
  const size = sizeProp ?? useContext(ToolbarContext).size
  return (
    <SdkToolbarButton
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-well font-medium tracking-[-0.015em] whitespace-nowrap text-ink transition-[color,background-color,border-color,scale] duration-150 ease-out select-none hover:border-border-strong hover:bg-well-focus enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-45',
        ACTION_SIZE[size],
        className,
      )}
      {...props}
    />
  )
}

export interface ToolbarHandleProps extends HTMLAttributes<HTMLDivElement> { size?: ToolbarSize | undefined }
export function ToolbarHandle({ size = 'md', className, style, ...props }: ToolbarHandleProps) {
  const h = BAR_HEIGHT[size], cap = BAR_CAP[size]
  return (
    <div
      aria-hidden="true"
      data-slot="toolbar-handle"
      className={cn('poetic-bar-handle relative -mr-3 flex shrink-0 cursor-grab touch-none items-center justify-center pr-3 select-none active:cursor-grabbing', className)}
      style={{ height: h, width: Math.round(h * 0.72) + 12, borderStartStartRadius: cap, borderEndStartRadius: cap, ...style }}
      {...props}
    >
      <span className="grid grid-cols-2 gap-[3px]">
        {Array.from({ length: 6 }, (_, i) => <span key={i} className="size-[3px] rounded-full bg-current" />)}
      </span>
    </div>
  )
}

export interface ToolbarGroupProps extends Omit<ComponentProps<typeof SdkToolbarGroup>, 'className'> { className?: string | undefined }
export function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return <SdkToolbarGroup className={cn('inline-flex items-center gap-0.5', className)} {...props} />
}

export interface ToolbarLinkProps extends Omit<ComponentProps<typeof SdkToolbarLink>, 'className'> { className?: string | undefined }
export function ToolbarLink({ className, ...props }: ToolbarLinkProps) {
  return <SdkToolbarLink className={cn('inline-flex min-h-7 items-center gap-1.5 rounded-[8px] px-2 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-well/75 hover:text-ink', className)} {...props} />
}

export interface ToolbarInputProps extends Omit<ComponentProps<typeof SdkToolbarInput>, 'className'> { className?: string | undefined }
export function ToolbarInput({ className, ...props }: ToolbarInputProps) {
  return <SdkToolbarInput className={cn('h-7 rounded-[7px] border border-border bg-surface-subtle px-2 text-xs text-ink placeholder:text-ink-subtle transition-colors duration-150 focus:border-ink focus:bg-surface focus:outline-none', className)} {...props} />
}

export interface ToolbarSeparatorProps extends Omit<ComponentProps<typeof SdkToolbarSeparator>, 'className'> {
  dashed?: boolean | undefined
  size?: ToolbarSize | undefined
  className?: string | undefined
}
export function ToolbarSeparator({ dashed = false, size: sizeProp, className, style, ...props }: ToolbarSeparatorProps) {
  const ctx = useContext(ToolbarContext)
  const len = Math.round(BAR_HEIGHT[sizeProp ?? ctx.size] * 0.6)
  if (dashed) {
    return (
      <SdkToolbarSeparator
        className={cn('poetic-divider-dashed', ctx.vertical ? 'my-1.5 mx-0' : 'mx-1.5', className)}
        style={ctx.vertical ? { width: len, ...style } : { height: len, ...style }}
        {...props}
      />
    )
  }
  return (
    <SdkToolbarSeparator
      className={cn('mx-1 h-4 w-px shrink-0 bg-border data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:mx-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full', className)}
      {...(style !== undefined ? { style } : {})}
      {...props}
    />
  )
}

export interface FormattingBarProps extends ToolbarProps {}
export function FormattingBar({ 'aria-label': ariaLabel = 'Formatting', material = 'secondary', className, ...props }: FormattingBarProps) {
  return <Toolbar aria-label={ariaLabel} material={material} className={cn('w-fit', className)} {...props} />
}
