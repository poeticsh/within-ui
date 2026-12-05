'use client'

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '../lib/cn'

export interface TopBarProps extends Omit<HTMLAttributes<HTMLElement>, 'className'> {
  /** Enable progressive feathered backdrop blur behind the bar. Default: true. */
  blur?: boolean | undefined
  /** Sticky positioning at top of scroll container. Default: true. */
  sticky?: boolean | undefined
  /** Whether the page has scrolled into compact/alternate mode. Sets data-scrolled="". */
  scrolled?: boolean | undefined
  /** Optional alternate content shown when `scrolled` is true, cross-fading smoothly with `children`. */
  scrolledContent?: ReactNode | undefined
  /** Optional className for the inner content row. */
  contentClassName?: string | undefined
  className?: string | undefined
}

const SOFT_BLUR_MASK = 'linear-gradient(to bottom, black 0%, black 65%, transparent 100%)'
const STRONG_BLUR_MASK = 'linear-gradient(to bottom, black 0%, black 42%, transparent 82%)'
const CANVAS_FADE =
  'linear-gradient(to bottom, color-mix(in oklch, var(--poetic-canvas) 92%, transparent) 0%, color-mix(in oklch, var(--poetic-canvas) 74%, transparent) 52%, transparent 100%)'

const ROW_BASE = 'flex min-h-15 items-center gap-2.5 px-7 pt-3.5 pb-2'
const LAYER_TRANSITION =
  'transition-[opacity,transform] duration-200 ease-(--poetic-ease) motion-reduce:transition-none'

export const TopBar = forwardRef<HTMLElement, TopBarProps>(function TopBar(
  {
    blur = true,
    sticky = true,
    scrolled = false,
    scrolledContent,
    contentClassName,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <header
      ref={ref}
      data-slot="top-bar"
      data-scrolled={scrolled ? '' : undefined}
      className={cn('relative z-30 w-full shrink-0', sticky && 'sticky top-0', className)}
      {...props}
    >
      {blur && (
        <div
          data-slot="top-bar-backdrop"
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-0 -bottom-6 z-0 overflow-hidden"
        >
          <div
            className="absolute inset-0 backdrop-blur-[6px]"
            style={{ maskImage: SOFT_BLUR_MASK, WebkitMaskImage: SOFT_BLUR_MASK }}
          />
          <div
            className="absolute inset-0 backdrop-blur-[14px]"
            style={{ maskImage: STRONG_BLUR_MASK, WebkitMaskImage: STRONG_BLUR_MASK }}
          />
          <div
            className="absolute inset-0"
            style={{ background: CANVAS_FADE }}
          />
        </div>
      )}

      {scrolledContent === undefined ? (
        <div className={cn('relative z-10', ROW_BASE, contentClassName)}>{children}</div>
      ) : (
        <div className="relative z-10 grid [&>*]:col-start-1 [&>*]:row-start-1">
          <div
            data-slot="top-bar-default"
            aria-hidden={scrolled || undefined}
            inert={scrolled || undefined}
            className={cn(
              ROW_BASE,
              LAYER_TRANSITION,
              scrolled ? 'pointer-events-none opacity-0 -translate-y-1' : 'opacity-100 translate-y-0',
              contentClassName,
            )}
          >
            {children}
          </div>
          <div
            data-slot="top-bar-scrolled"
            aria-hidden={!scrolled || undefined}
            inert={!scrolled || undefined}
            className={cn(
              ROW_BASE,
              LAYER_TRANSITION,
              scrolled ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-1',
              contentClassName,
            )}
          >
            {scrolledContent}
          </div>
        </div>
      )}
    </header>
  )
})
