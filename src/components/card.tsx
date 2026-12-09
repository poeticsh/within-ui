import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean | undefined
  variant?: 'raised' | 'well' | 'frame' | undefined
}

const CARD_VARIANTS = {
  raised: 'border-border bg-surface',
  well: 'border-transparent bg-well',
  frame: 'border-border bg-surface shadow-frame',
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
        'rounded-[22px] border',
        CARD_VARIANTS[variant],
        interactive &&
          'transition-[border-color,background-color] duration-150 ease-out hover:border-border-strong hover:bg-surface-subtle',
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
        'rounded-2xl border border-border bg-surface-subtle p-6 text-[13.5px] leading-[1.45] text-pretty text-ink-muted',
        className,
      )}
      {...props}
    />
  )
}

export type AlertTone = 'danger' | 'warning' | 'info' | 'success'

const ALERT_DOT: Record<AlertTone, string> = {
  danger: 'bg-danger-solid',
  warning: 'bg-warning-solid',
  info: 'bg-info-solid',
  success: 'bg-success-solid',
}

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: AlertTone | undefined
}

export function Alert({ tone = 'danger', className, children, ...props }: AlertProps) {
  return (
    <div
      role="alert"
      data-tone={tone}
      className={cn(
        'flex items-start gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[13px] leading-[1.45] text-ink',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn('mt-[6px] size-2 shrink-0 rounded-full', ALERT_DOT[tone])}
      />
      <div className="min-w-0 flex-1 text-pretty">{children}</div>
    </div>
  )
}
