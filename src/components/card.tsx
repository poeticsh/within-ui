import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'
import { DewLayers } from '../lib/dew'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean | undefined
  variant?: 'raised' | 'well' | 'frame' | undefined
}

const CARD_VARIANTS = {
  raised: 'rounded-2xl bg-surface shadow-card',
  well: 'poetic-dew-well rounded-2xl',
  frame: 'rounded-[20px] bg-surface shadow-frame',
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
          'transition-[box-shadow,background-color] duration-200 ease-out hover:shadow-card-hover',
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
        'rounded-2xl bg-surface-subtle p-6 text-[13.5px] leading-[1.45] text-pretty text-ink-muted shadow-[inset_0_0_0_0.5px_var(--poetic-border)]',
        className,
      )}
      {...props}
    />
  )
}

export type AlertTone = 'danger' | 'warning' | 'info' | 'success'

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: AlertTone | undefined
}

export function Alert({ tone = 'danger', className, children, ...props }: AlertProps) {
  return (
    <div
      role="alert"
      data-tone={tone}
      className={cn(
        'flex items-start gap-2.5 rounded-xl bg-surface px-3.5 py-2.5 text-[13px] leading-[1.45] text-ink shadow-card',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-dew-tone={tone}
        className="poetic-dew mt-[5px] size-2 shrink-0 rounded-full [--poetic-dew-drop:transparent]"
      >
        <DewLayers />
      </span>
      <div className="min-w-0 flex-1 text-pretty">{children}</div>
    </div>
  )
}
