'use client'

import {
  AlertDialog as SdkAlertDialog,
  AlertDialogBackdrop as SdkAlertDialogBackdrop,
  AlertDialogClose as SdkAlertDialogClose,
  AlertDialogContent as SdkAlertDialogContent,
  AlertDialogDescription as SdkAlertDialogDescription,
  AlertDialogShortcut as SdkAlertDialogShortcut,
  AlertDialogTitle as SdkAlertDialogTitle,
  AlertDialogTrigger as SdkAlertDialogTrigger,
  confirm,
  createAlertDialogController,
  createConfirm,
} from '@ui-sdk/react/alert-dialog'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'

export {
  confirm,
  createAlertDialogController,
  createConfirm,
  SdkAlertDialog as AlertDialog,
  SdkAlertDialogClose as AlertDialogClose,
  SdkAlertDialogShortcut as AlertDialogShortcut,
  SdkAlertDialogTrigger as AlertDialogTrigger,
}

export interface AlertDialogBackdropProps
  extends Omit<ComponentProps<typeof SdkAlertDialogBackdrop>, 'className'> {
  className?: string | undefined
}

export function AlertDialogBackdrop({ className, ...props }: AlertDialogBackdropProps) {
  return (
    <SdkAlertDialogBackdrop
      className={cn('fixed inset-0 bg-backdrop backdrop-blur-[2px]', className)}
      {...props}
    />
  )
}

export interface AlertDialogContentProps
  extends Omit<ComponentProps<typeof SdkAlertDialogContent>, 'className'> {
  className?: string | undefined
}

export function AlertDialogContent({ className, ...props }: AlertDialogContentProps) {
  return (
    <SdkAlertDialogContent
      className={cn(
        'fixed top-1/2 left-1/2 max-h-[85vh] w-[min(92vw,26rem)] -translate-x-1/2 -translate-y-1/2 overscroll-contain overflow-y-auto rounded-2xl border-0 bg-overlay p-5 text-ink shadow-overlay',
        className,
      )}
      {...props}
    />
  )
}

export interface AlertDialogTitleProps
  extends Omit<ComponentProps<typeof SdkAlertDialogTitle>, 'className'> {
  className?: string | undefined
}

export function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <SdkAlertDialogTitle
      className={cn('text-[15px] font-semibold tracking-[-0.015em] text-ink', className)}
      {...props}
    />
  )
}

export interface AlertDialogDescriptionProps
  extends Omit<ComponentProps<typeof SdkAlertDialogDescription>, 'className'> {
  className?: string | undefined
}

export function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <SdkAlertDialogDescription
      className={cn('mt-1.5 text-[13px] leading-relaxed text-ink-muted', className)}
      {...props}
    />
  )
}

export interface ConfirmDialogProps {
  open?: boolean | undefined
  defaultOpen?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
  trigger?: ReactNode | undefined
  title: ReactNode
  description?: ReactNode | undefined
  children?: ReactNode | undefined
  cancelLabel?: ReactNode | undefined
  confirmLabel?: ReactNode | undefined
  tone?: 'danger' | 'primary' | undefined
  pending?: boolean | undefined
  confirmDisabled?: boolean | undefined
  onConfirm: () => void | Promise<void>
  className?: string | undefined
}

export function ConfirmDialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  cancelLabel = 'Cancel',
  confirmLabel = 'Confirm',
  tone = 'danger',
  pending = false,
  confirmDisabled = false,
  onConfirm,
  className,
}: ConfirmDialogProps) {
  return (
    <SdkAlertDialog
      {...(open !== undefined ? { open } : {})}
      {...(defaultOpen !== undefined ? { defaultOpen } : {})}
      onOpenChange={(next) => onOpenChange?.(next)}
    >
      {trigger && <SdkAlertDialogTrigger render={<span className="inline-flex" />}>{trigger}</SdkAlertDialogTrigger>}
      <AlertDialogBackdrop />
      <AlertDialogContent className={className}>
        <AlertDialogTitle>{title}</AlertDialogTitle>
        {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
        {children && <div className="mt-4">{children}</div>}
        <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <SdkAlertDialogClose
            disabled={pending}
            className="inline-flex min-h-9 cursor-pointer items-center justify-center rounded-lg border border-transparent bg-surface-raised px-3.5 text-[13px] font-medium tracking-[-0.01em] text-ink shadow-control transition-[background-color,box-shadow,scale] duration-200 ease-(--poetic-ease) hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {cancelLabel}
          </SdkAlertDialogClose>
          <SdkAlertDialogClose
            value="confirm"
            disabled={pending || confirmDisabled}
            action={() => onConfirm()}
            className={cn(
              'inline-flex min-h-9 cursor-pointer items-center justify-center rounded-lg border border-transparent px-3.5 text-[13px] font-medium tracking-[-0.01em] shadow-primary transition-[background-color,box-shadow,scale] duration-200 ease-(--poetic-ease) enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-50',
              tone === 'danger'
                ? 'bg-danger-solid text-danger-fg hover:bg-danger-hover'
                : 'bg-primary text-primary-fg hover:bg-primary-hover',
            )}
          >
            {confirmLabel}
          </SdkAlertDialogClose>
        </div>
      </AlertDialogContent>
    </SdkAlertDialog>
  )
}
