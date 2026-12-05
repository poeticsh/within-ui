'use client'

import {
  Field as SdkField,
  FieldControl as SdkFieldControl,
  FieldDescription as SdkFieldDescription,
  FieldError as SdkFieldError,
  FieldGroup as SdkFieldGroup,
  FieldLabel as SdkFieldLabel,
  FieldLegend as SdkFieldLegend,
  FieldSet as SdkFieldSet,
  useFieldControl,
} from '@ui-sdk/react/field'
import { Label as SdkLabel } from '@ui-sdk/react/label'
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

export { SdkFieldControl as FieldControl, useFieldControl }

export interface FieldProps extends Omit<ComponentProps<typeof SdkField>, 'className'> { className?: string | undefined }
export function Field({ className, ...props }: FieldProps) {
  return <SdkField className={cn('flex flex-col gap-1.5 data-disabled:opacity-60', className)} {...props} />
}

export interface FieldLabelProps extends Omit<ComponentProps<typeof SdkFieldLabel>, 'className'> { className?: string | undefined }
export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return <SdkFieldLabel className={cn('text-xs font-medium tracking-[-0.01em] text-ink select-none data-disabled:cursor-not-allowed', className)} {...props} />
}

export interface FieldDescriptionProps extends Omit<ComponentProps<typeof SdkFieldDescription>, 'className'> { className?: string | undefined }
export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return <SdkFieldDescription className={cn('text-xs leading-relaxed text-ink-muted', className)} {...props} />
}

export interface FieldErrorProps extends Omit<ComponentProps<typeof SdkFieldError>, 'className'> { className?: string | undefined }
export function FieldError({ className, ...props }: FieldErrorProps) {
  return <SdkFieldError className={cn('text-xs font-medium leading-snug text-danger-ink', className)} {...props} />
}

export interface FieldSetProps extends Omit<ComponentProps<typeof SdkFieldSet>, 'className'> { className?: string | undefined }
export function FieldSet({ className, ...props }: FieldSetProps) {
  return <SdkFieldSet className={cn('flex flex-col gap-3 border-0 p-0', className)} {...props} />
}

export interface FieldLegendProps extends Omit<ComponentProps<typeof SdkFieldLegend>, 'className'> { className?: string | undefined }
export function FieldLegend({ className, ...props }: FieldLegendProps) {
  return <SdkFieldLegend className={cn('text-sm font-medium tracking-[-0.01em] text-ink', className)} {...props} />
}

export interface FieldGroupProps extends Omit<ComponentProps<typeof SdkFieldGroup>, 'className'> { className?: string | undefined }
export function FieldGroup({ className, ...props }: FieldGroupProps) {
  return <SdkFieldGroup className={cn('flex flex-col gap-3', className)} {...props} />
}

export interface LabelProps extends Omit<ComponentProps<typeof SdkLabel>, 'className'> { className?: string | undefined }
export function Label({ className, ...props }: LabelProps) {
  return <SdkLabel className={cn('text-xs font-medium tracking-[-0.01em] text-ink select-none', className)} {...props} />
}

export interface FormRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label: ReactNode
  description?: ReactNode | undefined
  error?: ReactNode | undefined
  htmlFor?: string | undefined
  control: ReactNode
  align?: 'center' | 'start' | undefined
}
export function FormRow({ label, description, error, htmlFor, control, align = 'center', className, ...props }: FormRowProps) {
  return (
    <div className={cn('flex justify-between gap-4 py-2', align === 'center' ? 'items-center' : 'items-start', className)} {...props}>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {htmlFor ? <Label htmlFor={htmlFor} className="text-[13px] font-medium text-ink">{label}</Label> : <span className="text-[13px] font-medium tracking-[-0.01em] text-ink">{label}</span>}
        {description && <p className="text-xs leading-relaxed text-ink-muted">{description}</p>}
        {error && <p role="alert" className="text-xs font-medium leading-snug text-danger-ink">{error}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">{control}</div>
    </div>
  )
}
