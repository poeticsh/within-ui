'use client'

import type { FormEvent, ReactNode } from 'react'
import { useState } from 'react'
import { Button } from '../components/button'
import { Icon } from '../components/icon'
import { cn } from '../lib/cn'
import type { BlockBackdrop } from './helpers'
import { BackdropFrame } from './primitives'

export interface SpotlightMetric {
  value: string
  delta?: string | undefined
  deltaTone?: 'success' | 'accent' | 'neutral' | undefined
  label?: string | undefined
}

export interface SpotlightWaitlist {
  placeholder?: string | undefined
  buttonLabel?: string | undefined
  successMessage?: string | undefined
  finePrint?: ReactNode | undefined
  onSubmit?: ((email: string) => void | Promise<void>) | undefined
}

export interface SpotlightSectionProps {
  id?: string | undefined
  kicker?: ReactNode | undefined
  title: ReactNode
  body: ReactNode
  link?: { label: string; href: string; onClick?: (() => void) | undefined } | undefined
  actions?: ReactNode | undefined
  waitlist?: SpotlightWaitlist | undefined
  mediaSide?: 'right' | 'left' | undefined
  backdrop?: BlockBackdrop | undefined
  imageSrc?: string | undefined
  backdropNode?: ReactNode | undefined
  media: ReactNode
  metric?: SpotlightMetric | undefined
  surface?: 'canvas' | 'well' | 'subtle' | undefined
  className?: string | undefined
}

const DELTA_TONE: Record<NonNullable<SpotlightMetric['deltaTone']>, string> = {
  success: 'bg-success-soft text-success-ink',
  accent: 'bg-accent-soft text-accent-ink',
  neutral: 'bg-well text-ink-muted',
}

export function SpotlightSection({
  id,
  kicker,
  title,
  body,
  link,
  actions,
  waitlist,
  mediaSide = 'right',
  backdrop = 'meadow',
  imageSrc,
  backdropNode,
  media,
  metric,
  surface = 'canvas',
  className,
}: SpotlightSectionProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || submitting) return
    setSubmitting(true)
    try {
      await waitlist?.onSubmit?.(trimmed)
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id={id}
      className={cn(
        'w-full scroll-mt-20 py-20 sm:py-28',
        surface === 'well' && 'bg-well',
        surface === 'subtle' && 'bg-surface-subtle',
        surface === 'canvas' && 'bg-canvas',
        className,
      )}
    >
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div
          className={cn(
            'flex flex-col items-start gap-4 lg:col-span-5',
            mediaSide === 'left' && 'lg:order-2',
          )}
        >
          {kicker && <span className="poetic-kicker">{kicker}</span>}
          <h2 className="poetic-editorial max-w-[420px] text-[26px] leading-[1.15] tracking-[-0.025em] text-ink sm:text-[32px]">
            {title}
          </h2>
          <div className="max-w-[420px] text-[15px] leading-[1.6] text-ink-muted">{body}</div>

          {waitlist && (
            <div className="mt-2 w-full max-w-md space-y-2.5">
              {submitted ? (
                <div className="flex items-center gap-2 rounded-[12px] border border-success-edge bg-success-soft px-3.5 py-2.5 text-[13.5px] font-medium text-success-ink">
                  <Icon name="checkmark" size={15} />
                  <span>{waitlist.successMessage ?? 'You’re on the list.'}</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={waitlist.placeholder ?? 'you@example.com'}
                    aria-label="Email address"
                    className="h-10 min-w-0 flex-1 rounded-full border border-border bg-surface px-4 text-[14px] text-ink placeholder:text-ink-subtle focus:border-border-strong focus:outline-none"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={submitting}
                    className="h-10 rounded-full px-5"
                  >
                    {waitlist.buttonLabel ?? 'Join beta'}
                  </Button>
                </form>
              )}
              {waitlist.finePrint && (
                <p className="text-[12px] leading-relaxed text-ink-subtle">{waitlist.finePrint}</p>
              )}
            </div>
          )}

          {actions && <div className="mt-2 flex flex-wrap items-center gap-2.5">{actions}</div>}

          {link && (
            <a
              href={link.href}
              onClick={link.onClick}
              className="group mt-1 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink transition-colors hover:text-accent-ink"
            >
              <span>{link.label}</span>
              <Icon
                name="forward-chevron"
                size={14}
                className="transition-transform duration-200 ease-(--poetic-ease) group-hover:translate-x-0.5"
              />
            </a>
          )}
        </div>

        <div className={cn('lg:col-span-7', mediaSide === 'left' && 'lg:order-1')}>
          <BackdropFrame
            backdrop={backdrop}
            imageSrc={imageSrc}
            backdropNode={backdropNode}
            padding="md"
            rounded="2xl"
            className="aspect-[4/3] w-full"
            contentClassName="flex h-full flex-col items-center justify-center gap-4"
          >
            <div className="w-[92%]">{media}</div>
            {metric && (
              <div className="inline-flex min-w-[220px] items-center justify-between gap-4 rounded-full bg-white/94 px-4 py-2 text-[#141413] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.35)] backdrop-blur-md">
                  <div className="flex items-baseline gap-2">
                    <span className="poetic-data text-[13.5px] font-semibold">{metric.value}</span>
                    {metric.label && (
                      <span className="text-[12px] text-[#141413]/55">{metric.label}</span>
                    )}
                  </div>
                  {metric.delta && (
                    <span
                      className={cn(
                        'poetic-data rounded-full px-2 py-0.5 text-[12px] font-semibold',
                        DELTA_TONE[metric.deltaTone ?? 'success'],
                      )}
                    >
                      {metric.delta}
                    </span>
                  )}
                </div>
              )}
          </BackdropFrame>
        </div>
      </div>
    </section>
  )
}
