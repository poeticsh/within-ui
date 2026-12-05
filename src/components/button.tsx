'use client'

import { Button as SdkButton } from '@ui-sdk/react/button'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'

export type ButtonVariant =
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'pill'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'

export type ButtonSize = 'xs' | 'sm' | 'md'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-primary text-primary-fg shadow-primary hover:bg-primary-hover',
  accent:
    'border-transparent bg-accent text-accent-fg shadow-primary hover:bg-accent-hover',
  secondary:
    'border-transparent bg-surface-raised text-ink shadow-control hover:shadow-control-hover',
  outline:
    'border-transparent bg-surface text-ink shadow-control hover:bg-surface-raised hover:shadow-control-hover',
  ghost:
    'border-transparent bg-transparent text-ink-muted hover:bg-well/75 hover:text-ink',
  pill:
    'poetic-playful rounded-full! border-transparent bg-surface-raised text-ink shadow-control hover:shadow-control-hover',
  success:
    'border-success-edge bg-success-soft text-success-ink hover:brightness-97',
  danger:
    'border-danger-edge bg-danger-soft text-danger-ink hover:brightness-97',
  warning:
    'border-warning-edge bg-warning-soft text-warning-ink hover:brightness-97',
  info:
    'border-info-edge bg-info-soft text-info-ink hover:brightness-97',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: 'min-h-7 gap-1.5 rounded-md px-2.5 text-[11px]',
  sm: 'min-h-8 gap-1.5 rounded-md px-3 text-[13px]',
  md: 'min-h-9 gap-2 rounded-lg px-3.5 text-[13px]',
}

type SdkButtonProps = ComponentProps<typeof SdkButton>

export interface ButtonProps extends Omit<SdkButtonProps, 'className'> {
  variant?: ButtonVariant | undefined
  size?: ButtonSize | undefined
  staticPress?: boolean | undefined
  className?: string | undefined
}

export function Button({
  variant = 'outline',
  size = 'sm',
  staticPress = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <SdkButton
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium tracking-[-0.01em] transition-[color,background-color,box-shadow,scale] duration-200 ease-(--poetic-ease) select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pending:cursor-wait data-pending:opacity-75',
        !staticPress &&
          'will-change-[scale] enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  )
}
