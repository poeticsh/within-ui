'use client'

import type { FormEvent, ReactNode } from 'react'
import { useState } from 'react'
import { Button } from '../components/button'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '../components/dialog'
import { Icon } from '../components/icon'
import { cn } from '../lib/cn'
import type { BlockBackdrop } from './helpers'
import { BackdropFrame } from './primitives'

export interface DownloadModalProps {
  open?: boolean | undefined
  defaultOpen?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
  trigger?: ReactNode | undefined
  backdrop?: BlockBackdrop | undefined
  imageSrc?: string | undefined
  backdropNode?: ReactNode | undefined
  appIcon?: ReactNode | undefined
  lead: string
  description: string
  emailPlaceholder?: string | undefined
  finePrint?: ReactNode | undefined
  primaryLabel?: string | undefined
  skipLabel?: string | undefined
  onDownload?: ((email?: string) => void | Promise<void>) | undefined
  onSkip?: (() => void | Promise<void>) | undefined
  className?: string | undefined
}

export function DownloadModal({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  backdrop = 'harbor',
  imageSrc,
  backdropNode,
  appIcon,
  lead,
  description,
  emailPlaceholder = 'you@example.com',
  finePrint,
  primaryLabel = 'Download',
  skipLabel = 'Download without email',
  onDownload,
  onSkip,
  className,
}: DownloadModalProps) {
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    try {
      await onDownload?.(email.trim() || undefined)
    } finally {
      setBusy(false)
    }
  }

  const handleSkip = async () => {
    if (busy) return
    setBusy(true)
    try {
      await (onSkip ? onSkip() : onDownload?.(undefined))
    } finally {
      setBusy(false)
    }
  }

  const dialogProps = {
    ...(open !== undefined ? { open } : {}),
    ...(defaultOpen !== undefined ? { defaultOpen } : {}),
    ...(onOpenChange !== undefined ? { onOpenChange } : {}),
  }

  return (
    <Dialog {...dialogProps}>
      {trigger && <DialogTrigger render={trigger as never} />}
      <DialogBackdrop className="bg-canvas/65 backdrop-blur-[14px] backdrop-saturate-125" />
      <DialogContent
        style={{ borderRadius: 30, overflow: 'visible' }}
        className={cn(
          'w-[min(calc(100vw-6rem),440px)] max-h-none border border-border/70 bg-well p-3 shadow-overlay',
          className,
        )}
      >
        <DialogClose
          aria-label="Close download dialog"
          style={{ right: -48, top: 0 }}
          className="absolute z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink shadow-[0_6px_20px_-8px_rgba(0,0,0,0.3)] transition-[background-color,scale] duration-150 hover:bg-well active:scale-(--poetic-press-scale)"
        >
          <Icon name="close" size={15} />
        </DialogClose>

        <BackdropFrame
          backdrop={backdrop}
          imageSrc={imageSrc}
          backdropNode={backdropNode}
          padding="none"
          rounded="xl"
          className="h-[152px] w-full border-0"
          contentClassName="flex h-full items-center justify-center"
        >
          {appIcon && (
            <div className="flex h-[68px] w-[68px] items-center justify-center rounded-[18px] bg-white text-[#141413] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.38)]">
              {appIcon}
            </div>
          )}
        </BackdropFrame>

        <div className="mt-5 space-y-4 px-2.5 pb-2">
          <DialogTitle className="text-[14.5px] leading-[1.48] font-normal tracking-[-0.01em] text-ink-muted">
            <strong className="font-semibold text-ink">{lead}</strong> {description}
          </DialogTitle>
          <DialogDescription className="sr-only">{description}</DialogDescription>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={emailPlaceholder}
              aria-label="Email address"
              className="h-[46px] w-full rounded-full border border-transparent bg-surface px-4 text-[14.5px] text-ink placeholder:text-ink-subtle transition-shadow focus:outline-none focus:ring-2 focus:ring-ink"
            />

            {finePrint && (
              <p className="px-1 text-[12px] leading-[1.5] text-ink-subtle">{finePrint}</p>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={busy}
                className="h-[46px] w-full rounded-full text-[14.5px]"
              >
                {primaryLabel}
              </Button>
              {skipLabel && (
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  disabled={busy}
                  onClick={handleSkip}
                  className="h-[46px] w-full rounded-full bg-surface text-[14.5px] text-ink hover:bg-surface-subtle"
                >
                  {skipLabel}
                </Button>
              )}
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
