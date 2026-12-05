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
import { DewLayers, type DewTone } from '../lib/dew'

export { createCheckboxController, createCheckboxGroupController }
export type CheckboxTone = Exclude<DewTone, 'white'>

export interface CheckboxProps extends Omit<ComponentProps<typeof SdkCheckbox>, 'className' | 'children'> {
  tone?: CheckboxTone | undefined
  className?: string | undefined
  children?: ReactNode | undefined
}
export function Checkbox({ tone = 'accent', className, children, ...props }: CheckboxProps) {
  return (
    <SdkCheckbox
      data-dew-tone="white"
      data-dew-interactive=""
      className={cn(
        'poetic-dew group relative inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[6px] transition-[scale,opacity] duration-150 ease-out will-change-[scale] select-none [--poetic-dew-drop:light-dark(oklch(0.2_0.03_265/0.14),oklch(0_0_0/0.65))] enabled:active:scale-[0.94] enabled:active:duration-100 motion-reduce:active:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      <DewLayers />
      {children ?? <CheckboxIndicator tone={tone} />}
    </SdkCheckbox>
  )
}

export interface CheckboxIndicatorProps extends Omit<ComponentProps<typeof SdkCheckboxIndicator>, 'className' | 'children'> {
  tone?: CheckboxTone | undefined
  className?: string | undefined
  children?: ReactNode | undefined
}
export function CheckboxIndicator({ tone = 'accent', className, children, ...props }: CheckboxIndicatorProps) {
  return (
    <SdkCheckboxIndicator
      keepMounted
      data-dew-tone={tone}
      data-flush=""
      className={cn('poetic-dew poetic-checkbox-fill absolute inset-0 inline-flex items-center justify-center rounded-[inherit] [--poetic-dew-gloss-inset:1px_3px_52%_3px]', className)}
      {...props}
    >
      {({ indeterminate }) => (
        <>
          <DewLayers />
          <span className="poetic-dew-ink">
            {children ?? (
              <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3" aria-hidden="true">
                <path className="poetic-check-stroke" d={indeterminate ? 'M2.5 6h7' : 'M2.5 6.3 4.9 8.7 9.5 3.5'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </span>
        </>
      )}
    </SdkCheckboxIndicator>
  )
}

export interface CheckboxGroupProps extends Omit<ComponentProps<typeof SdkCheckboxGroup>, 'className'> { className?: string | undefined }
export function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  return <SdkCheckboxGroup className={cn('flex flex-col gap-2', className)} {...props} />
}

export interface CheckboxRowProps extends Omit<CheckboxProps, 'children'> {
  label: ReactNode
  description?: ReactNode | undefined
  trailing?: ReactNode | undefined
  rowClassName?: string | undefined
}
export function CheckboxRow({ label, description, trailing, rowClassName, disabled, className, ...props }: CheckboxRowProps) {
  return (
    <label
      data-disabled={disabled ? '' : undefined}
      className={cn('flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors duration-150 select-none hover:bg-well/55 data-disabled:cursor-not-allowed data-disabled:opacity-50', rowClassName)}
    >
      <Checkbox {...(disabled !== undefined ? { disabled } : {})} className={cn('mt-[2px]', className)} {...props} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-medium leading-snug tracking-[-0.01em] text-ink">{label}</span>
        {description && <span className="text-xs leading-relaxed text-ink-muted">{description}</span>}
      </span>
      {trailing && <span className="shrink-0 self-center">{trailing}</span>}
    </label>
  )
}
