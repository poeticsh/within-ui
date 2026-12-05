'use client'

import {
  Select as SdkSelect,
  SelectContent as SdkSelectContent,
  SelectItem as SdkSelectItem,
  SelectItemIndicator as SdkSelectItemIndicator,
  SelectLabel as SdkSelectLabel,
  SelectTrigger as SdkSelectTrigger,
  SelectValue as SdkSelectValue,
} from '@ui-sdk/react/select'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { HighlightPill } from '../lib/highlight-pill'

export { SdkSelect as Select, SdkSelectValue as SelectValue }

export interface SelectLabelProps
  extends Omit<ComponentProps<typeof SdkSelectLabel>, 'className'> {
  className?: string | undefined
}

export function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <SdkSelectLabel
      className={cn('text-xs font-medium text-ink-muted', className)}
      {...props}
    />
  )
}

export interface SelectTriggerProps
  extends Omit<ComponentProps<typeof SdkSelectTrigger>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function SelectTrigger({ className, children, ...props }: SelectTriggerProps) {
  return (
    <SdkSelectTrigger
      className={cn(
        'group inline-flex min-h-8 cursor-pointer items-center justify-between gap-2 rounded-md border border-transparent bg-surface-raised px-3 text-[13px] font-medium tracking-[-0.01em] text-ink shadow-control transition-[box-shadow,background-color,scale] duration-200 ease-(--poetic-ease) will-change-[scale] hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-data-open:rotate-180"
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
    </SdkSelectTrigger>
  )
}

export interface SelectContentProps
  extends Omit<ComponentProps<typeof SdkSelectContent>, 'className'> {
  className?: string | undefined
}

export function SelectContent({ className, children, ...props }: SelectContentProps) {
  return (
    <SdkSelectContent
      className={cn(
        'isolate z-50 max-h-72 min-w-(--anchor-width) overscroll-contain overflow-y-auto rounded-lg border border-transparent bg-overlay p-1 text-[13px] text-ink shadow-overlay',
        className,
      )}
      {...props}
    >
      {typeof children === 'function' ? (
        (state) => (
          <>
            <HighlightPill className="rounded-md" />
            {children(state)}
          </>
        )
      ) : (
        <>
          <HighlightPill className="rounded-md" />
          {children}
        </>
      )}
    </SdkSelectContent>
  )
}

export interface SelectItemProps
  extends Omit<ComponentProps<typeof SdkSelectItem>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <SdkSelectItem
      className={cn(
        'group flex cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-ink-muted outline-none transition-colors duration-100 select-none data-highlighted:text-ink data-selected:font-medium data-selected:text-ink data-disabled:cursor-not-allowed data-disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <span
        aria-hidden="true"
        data-highlight-indicator=""
        className="block h-1.5 w-1.5 shrink-0 rounded-full bg-ink-subtle opacity-0 transition-opacity duration-100 group-data-highlighted:opacity-100 group-data-selected:hidden"
      />
      <SdkSelectItemIndicator className="shrink-0 text-accent">
        <span className="block h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      </SdkSelectItemIndicator>
    </SdkSelectItem>
  )
}

export { SdkSelectItemIndicator as SelectItemIndicator }
