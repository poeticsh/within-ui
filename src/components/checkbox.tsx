'use client'

import {
  Checkbox as SdkCheckbox,
  CheckboxGroup as SdkCheckboxGroup,
  CheckboxIndicator as SdkCheckboxIndicator,
  createCheckboxController,
  createCheckboxGroupController,
} from '@ui-sdk/react/checkbox'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'

export { createCheckboxController, createCheckboxGroupController }

export interface CheckboxProps
  extends Omit<ComponentProps<typeof SdkCheckbox>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function Checkbox({ className, children, ...props }: CheckboxProps) {
  return (
    <SdkCheckbox
      className={cn(
        'group inline-flex h-[18px] w-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-transparent bg-well text-primary-fg shadow-well transition-[background-color,box-shadow,scale] duration-180 ease-(--poetic-ease) will-change-[scale] select-none hover:bg-well-focus enabled:active:scale-[0.94] enabled:active:duration-75 motion-reduce:active:scale-100 data-checked:bg-primary data-checked:shadow-checkbox-checked data-checked:hover:bg-primary-hover data-indeterminate:bg-primary data-indeterminate:shadow-checkbox-checked data-indeterminate:hover:bg-primary-hover data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      {...props}
    >
      {children ?? <CheckboxIndicator />}
    </SdkCheckbox>
  )
}

export interface CheckboxIndicatorProps
  extends Omit<ComponentProps<typeof SdkCheckboxIndicator>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

export function CheckboxIndicator({
  className,
  children,
  ...props
}: CheckboxIndicatorProps) {
  return (
    <SdkCheckboxIndicator
      className={cn('inline-flex items-center justify-center text-current', className)}
      {...props}
    >
      {(state) =>
        children ??
        (state.indeterminate ? (
          <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3" aria-hidden="true">
            <path
              d="M2.5 6h7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3" aria-hidden="true">
            <path
              d="M2.5 6.3 4.9 8.7 9.5 3.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ))
      }
    </SdkCheckboxIndicator>
  )
}

export interface CheckboxGroupProps
  extends Omit<ComponentProps<typeof SdkCheckboxGroup>, 'className'> {
  className?: string | undefined
}

export function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  return <SdkCheckboxGroup className={cn('flex flex-col gap-2', className)} {...props} />
}

export interface CheckboxRowProps extends Omit<CheckboxProps, 'children'> {
  label: ReactNode
  description?: ReactNode | undefined
  trailing?: ReactNode | undefined
  rowClassName?: string | undefined
}

export function CheckboxRow({
  label,
  description,
  trailing,
  rowClassName,
  disabled,
  className,
  ...props
}: CheckboxRowProps) {
  return (
    <label
      data-disabled={disabled ? '' : undefined}
      className={cn(
        'flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors duration-150 select-none hover:bg-well/55 data-disabled:cursor-not-allowed data-disabled:opacity-50',
        rowClassName,
      )}
    >
      <Checkbox
        {...(disabled !== undefined ? { disabled } : {})}
        className={cn('mt-[2px]', className)}
        {...props}
      />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-medium leading-snug tracking-[-0.01em] text-ink">{label}</span>
        {description && (
          <span className="text-xs leading-relaxed text-ink-muted">{description}</span>
        )}
      </span>
      {trailing && <span className="shrink-0 self-center">{trailing}</span>}
    </label>
  )
}
