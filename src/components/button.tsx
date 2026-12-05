'use client'

import { Button as SdkButton } from '@ui-sdk/react/button'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'
import { DewLayers, type DewTone } from '../lib/dew'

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

const DEW_VARIANT_TONE: Partial<Record<ButtonVariant, DewTone>> = {
  accent: 'accent',
  success: 'success',
  danger: 'danger',
  warning: 'warning',
  info: 'info',
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'poetic-tl-primary',
  accent: 'poetic-dew border-transparent',
  secondary: 'poetic-tl-secondary',
  outline: 'poetic-tl-secondary',
  ghost:
    'border-transparent bg-transparent text-ink-muted hover:bg-well/75 hover:text-ink',
  pill: 'poetic-playful rounded-full! poetic-tl-secondary',
  success: 'poetic-dew border-transparent',
  danger: 'poetic-dew border-transparent',
  warning: 'poetic-dew border-transparent',
  info: 'poetic-dew border-transparent',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: 'min-h-7 gap-1.5 rounded-[8px] px-2.5 text-[12px]',
  sm: 'min-h-8 gap-1.5 rounded-[10px] px-3 text-[13px]',
  md: 'min-h-9 gap-2 rounded-[11px] px-3.5 text-[13.5px]',
  lg: 'min-h-10 gap-2 rounded-[12px] px-4 text-[14.5px]',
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
  material = 'default',
  staticPress = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const dewTone: DewTone | undefined =
    DEW_VARIANT_TONE[variant] ?? (material === 'dew' ? 'white' : undefined)
  const isDew = dewTone !== undefined

  return (
    <SdkButton
      data-dew-tone={dewTone}
      data-dew-interactive={isDew ? '' : undefined}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center border font-medium tracking-[-0.01em] whitespace-nowrap transition-[color,background-color,box-shadow,scale,opacity] duration-150 ease-out select-none data-disabled:cursor-not-allowed data-disabled:opacity-45 data-pending:cursor-wait data-pending:opacity-75',
        !staticPress &&
          'will-change-[scale] enabled:active:scale-(--poetic-press-scale) enabled:active:duration-100 motion-reduce:active:scale-100',
        isDew ? 'poetic-dew border-transparent' : VARIANT_CLASSES[variant],
        variant === 'pill' && 'rounded-full!',
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {isDew
        ? typeof children === 'function'
          ? (state) => (
              <>
                <DewLayers />
                <span className="poetic-dew-ink">{children(state)}</span>
              </>
            )
          : (
              <>
                <DewLayers />
                <span className="poetic-dew-ink">{children}</span>
              </>
            )
        : children}
    </SdkButton>
  )
}
