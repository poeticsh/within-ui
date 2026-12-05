'use client'

import {
  Collapsible as SdkCollapsible,
  CollapsiblePanel as SdkCollapsiblePanel,
  CollapsibleTrigger as SdkCollapsibleTrigger,
  createCollapsibleController,
} from '@ui-sdk/react/collapsible'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'

export { createCollapsibleController }

export interface CollapsibleProps
  extends Omit<ComponentProps<typeof SdkCollapsible>, 'className'> {
  className?: string | undefined
}

export function Collapsible({ className, ...props }: CollapsibleProps) {
  return (
    <SdkCollapsible
      className={cn(
        'rounded-xl border border-transparent bg-surface shadow-card transition-[scale] duration-200 ease-(--poetic-ease) will-change-[scale] has-[[data-slot="collapsible-trigger"]:enabled:active]:scale-(--poetic-press-scale) has-[[data-slot="collapsible-trigger"]:enabled:active]:duration-75 motion-reduce:has-[[data-slot="collapsible-trigger"]:active]:scale-100',
        className,
      )}
      {...props}
    />
  )
}

export interface CollapsibleTriggerProps
  extends Omit<ComponentProps<typeof SdkCollapsibleTrigger>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function CollapsibleTrigger({
  className,
  children,
  ...props
}: CollapsibleTriggerProps) {
  return (
    <SdkCollapsibleTrigger
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-medium tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-ink-muted',
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1">{children}</span>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-200 group-data-open:rotate-180"
        aria-hidden="true"
      >
        <path
          d="M4.5 6.5L8 10l3.5-3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SdkCollapsibleTrigger>
  )
}

export interface CollapsiblePanelProps
  extends Omit<ComponentProps<typeof SdkCollapsiblePanel>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function CollapsiblePanel({
  className,
  children,
  ...props
}: CollapsiblePanelProps) {
  return (
    <SdkCollapsiblePanel {...props}>
      <div className={cn('px-4 pb-3.5 text-[13px] leading-relaxed text-ink-muted', className)}>
        {children}
      </div>
    </SdkCollapsiblePanel>
  )
}
