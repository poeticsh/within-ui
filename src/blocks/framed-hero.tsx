'use client'

import type { ReactNode } from 'react'
import { Icon } from '../components/icon'
import { cn } from '../lib/cn'
import type { BlockBackdrop } from './helpers'
import { BackdropFrame } from './primitives'

export interface HeroAnnouncement {
  badge?: string | undefined
  label: string
  href?: string | undefined
  onClick?: (() => void) | undefined
}

export interface FramedHeroProps {
  id?: string | undefined
  announcement?: HeroAnnouncement | undefined
  title: ReactNode
  subtitle?: ReactNode | undefined
  actions?: ReactNode | undefined
  meta?: ReactNode | undefined
  backdrop?: BlockBackdrop | undefined
  imageSrc?: string | undefined
  imageAlt?: string | undefined
  backdropNode?: ReactNode | undefined
  media?: ReactNode | undefined
  align?: 'center' | 'start' | undefined
  className?: string | undefined
}

export function FramedHero({
  id,
  announcement,
  title,
  subtitle,
  actions,
  meta,
  backdrop = 'harbor',
  imageSrc,
  imageAlt,
  backdropNode,
  media,
  align = 'center',
  className,
}: FramedHeroProps) {
  const isCentered = align === 'center'

  const announcementClass =
    'group inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3 pl-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-border-strong hover:bg-well'

  const announcementInner = announcement ? (
    <>
      {announcement.badge && (
        <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold tracking-[-0.01em] text-primary-fg">
          {announcement.badge}
        </span>
      )}
      <span>{announcement.label}</span>
      <Icon
        name="forward-chevron"
        size={13}
        className="text-ink-subtle transition-transform duration-200 ease-(--poetic-ease) group-hover:translate-x-0.5"
      />
    </>
  ) : null

  return (
    <section id={id} className={cn('w-full bg-canvas pt-14 pb-16 sm:pt-22 sm:pb-24', className)}>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 sm:gap-12 sm:px-8">
        <div
          className={cn(
            'flex flex-col gap-5',
            isCentered ? 'mx-auto max-w-[44rem] items-center text-center' : 'max-w-[44rem] items-start text-left',
          )}
        >
          {announcement &&
            (announcement.href ? (
              <a href={announcement.href} onClick={announcement.onClick} className={announcementClass}>
                {announcementInner}
              </a>
            ) : (
              <button type="button" onClick={announcement.onClick} className={announcementClass}>
                {announcementInner}
              </button>
            ))}

          <h1 className="poetic-editorial text-[36px] leading-[1.06] tracking-[-0.032em] text-ink sm:text-[52px] lg:text-[58px]">
            {title}
          </h1>

          {subtitle && (
            <p className="max-w-[38rem] text-[16px] leading-[1.6] text-ink-muted sm:text-[18px]">
              {subtitle}
            </p>
          )}

          {actions && (
            <div
              className={cn(
                'mt-1 flex flex-wrap items-center gap-2.5',
                isCentered ? 'justify-center' : 'justify-start',
              )}
            >
              {actions}
            </div>
          )}

          {meta && (
            <p className="poetic-data text-[12.5px] text-ink-subtle">{meta}</p>
          )}
        </div>

        {media && (
          <BackdropFrame
            backdrop={backdrop}
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            backdropNode={backdropNode}
            padding="lg"
            rounded="2xl"
            className="w-full"
          >
            {media}
          </BackdropFrame>
        )}
      </div>
    </section>
  )
}
