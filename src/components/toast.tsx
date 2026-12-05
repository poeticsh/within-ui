'use client'

import {
  createToaster,
  toast,
  Toast as SdkToast,
  ToastAction as SdkToastAction,
  ToastClose as SdkToastClose,
  ToastDescription as SdkToastDescription,
  ToastRegion as SdkToastRegion,
  ToastTitle as SdkToastTitle,
} from '@ui-sdk/react/toast'
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Icon } from './icon'

export { createToaster, toast }

export interface ToastRegionProps
  extends Omit<ComponentProps<typeof SdkToastRegion>, 'className'> {
  className?: string | undefined
}

export function ToastRegion({
  side = 'bottom',
  align = 'center',
  className,
  children,
  ...props
}: ToastRegionProps) {
  return (
    <SdkToastRegion
      side={side}
      align={align}
      className={cn(
        'pointer-events-none fixed z-50 flex max-w-[min(92vw,24rem)] flex-col gap-2 p-4 data-[side=bottom]:bottom-0 data-[side=top]:top-0 data-[align=center]:left-1/2 data-[align=center]:-translate-x-1/2 data-[align=end]:right-0 data-[align=start]:left-0',
        className,
      )}
      {...props}
    >
      {children ??
        (() => (
          <Toast>
            <div className="min-w-0 flex-1">
              <ToastTitle />
              <ToastDescription />
            </div>
            <ToastAction />
          </Toast>
        ))}
    </SdkToastRegion>
  )
}

export interface ToastProps extends Omit<ComponentProps<typeof SdkToast>, 'className'> {
  className?: string | undefined
}

export function Toast({ className, ...props }: ToastProps) {
  return (
    <SdkToast
      className={cn(
        'pointer-events-auto flex items-center gap-3 rounded-xl border border-transparent bg-overlay px-3.5 py-2.5 text-[13px] text-ink shadow-overlay data-[type=danger]:border-danger-edge data-[type=danger]:bg-danger-soft data-[type=danger]:text-danger-ink data-[type=error]:border-danger-edge data-[type=error]:bg-danger-soft data-[type=error]:text-danger-ink data-[type=info]:border-info-edge data-[type=info]:bg-info-soft data-[type=info]:text-info-ink data-[type=success]:border-success-edge data-[type=success]:bg-success-soft data-[type=success]:text-success-ink data-[type=warning]:border-warning-edge data-[type=warning]:bg-warning-soft data-[type=warning]:text-warning-ink',
        className,
      )}
      {...props}
    />
  )
}

export interface ToastTitleProps extends Omit<ComponentProps<typeof SdkToastTitle>, 'className'> {
  className?: string | undefined
}

export function ToastTitle({ className, ...props }: ToastTitleProps) {
  return (
    <SdkToastTitle
      className={cn('text-[13px] font-medium leading-snug tracking-[-0.01em]', className)}
      {...props}
    />
  )
}

export interface ToastDescriptionProps
  extends Omit<ComponentProps<typeof SdkToastDescription>, 'className'> {
  className?: string | undefined
}

export function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  return (
    <SdkToastDescription
      className={cn('mt-0.5 text-xs leading-relaxed text-ink-muted', className)}
      {...props}
    />
  )
}

export interface ToastActionProps
  extends Omit<ComponentProps<typeof SdkToastAction>, 'className'> {
  className?: string | undefined
}

export function ToastAction({ className, ...props }: ToastActionProps) {
  return (
    <SdkToastAction
      className={cn(
        'inline-flex min-h-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent bg-primary px-2.5 text-xs font-medium tracking-[-0.01em] text-primary-fg shadow-primary transition-[background-color,scale] duration-150 hover:bg-primary-hover active:scale-(--poetic-press-scale) motion-reduce:active:scale-100',
        className,
      )}
      {...props}
    />
  )
}

export interface ToastCloseProps extends Omit<ComponentProps<typeof SdkToastClose>, 'className'> {
  className?: string | undefined
}

export function ToastClose({ className, children, ...props }: ToastCloseProps) {
  return (
    <SdkToastClose
      aria-label="Dismiss"
      className={cn(
        'inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink',
        className,
      )}
      {...props}
    >
      {children ?? <Icon name="close" size={14} />}
    </SdkToastClose>
  )
}

export type StatusBannerTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info'

const BANNER_TONE_CLASSES: Record<StatusBannerTone, string> = {
  neutral: 'border-transparent bg-primary text-primary-fg shadow-overlay',
  success: 'border-success-edge bg-success-soft text-success-ink shadow-overlay',
  warning: 'border-warning-edge bg-warning-soft text-warning-ink shadow-overlay',
  danger: 'border-danger-edge bg-danger-soft text-danger-ink shadow-overlay',
  info: 'border-info-edge bg-info-soft text-info-ink shadow-overlay',
}

export interface StatusBannerProps extends HTMLAttributes<HTMLDivElement> {
  tone?: StatusBannerTone | undefined
  floating?: boolean | undefined
  open?: boolean | undefined
  action?: ReactNode | undefined
}

export function StatusBanner({
  tone = 'neutral',
  floating = true,
  open = true,
  action,
  className,
  children,
  ...props
}: StatusBannerProps) {
  if (!open) return null
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'poetic-enter inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-[-0.01em]',
        floating && 'fixed bottom-5 left-1/2 z-50 -translate-x-1/2',
        BANNER_TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {action && <span className="shrink-0">{action}</span>}
    </div>
  )
}
