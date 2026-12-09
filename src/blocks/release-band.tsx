'use client'

import type { ReactNode } from 'react'
import { Icon } from '../components/icon'
import { BlockSection } from './primitives'

export interface ReleaseEntry {
  version: string
  date: string
  title: string
  added?: number | undefined
  fixed?: number | undefined
  summary?: string | undefined
  href?: string | undefined
}

export interface ReleaseBandProps {
  id?: string | undefined
  kicker?: ReactNode | undefined
  title: ReactNode
  body: ReactNode
  actions?: ReactNode | undefined
  releasesTitle?: string | undefined
  releases: readonly ReleaseEntry[]
  surface?: 'canvas' | 'well' | 'subtle' | undefined
  className?: string | undefined
}

export function ReleaseBand({
  id,
  kicker,
  title,
  body,
  actions,
  releasesTitle = 'Latest releases',
  releases,
  surface = 'canvas',
  className,
}: ReleaseBandProps) {
  return (
    <BlockSection id={id} surface={surface} className={className}>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[72px]">
        <div className="flex flex-col items-start">
          {kicker && <span className="poetic-kicker">{kicker}</span>}
          <h2 className="poetic-editorial mt-[18px] max-w-[440px] text-[26px] leading-[1.15] tracking-[-0.026em] text-ink sm:text-[32px]">
            {title}
          </h2>
          <div className="mt-4 max-w-[420px] text-[15px] leading-[1.6] text-ink-muted">{body}</div>
          {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>

        <div className="pt-1.5">
          <p className="mb-3.5 text-[12.5px] font-medium text-ink-muted">{releasesTitle}</p>

          <ol className="grid gap-1">
            {releases.map((rel) => {
              const counts = [
                rel.added !== undefined ? `${rel.added} new` : null,
                rel.fixed !== undefined ? `${rel.fixed} fixed` : null,
              ]
                .filter(Boolean)
                .join(' · ')

              const row = (
                <div className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-x-3.5 gap-y-0.5 py-3 text-[13.5px] transition-colors sm:grid-cols-[56px_54px_minmax(0,1fr)_auto]">
                  <span className="poetic-data font-medium text-ink">{rel.version}</span>
                  <span className="poetic-data col-start-2 row-start-2 text-[12.5px] whitespace-nowrap text-ink-muted sm:col-start-auto sm:row-start-auto">
                    {rel.date}
                  </span>
                  <span className="min-w-0 truncate text-ink">{rel.title}</span>
                  {(counts || rel.href) && (
                    <span className="poetic-data hidden items-center gap-1.5 text-[12.5px] whitespace-nowrap text-ink-muted sm:inline-flex">
                      {counts && <span>{counts}</span>}
                      {rel.href && <Icon name="forward-chevron" size={12} className="text-ink-subtle" />}
                    </span>
                  )}
                </div>
              )

              return (
                <li key={rel.version} className="border-b border-border/55 last:border-b-0">
                  {rel.href ? (
                    <a href={rel.href} className="block rounded-[8px] transition-colors hover:bg-well/50">
                      {row}
                    </a>
                  ) : (
                    row
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </BlockSection>
  )
}
