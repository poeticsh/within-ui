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
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'

export { createToolbarController }

export interface ToolbarProps extends Omit<ComponentProps<typeof SdkToolbar>, 'className'> {
  className?: string | undefined
}

export function Toolbar({ className, ...props }: ToolbarProps) {
  return (
    <SdkToolbar
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-surface-subtle p-1 data-[orientation=vertical]:flex-col',
        className,
      )}
      {...props}
    />
  )
}

export interface ToolbarButtonProps
  extends Omit<ComponentProps<typeof SdkToolbarButton>, 'className'> {
  className?: string | undefined
}

export function ToolbarButton({ className, ...props }: ToolbarButtonProps) {
  return (
    <SdkToolbarButton
      className={cn(
        'inline-flex min-h-7 min-w-7 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent bg-transparent px-2 text-xs font-medium tracking-[-0.01em] text-ink-muted transition-[color,background-color,box-shadow,scale] duration-150 ease-(--poetic-ease) select-none hover:bg-well hover:text-ink enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-pressed:bg-surface-raised data-pressed:text-ink data-pressed:shadow-control data-disabled:cursor-not-allowed data-disabled:opacity-40',
        className,
      )}
      {...props}
    />
  )
}

export interface ToolbarGroupProps
  extends Omit<ComponentProps<typeof SdkToolbarGroup>, 'className'> {
  className?: string | undefined
}

export function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return (
    <SdkToolbarGroup
      className={cn('inline-flex items-center gap-0.5', className)}
      {...props}
    />
  )
}

export interface ToolbarLinkProps extends Omit<ComponentProps<typeof SdkToolbarLink>, 'className'> {
  className?: string | undefined
}

export function ToolbarLink({ className, ...props }: ToolbarLinkProps) {
  return (
    <SdkToolbarLink
      className={cn(
        'inline-flex min-h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink',
        className,
      )}
      {...props}
    />
  )
}

export interface ToolbarInputProps
  extends Omit<ComponentProps<typeof SdkToolbarInput>, 'className'> {
  className?: string | undefined
}

export function ToolbarInput({ className, ...props }: ToolbarInputProps) {
  return (
    <SdkToolbarInput
      className={cn(
        'h-7 rounded-md border border-border bg-well px-2 text-xs text-ink placeholder:text-ink-subtle focus:border-border-strong focus:bg-well-focus focus:outline-none',
        className,
      )}
      {...props}
    />
  )
}

export interface ToolbarSeparatorProps
  extends Omit<ComponentProps<typeof SdkToolbarSeparator>, 'className'> {
  className?: string | undefined
}

export function ToolbarSeparator({ className, ...props }: ToolbarSeparatorProps) {
  return (
    <SdkToolbarSeparator
      className={cn(
        'mx-1 h-4 w-px shrink-0 bg-border data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:mx-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full',
        className,
      )}
      {...props}
    />
  )
}

export interface FormattingBarProps extends ToolbarProps {}

export function FormattingBar({
  'aria-label': ariaLabel = 'Formatting',
  className,
  ...props
}: FormattingBarProps) {
  return (
    <Toolbar
      aria-label={ariaLabel}
      className={cn('w-fit bg-well/75 p-0.5 shadow-none', className)}
      {...props}
    />
  )
}
