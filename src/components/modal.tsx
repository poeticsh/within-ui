'use client'

import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Dialog, DialogBackdrop, DialogContent, DialogTitle } from './dialog'
import { Icon } from './icon'
import { IconButton } from './icon-button'

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl'

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'w-[min(92vw,25rem)]',
  md: 'w-[min(92vw,32rem)]',
  lg: 'w-[min(94vw,44rem)]',
  xl: 'w-[min(96vw,58rem)]',
}

export interface ModalProps {
  open?: boolean | undefined
  onClose: () => void
  title?: ReactNode | undefined
  titleIcon?: ReactNode | undefined
  headerRight?: ReactNode | undefined
  footer?: ReactNode | undefined
  size?: ModalSize | undefined
  testId?: string | undefined
  closeTestId?: string | undefined
  className?: string | undefined
  bodyClassName?: string | undefined
  backdropClassName?: string | undefined
  children: ReactNode
}

export function Modal({
  open = true,
  onClose,
  title,
  titleIcon,
  headerRight,
  footer,
  size = 'md',
  testId,
  closeTestId,
  className,
  bodyClassName,
  backdropClassName,
  children,
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) onClose() }}>
      <DialogBackdrop
        data-testid="sheet-backdrop"
        tabIndex={-1}
        className={cn('z-100', backdropClassName)}
      />
      <DialogContent
        data-testid={testId}
        className={cn('z-101 flex max-h-[86vh] flex-col overflow-hidden p-0', SIZE_CLASSES[size], className)}
      >
        {title !== undefined && (
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-4 py-2.5">
            <DialogTitle className="flex min-w-0 items-center gap-2 text-[14.5px] font-semibold">
              {titleIcon}
              <span className="truncate">{title}</span>
            </DialogTitle>
            <div className="flex shrink-0 items-center gap-1.5">
              {headerRight}
              <IconButton
                type="button"
                aria-label="Close"
                data-testid={closeTestId}
                variant="outline"
                shape="round"
                className="-mr-1 text-ink-muted hover:text-ink"
                onClick={onClose}
              >
                <Icon name="close" size={15} />
              </IconButton>
            </div>
          </div>
        )}
        <div className={cn('flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-3.5', bodyClassName)}>
          {children}
        </div>
        {footer && (
          <div className="flex shrink-0 items-center justify-end gap-2 border-t border-border px-4 py-2.5">
            {footer}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
