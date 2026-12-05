import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export type BadgeTone = 'neutral' | 'inverted' | 'success' | 'warning' | 'danger' | 'info' | 'accent'
export type BadgeSize = 'xs' | 'sm'

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'border-transparent bg-surface-raised text-ink-muted shadow-control',
  inverted: 'border-transparent bg-primary-fg/18 text-primary-fg',
  success: 'border-success-edge bg-success-soft text-success-ink',
  warning: 'border-warning-edge bg-warning-soft text-warning-ink',
  danger: 'border-danger-edge bg-danger-soft text-danger-ink',
  info: 'border-info-edge bg-info-soft text-info-ink',
  accent: 'border-accent-edge bg-accent-soft text-accent-ink',
}

const SIZE_CLASSES: Record<BadgeSize, string> = {
  xs: 'px-2 py-0.5 text-[10px]',
  sm: 'px-2 py-0.5 text-[11px]',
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
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border font-medium leading-tight',
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
        mono ? 'font-mono tabular-nums' : 'poetic-playful',
        className,
      )}
      {...props}
    />
  )
}
