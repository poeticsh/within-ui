'use client'

import { cn } from '../lib/cn'
import { Button, type ButtonProps, type ButtonSize, type ButtonVariant } from './button'

export type IconButtonSize = ButtonSize
export type IconButtonShape = 'square' | 'round'

const ICON_SIZE_CLASSES: Record<IconButtonSize, string> = {
  xs: 'h-7 w-7 min-h-0 rounded-[8px] p-0',
  sm: 'h-8 w-8 min-h-0 rounded-[10px] p-0',
  md: 'h-9 w-9 min-h-0 rounded-[11px] p-0',
  lg: 'h-10 w-10 min-h-0 rounded-[12px] p-0',
}

export interface IconButtonProps extends Omit<ButtonProps, 'size' | 'variant'> {
  'aria-label': string
  variant?: ButtonVariant | undefined
  size?: IconButtonSize | undefined
  shape?: IconButtonShape | undefined
}

export function IconButton({
  variant = 'ghost',
  size = 'sm',
  shape = 'square',
  className,
  ...props
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      className={cn(
        ICON_SIZE_CLASSES[size],
        shape === 'round' && 'rounded-full',
        className,
      )}
      {...props}
    />
  )
}
