'use client'

import {
  Toggle as SdkToggle,
  ToggleGroup as SdkToggleGroup,
  ToggleIcon as SdkToggleIcon,
} from '@ui-sdk/react/toggle'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'

export interface ToggleProps extends Omit<ComponentProps<typeof SdkToggle>, 'className'> {
  className?: string | undefined
}

export function Toggle({ className, ...props }: ToggleProps) {
  return (
    <SdkToggle
      className={cn(
        'inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent bg-surface px-2.5 text-xs font-medium tracking-[-0.01em] text-ink-muted shadow-control transition-[color,background-color,box-shadow,scale] duration-200 ease-(--poetic-ease) will-change-[scale] select-none hover:text-ink hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-pressed:bg-primary data-pressed:text-primary-fg data-pressed:shadow-primary data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export interface ToggleGroupProps
  extends Omit<ComponentProps<typeof SdkToggleGroup>, 'className'> {
  className?: string | undefined
}

export function ToggleGroup({ className, ...props }: ToggleGroupProps) {
  return (
    <SdkToggleGroup
      className={cn('inline-flex items-center gap-1.5', className)}
      {...props}
    />
  )
}

export { SdkToggleIcon as ToggleIcon }
