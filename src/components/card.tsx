import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean | undefined
  variant?: 'raised' | 'well' | 'frame' | undefined
}

const CARD_VARIANTS = {
  raised: 'rounded-xl border border-transparent bg-surface shadow-card',
  well: 'rounded-xl border border-border bg-well/65',
  frame: 'rounded-2xl border border-transparent bg-surface shadow-frame',
}

export function Card({
  interactive = false,
  variant = 'raised',
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        CARD_VARIANTS[variant],
        interactive &&
          'transition-[box-shadow,transform,background-color] duration-200 ease-out hover:shadow-card-hover',
        className,
      )}
      {...props}
    />
  )
}

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {}

export function EmptyState({ className, ...props }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'poetic-playful rounded-xl border border-dashed border-border-strong bg-surface-subtle p-8 text-[13px] font-medium leading-relaxed text-ink-muted',
        className,
      )}
      {...props}
    />
  )
}

export type AlertTone = 'danger' | 'warning' | 'info' | 'success'

const ALERT_TONE_CLASSES: Record<AlertTone, string> = {
  danger: 'border-danger-edge bg-danger-soft text-danger-ink',
  warning: 'border-warning-edge bg-warning-soft text-warning-ink',
  info: 'border-info-edge bg-info-soft text-info-ink',
  success: 'border-success-edge bg-success-soft text-success-ink',
}

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: AlertTone | undefined
}

export function Alert({ tone = 'danger', className, ...props }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        'rounded-lg border px-4 py-3 text-xs leading-relaxed',
        ALERT_TONE_CLASSES[tone],
        className,
      )}
      {...props}
    />
  )
}
