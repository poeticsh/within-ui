import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export type KbdTone = 'default' | 'inverted'

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  tone?: KbdTone | undefined
}

const TONE_CLASSES: Record<KbdTone, string> = {
  default: 'border-border bg-surface-subtle text-ink-muted',
  inverted: 'border-transparent bg-[color-mix(in_srgb,currentColor_18%,transparent)] text-inherit',
}

export function Kbd({ tone = 'default', className, ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        'inline-flex min-h-4.5 min-w-4.5 items-center justify-center rounded-[5px] border px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none',
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    />
  )
}
