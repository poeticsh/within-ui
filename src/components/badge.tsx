import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export type BadgeTone = 'neutral' | 'inverted' | 'success' | 'warning' | 'danger' | 'info' | 'accent'
export type BadgeSize = 'xs' | 'sm'

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'border-border bg-well text-ink-muted',
  inverted: 'border-transparent bg-primary-fg/18 text-primary-fg',
  accent: 'border-accent-edge/70 bg-accent-soft text-accent-ink',
  success: 'border-success-edge/70 bg-success-soft text-success-ink',
  warning: 'border-warning-edge/70 bg-warning-soft text-warning-ink',
  danger: 'border-danger-edge/70 bg-danger-soft text-danger-ink',
  info: 'border-info-edge/70 bg-info-soft text-info-ink',
}

const SIZE_CLASSES: Record<BadgeSize, string> = {
  xs: 'h-[18px] px-2 text-[10.5px]',
  sm: 'h-5 px-2 text-[11.5px]',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone | undefined
  size?: BadgeSize | undefined
  mono?: boolean | undefined
}

export function Badge({
  tone = 'neutral',
  size = 'sm',
  mono = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      data-tone={tone}
      className={cn(
        'inline-flex items-center gap-1 rounded-full border font-medium leading-none whitespace-nowrap',
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
        mono && 'font-mono tabular-nums',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
