'use client'

import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

export interface SiteFooterLink {
  label: string
  href: string
  external?: boolean | undefined
}

export interface SiteFooterColumn {
  heading: string
  links: readonly SiteFooterLink[]
}

export interface SiteFooterProps {
  brand?: ReactNode | undefined
  tagline?: ReactNode | undefined
  meta?: ReactNode | undefined
  actions?: ReactNode | undefined
  columns?: readonly SiteFooterColumn[] | undefined
  copyright?: ReactNode | undefined
  bottomEnd?: ReactNode | undefined
  className?: string | undefined
}

export function SiteFooter({
  brand,
  tagline,
  meta,
  actions,
  columns = [],
  copyright,
  bottomEnd,
  className,
}: SiteFooterProps) {
  return (
    <footer className={cn('w-full border-t border-border bg-canvas', className)}>
      <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            {brand && <div className="text-ink">{brand}</div>}
            {tagline && (
              <p className="max-w-sm text-[15px] leading-[1.6] text-ink-muted">{tagline}</p>
            )}
            {meta && <p className="poetic-data text-[12.5px] text-ink-subtle">{meta}</p>}
            {actions && <div className="mt-1 flex flex-wrap items-center gap-2.5">{actions}</div>}
          </div>

          {columns.length > 0 && (
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              {columns.map((col) => (
                <div key={col.heading} className="space-y-3">
                  <h3 className="text-[12.5px] font-semibold tracking-[-0.01em] text-ink">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2 text-[13.5px]">
                    {col.links.map((link) => (
                      <li key={`${col.heading}-${link.label}`}>
                        <a
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noreferrer noopener' : undefined}
                          className="text-ink-muted transition-colors hover:text-ink"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {(copyright || bottomEnd) && (
          <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-[12.5px] text-ink-subtle sm:flex-row sm:items-center">
            <div>{copyright}</div>
            <div>{bottomEnd}</div>
          </div>
        )}
      </div>
    </footer>
  )
}
