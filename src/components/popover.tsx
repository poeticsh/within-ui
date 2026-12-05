'use client'

import {
  Popover as SdkPopover,
  PopoverArrow as SdkPopoverArrow,
  PopoverClose as SdkPopoverClose,
  PopoverContent as SdkPopoverContent,
  PopoverDescription as SdkPopoverDescription,
  PopoverTitle as SdkPopoverTitle,
  PopoverTrigger as SdkPopoverTrigger,
} from '@ui-sdk/react/popover'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'
import { PopupBubble } from './popup-bubble'

export {
  SdkPopover as Popover,
  SdkPopoverClose as PopoverClose,
  SdkPopoverTrigger as PopoverTrigger,
}

export interface PopoverArrowProps
  extends Omit<ComponentProps<typeof SdkPopoverArrow>, 'className'> {
  className?: string | undefined
}

export function PopoverArrow({ className, ...props }: PopoverArrowProps) {
  return <SdkPopoverArrow className={cn(className)} {...props} />
}

export interface PopoverContentProps
  extends Omit<ComponentProps<typeof SdkPopoverContent>, 'className'> {
  className?: string | undefined
  arrow?: boolean | undefined
}

export function PopoverContent({
  className,
  arrow = true,
  sideOffset,
  collisionPadding = 12,
  arrowPadding = 12,
  children,
  ...props
}: PopoverContentProps) {
  const resolvedSideOffset = sideOffset ?? (arrow ? 10 : 6)

  return (
    <SdkPopoverContent
      sideOffset={resolvedSideOffset}
      collisionPadding={collisionPadding}
      arrowPadding={arrowPadding}
      className={cn(
        'isolate z-50 w-72 overflow-visible overscroll-contain rounded-[14px] border border-transparent bg-transparent p-4 text-ink',
        className,
      )}
      {...props}
    >
      {typeof children === 'function' ? (
        (state) => (
          <>
            <PopupBubble tone="overlay" arrow={arrow} />
            {children(state)}
          </>
        )
      ) : (
        <>
          <PopupBubble tone="overlay" arrow={arrow} />
          {children}
        </>
      )}
    </SdkPopoverContent>
  )
}

export interface PopoverTitleProps
  extends Omit<ComponentProps<typeof SdkPopoverTitle>, 'className'> {
  className?: string | undefined
}

export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <SdkPopoverTitle
      className={cn('text-sm font-medium tracking-[-0.01em] text-ink', className)}
      {...props}
    />
  )
}

export interface PopoverDescriptionProps
  extends Omit<ComponentProps<typeof SdkPopoverDescription>, 'className'> {
  className?: string | undefined
}

export function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <SdkPopoverDescription
      className={cn('mt-1 text-xs leading-relaxed text-ink-muted', className)}
      {...props}
    />
  )
}
