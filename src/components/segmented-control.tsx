'use client'

import {
  createSegmentedControlController,
  SegmentedControl as SdkSegmentedControl,
  SegmentedControlIndicator as SdkSegmentedControlIndicator,
  SegmentedControlItem as SdkSegmentedControlItem,
} from '@ui-sdk/react/segmented-control'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'

export { createSegmentedControlController }

export interface SegmentedControlProps
  extends Omit<ComponentProps<typeof SdkSegmentedControl>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function SegmentedControl({
  className,
  children,
  ...props
}: SegmentedControlProps) {
  return (
    <SdkSegmentedControl
      className={cn(
        'inline-flex items-center rounded-full border border-border/60 bg-well p-[3px] text-xs data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      <SegmentedControlIndicator />
      {children}
    </SdkSegmentedControl>
  )
}

export interface SegmentedControlIndicatorProps
  extends Omit<ComponentProps<typeof SdkSegmentedControlIndicator>, 'className'> {
  className?: string | undefined
}

export function SegmentedControlIndicator({
  className,
  ...props
}: SegmentedControlIndicatorProps) {
  return (
    <SdkSegmentedControlIndicator
      className={cn('rounded-full bg-surface-raised shadow-thumb', className)}
      {...props}
    />
  )
}

export interface SegmentedControlItemProps
  extends Omit<ComponentProps<typeof SdkSegmentedControlItem>, 'className'> {
  className?: string | undefined
  size?: 'sm' | 'md' | undefined
}

export function SegmentedControlItem({
  size = 'sm',
  className,
  ...props
}: SegmentedControlItemProps) {
  return (
    <SdkSegmentedControlItem
      className={cn(
        'relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-checked:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40',
        size === 'sm' ? 'min-h-7 text-[12.5px]' : 'min-h-8 text-[13.5px]',
        className,
      )}
      {...props}
    />
  )
}
