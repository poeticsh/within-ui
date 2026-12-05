'use client'

import {
  Switch as SdkSwitch,
  SwitchThumb as SdkSwitchThumb,
} from '@ui-sdk/react/switch'
import { useCallback, useState } from 'react'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'
import { fillStyle } from '../lib/dither/style'

const trackDither = fillStyle('gradient', {
  color: 'currentColor',
  cell: 1,
  length: 18,
  from: 0.5,
  to: 0,
})
const thumbMotionProperties = ['translate', 'transform', 'width']

export interface SwitchProps
  extends Omit<ComponentProps<typeof SdkSwitch>, 'className' | 'children'> {
  className?: string | undefined
}

export function Switch({ className, ...props }: SwitchProps) {
  const [thumbMoving, setThumbMoving] = useState(false)

  const trackThumbMotion = useCallback((thumb: HTMLSpanElement | null) => {
    if (!thumb) return

    const sync = (event: TransitionEvent) => {
      if (event.target !== thumb || event.pseudoElement ||
          !thumbMotionProperties.includes(event.propertyName)) return

      setThumbMoving(thumb.getAnimations().some(
        (animation) => 'transitionProperty' in animation &&
          typeof animation.transitionProperty === 'string' &&
          thumbMotionProperties.includes(animation.transitionProperty) &&
          animation.playState === 'running',
      ))
    }

    const events = ['transitionstart', 'transitionend', 'transitioncancel'] as const
    for (const event of events) thumb.addEventListener(event, sync)
    return () => {
      for (const event of events) thumb.removeEventListener(event, sync)
    }
  }, [])

  return (
    <SdkSwitch
      className={cn(
        'group relative inline-flex h-6 w-10.5 shrink-0 cursor-pointer items-center rounded-[7.5px] border border-transparent bg-well p-0.5 shadow-well transition-[background-color,border-color,box-shadow] duration-300 ease-(--poetic-ease) select-none data-checked:bg-primary data-checked:shadow-well-checked data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-px rounded-[inherit] text-ink opacity-0 group-data-checked:text-primary-fg forced-colors:hidden',
          thumbMoving && 'motion-safe:opacity-10 motion-safe:group-data-checked:opacity-20',
        )}
        style={trackDither}
      />
      <SwitchThumb className="relative" ref={trackThumbMotion} />
    </SdkSwitch>
  )
}

export interface SwitchThumbProps
  extends Omit<ComponentProps<typeof SdkSwitchThumb>, 'className'> {
  className?: string | undefined
}

export function SwitchThumb({ className, ...props }: SwitchThumbProps) {
  return (
    <SdkSwitchThumb
      className={cn(
        'pointer-events-none block h-4.5 w-4.5 rounded-[4.5px] bg-surface shadow-thumb group-data-checked:translate-x-4.5 group-data-checked:bg-primary-fg group-data-checked:shadow-thumb-checked group-enabled:group-active:w-[21px] group-enabled:group-data-checked:group-active:translate-x-[15px] motion-reduce:group-active:w-4.5 motion-reduce:group-data-checked:group-active:translate-x-4.5',
        className,
      )}
      {...props}
    />
  )
}
