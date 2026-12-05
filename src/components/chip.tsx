'use client'

import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Icon } from './icon'

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean | undefined
  icon?: ReactNode | undefined
  onRemove?: (() => void) | undefined
  removeLabel?: string | undefined
}

export function Chip({
  active = false,
  icon,
  onRemove,
  removeLabel = 'Remove',
  className,
  children,
  onClick,
  ...props
}: ChipProps) {
  const base = cn(
    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-[color,background-color,border-color,scale] duration-150 ease-(--poetic-ease) select-none',
    active
      ? 'border-accent-edge bg-accent-soft text-accent-ink'
      : 'border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink',
    className,
  )
  if (onRemove && !onClick) {
    return (
      <span className={base}>
        {icon}
        <span>{children}</span>
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="-mr-1 inline-flex size-4 cursor-pointer items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-well hover:text-ink"
        >
          <Icon name="close" size={11} />
        </button>
      </span>
    )
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(base, 'cursor-pointer enabled:active:scale-(--poetic-press-scale)')}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </button>
  )
}
