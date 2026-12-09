'use client'

import type { ReactNode } from 'react'
import { useState } from 'react'
import { Badge } from '../components/badge'
import { Icon } from '../components/icon'
import { cn } from '../lib/cn'

export interface SiteNavLink {
  label: string
  href: string
  badge?: string | undefined
  external?: boolean | undefined
  onClick?: (() => void) | undefined
}

export interface SiteNavProps {
  brand: ReactNode
  brandHref?: string | undefined
  brandLabel?: string | undefined
  links?: readonly SiteNavLink[] | undefined
  action?: ReactNode | undefined
  sticky?: boolean | undefined
  bordered?: boolean | undefined
  className?: string | undefined
}

export function SiteNav({
  brand,
  brandHref = '#top',
  brandLabel = 'Home',
  links = [],
  action,
  sticky = true,
  bordered = true,
  className,
}: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className={cn(
        'z-40 w-full bg-canvas/85 backdrop-blur-md transition-colors',
        sticky && 'sticky top-0',
        bordered && 'border-b border-border',
        className,
      )}
    >
      <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href={brandHref}
          aria-label={brandLabel}
          className="inline-flex shrink-0 items-center gap-2.5 text-[14.5px] font-semibold tracking-[-0.015em] text-ink"
        >
          {brand}
        </a>

        {links.length > 0 && (
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {links.map((link) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer noopener' : undefined}
                onClick={link.onClick}
                className="inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[13.5px] font-medium text-ink-muted transition-colors duration-150 hover:bg-well hover:text-ink"
              >
                <span>{link.label}</span>
                {link.badge && (
                  <Badge size="sm" tone="neutral" className="px-1.5 py-0 text-[10.5px]">
                    {link.badge}
                  </Badge>
                )}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {action}
          {links.length > 0 && (
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] border border-border bg-surface text-ink-muted transition-colors hover:bg-well hover:text-ink md:hidden"
            >
              <Icon name={menuOpen ? 'close' : 'more'} size={15} />
            </button>
          )}
        </div>
      </div>

      {menuOpen && links.length > 0 && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-canvas px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={`${link.label}-${link.href}`}>
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer noopener' : undefined}
                  onClick={() => {
                    setMenuOpen(false)
                    link.onClick?.()
                  }}
                  className="flex items-center justify-between rounded-[9px] px-3 py-2 text-[14px] font-medium text-ink-muted transition-colors hover:bg-well hover:text-ink"
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <Badge size="sm" tone="neutral">
                      {link.badge}
                    </Badge>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
