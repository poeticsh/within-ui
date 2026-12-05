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
        'poetic-tl-secondary inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] px-2.5 text-[13px] font-medium tracking-[-0.01em] text-ink-muted transition-[color,background-color,box-shadow,scale] duration-150 ease-out will-change-[scale] select-none hover:text-ink enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100 data-pressed:border-transparent data-pressed:bg-primary data-pressed:bg-none data-pressed:text-primary-fg data-pressed:shadow-(--poetic-tl-primary-shadow) data-disabled:cursor-not-allowed data-disabled:opacity-45',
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
