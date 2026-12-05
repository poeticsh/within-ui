'use client'

import {
  createSegmentedControlController,
  SegmentedControl as SdkSegmentedControl,
  SegmentedControlIndicator as SdkSegmentedControlIndicator,
  SegmentedControlItem as SdkSegmentedControlItem,
} from '@ui-sdk/react/segmented-control'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { DewLayers } from '../lib/dew'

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
        'poetic-dew-well inline-flex items-center rounded-[12px] p-[3px] text-xs data-disabled:opacity-45',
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
      data-dew-tone="white"
      className={cn(
        'poetic-dew rounded-[9px] [--poetic-dew-drop:light-dark(oklch(0.2_0.03_265/0.14),oklch(0_0_0/0.65))]',
        className,
      )}
      {...props}
    >
      <DewLayers />
    </SdkSegmentedControlIndicator>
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
        'relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[9px] px-3 font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-checked:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40',
        size === 'sm' ? 'min-h-7 text-[12.5px]' : 'min-h-8 text-[13.5px]',
        className,
      )}
      {...props}
    />
  )
}
