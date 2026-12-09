'use client'

import type { ReactNode } from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '../components/icon'
import { Kbd } from '../components/kbd'
import { cn } from '../lib/cn'
import { clampCarouselIndex, type BlockBackdrop } from './helpers'
import { BackdropFrame, BlockSection } from './primitives'

export interface FeatureCarouselItem {
  id: string
  title: string
  icon?: ReactNode | undefined
  backdrop?: BlockBackdrop | undefined
  imageSrc?: string | undefined
  backdropNode?: ReactNode | undefined
  bleed?: boolean | undefined
  visual: ReactNode
  captionLead: string
  captionBody?: string | undefined
  shortcut?: string | undefined
}

export interface FeatureCarouselProps {
  id?: string | undefined
  kicker?: ReactNode | undefined
  title: ReactNode
  subtitle?: ReactNode | undefined
  items: readonly FeatureCarouselItem[]
  showCounter?: boolean | undefined
  surface?: 'canvas' | 'well' | 'subtle' | undefined
  className?: string | undefined
}

const DEFAULT_CARD_BACKDROPS: readonly BlockBackdrop[] = [
  'harbor',
  'canyon',
  'twilight',
  'meadow',
  'coast',
  'gallery',
]

export function FeatureCarousel({
  id,
  kicker,
  title,
  subtitle,
  items,
  showCounter = true,
  surface = 'canvas',
  className,
}: FeatureCarouselProps) {
  const railRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(items.length > 1)

  const syncScrollState = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth)
    setCanPrev(rail.scrollLeft > 8)
    setCanNext(rail.scrollLeft < maxScroll - 8)
    const firstCard = rail.firstElementChild as HTMLElement | null
    if (firstCard && firstCard.offsetWidth > 0) {
      const step = firstCard.offsetWidth + 16
      const idx = clampCarouselIndex(Math.round(rail.scrollLeft / step), 0, items.length)
      setActiveIndex(idx)
    }
  }, [items.length])

  useEffect(() => {
    syncScrollState()
    const rail = railRef.current
    if (!rail) return
    const onResize = () => syncScrollState()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [syncScrollState])

  const scrollByCards = useCallback(
    (delta: number) => {
      const rail = railRef.current
      if (!rail) return
      const nextIdx = clampCarouselIndex(activeIndex, delta, items.length)
      const target = rail.children.item(nextIdx) as HTMLElement | null
      if (target) {
        rail.scrollTo({
          left: target.offsetLeft - rail.offsetLeft,
          behavior: 'smooth',
        })
        setActiveIndex(nextIdx)
      }
    },
    [activeIndex, items.length],
  )

  return (
    <BlockSection
      id={id}
      kicker={kicker}
      title={title}
      titleSize="feature"
      subtitle={subtitle}
      surface={surface}
      className={className}
      headerEnd={
        items.length > 1 ? (
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous feature"
              disabled={!canPrev}
              onClick={() => scrollByCards(-1)}
              className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-well text-ink transition-[background-color,opacity,transform] duration-200 hover:bg-well-strong active:scale-[0.94] disabled:cursor-default disabled:opacity-35"
            >
              <Icon name="chevron-left" size={16} />
            </button>
            <button
              type="button"
              aria-label="Next feature"
              disabled={!canNext}
              onClick={() => scrollByCards(1)}
              className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-well text-ink transition-[background-color,opacity,transform] duration-200 hover:bg-well-strong active:scale-[0.94] disabled:cursor-default disabled:opacity-35"
            >
              <Icon name="forward-chevron" size={16} />
            </button>
          </div>
        ) : undefined
      }
    >
      <div
        ref={railRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={typeof title === 'string' ? title : 'Feature showcase'}
        onScroll={syncScrollState}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            scrollByCards(1)
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault()
            scrollByCards(-1)
          }
        }}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, idx) => {
          const backdrop = item.backdrop ?? DEFAULT_CARD_BACKDROPS[idx % DEFAULT_CARD_BACKDROPS.length]
          return (
            <article
              key={item.id}
              className="flex w-[min(86vw,330px)] shrink-0 snap-start flex-col"
            >
              <BackdropFrame
                backdrop={backdrop}
                imageSrc={item.imageSrc}
                backdropNode={item.backdropNode}
                padding="none"
                rounded="xl"
                className="h-[410px] w-full"
                contentClassName="relative h-full w-full"
              >
                <span className="absolute top-[14px] left-[14px] z-20 inline-flex h-[28px] items-center gap-[6px] rounded-full bg-white/92 pr-[5px] pl-[9px] text-[12px] font-medium tracking-[-0.01em] text-[#0b0b0b] backdrop-blur-[10px]">
                  {item.icon && <span className="inline-flex shrink-0 text-[#0b0b0b]">{item.icon}</span>}
                  <span>{item.title}</span>
                  {showCounter && (
                    <b className="poetic-data ml-0.5 rounded-full bg-black/[0.06] px-[7px] py-[1px] text-[11px] font-medium text-black/52">
                      {idx + 1}/{items.length}
                    </b>
                  )}
                </span>

                <div
                  className={cn(
                    'absolute flex',
                    item.bleed
                      ? 'top-[62px] right-0 bottom-0 left-[26px] items-stretch'
                      : 'inset-x-[18px] top-[62px] bottom-[18px] items-end',
                  )}
                >
                  {item.visual}
                </div>
              </BackdropFrame>

              <p className="mt-[14px] px-0.5 text-[13px] leading-[1.45] text-ink-muted">
                <strong className="font-medium text-ink">{item.captionLead}</strong>
                {item.captionBody ? ` ${item.captionBody}` : null}
                {item.shortcut && (
                  <>
                    {' '}
                    <Kbd className="align-baseline">{item.shortcut}</Kbd>
                  </>
                )}
              </p>
            </article>
          )
        })}
      </div>
    </BlockSection>
  )
}
