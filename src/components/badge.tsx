import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'
import { DewLayers, type DewTone } from '../lib/dew'

export type BadgeTone = 'neutral' | 'inverted' | 'success' | 'warning' | 'danger' | 'info' | 'accent'
export type BadgeSize = 'xs' | 'sm'

const DEW_TONE: Partial<Record<BadgeTone, DewTone>> = {
  neutral: 'white',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  info: 'info',
  accent: 'accent',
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
  const dewTone = DEW_TONE[tone]

  if (!dewTone) {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1 rounded-full bg-primary-fg/18 font-semibold leading-none whitespace-nowrap text-primary-fg',
          SIZE_CLASSES[size],
          mono ? 'font-mono font-medium tabular-nums' : 'poetic-playful',
          className,
        )}
        {...props}
      >
        {children}
      </span>
    )
  }

  return (
    <span
      data-dew-tone={dewTone}
      className={cn(
        'poetic-dew inline-flex items-center gap-1 rounded-full font-semibold leading-none whitespace-nowrap [--poetic-dew-drop:transparent] [--poetic-dew-gloss-inset:1px_4px_50%_4px]',
        tone === 'neutral' && '[--poetic-dew-ink:var(--poetic-ink-muted)]',
        SIZE_CLASSES[size],
        mono ? 'font-mono font-medium tabular-nums' : 'poetic-playful',
        className,
      )}
      {...props}
    >
      <DewLayers />
      <span className="poetic-dew-ink">{children}</span>
    </span>
  )
}
