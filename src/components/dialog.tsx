'use client'

import {
  Dialog as SdkDialog,
  DialogBackdrop as SdkDialogBackdrop,
  DialogClose as SdkDialogClose,
  DialogContent as SdkDialogContent,
  DialogDescription as SdkDialogDescription,
  DialogShortcut as SdkDialogShortcut,
  DialogTitle as SdkDialogTitle,
  DialogTrigger as SdkDialogTrigger,
} from '@ui-sdk/react/dialog'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'

export {
  SdkDialog as Dialog,
  SdkDialogClose as DialogClose,
  SdkDialogShortcut as DialogShortcut,
  SdkDialogTrigger as DialogTrigger,
}

export interface DialogBackdropProps
  extends Omit<ComponentProps<typeof SdkDialogBackdrop>, 'className'> {
  className?: string | undefined
}

export function DialogBackdrop({ className, ...props }: DialogBackdropProps) {
  return (
    <SdkDialogBackdrop
      className={cn('fixed inset-0 bg-backdrop backdrop-blur-[8px]', className)}
      {...props}
    />
  )
}

export interface DialogContentProps
  extends Omit<ComponentProps<typeof SdkDialogContent>, 'className'> {
  className?: string | undefined
}

export function DialogContent({ className, ...props }: DialogContentProps) {
  return (
    <SdkDialogContent
      className={cn(
        'fixed top-1/2 left-1/2 max-h-[85vh] w-[min(92vw,32rem)] -translate-x-1/2 -translate-y-1/2 overscroll-contain overflow-y-auto rounded-[22px] border border-border bg-overlay p-7 text-ink shadow-overlay',
        className,
      )}
      {...props}
    />
  )
}

export interface DialogTitleProps
  extends Omit<ComponentProps<typeof SdkDialogTitle>, 'className'> {
  className?: string | undefined
}

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <SdkDialogTitle
      className={cn('text-[15px] font-semibold tracking-[-0.015em] text-ink', className)}
      {...props}
    />
  )
}

export interface DialogDescriptionProps
  extends Omit<ComponentProps<typeof SdkDialogDescription>, 'className'> {
  className?: string | undefined
}

export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <SdkDialogDescription
      className={cn('mt-1.5 text-[13px] leading-relaxed text-ink-muted', className)}
      {...props}
    />
  )
}
