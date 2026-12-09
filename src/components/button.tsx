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

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'
export type ButtonMaterial = 'default' | 'dew'

const WELL = 'border-transparent bg-well text-ink hover:bg-well-focus'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-primary text-primary-fg hover:bg-primary-hover',
  accent: 'border-transparent bg-accent text-accent-fg hover:bg-accent-hover',
  secondary: WELL,
  outline: 'poetic-control',
  ghost: 'border-transparent bg-transparent text-ink-muted hover:bg-well hover:text-ink',
  pill: WELL,
  success: 'border-transparent bg-success-solid text-success-fg hover:bg-success-hover',
  danger: 'border-transparent bg-danger-solid text-danger-fg hover:bg-danger-hover',
  warning: 'border-transparent bg-warning-solid text-warning-fg hover:bg-warning-hover',
  info: 'border-transparent bg-info-solid text-info-fg hover:bg-info-hover',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: 'min-h-7 gap-1.5 rounded-[7px] px-2.5 text-[12px]',
  sm: 'min-h-8 gap-1.5 rounded-[8px] px-3 text-[13px]',
  md: 'min-h-9 gap-2 rounded-[9px] px-3.5 text-[13.5px]',
  lg: 'min-h-10 gap-2 rounded-[10px] px-4 text-[14.5px]',
}

type SdkButtonProps = ComponentProps<typeof SdkButton>

export interface ButtonProps extends Omit<SdkButtonProps, 'className'> {
  variant?: ButtonVariant | undefined
  size?: ButtonSize | undefined
  material?: ButtonMaterial | undefined
  staticPress?: boolean | undefined
  className?: string | undefined
}

export function Button({
  variant = 'outline',
  size = 'sm',
  material: _material,
  staticPress = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <SdkButton
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium tracking-[-0.01em] whitespace-nowrap transition-[color,background-color,border-color,scale,opacity] duration-200 ease-(--poetic-ease) select-none data-disabled:cursor-not-allowed data-disabled:opacity-45 data-pending:cursor-wait data-pending:opacity-75',
        !staticPress &&
          'will-change-[scale] enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100',
        VARIANT_CLASSES[variant],
        variant === 'pill' && 'rounded-full!',
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {children}
    </SdkButton>
  )
}
