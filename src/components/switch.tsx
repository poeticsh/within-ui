'use client'

import {
  Switch as SdkSwitch,
  SwitchThumb as SdkSwitchThumb,
} from '@ui-sdk/react/switch'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'
import { DewLayers, type DewTone } from '../lib/dew'

export type SwitchTone = Exclude<DewTone, 'white'>

export interface SwitchProps
  extends Omit<ComponentProps<typeof SdkSwitch>, 'className' | 'children'> {
  tone?: SwitchTone | undefined
  className?: string | undefined
}

export function Switch({ tone = 'accent', className, ...props }: SwitchProps) {
  return (
    <SdkSwitch
      className={cn(
        'poetic-dew-well group relative inline-flex h-[26px] w-[46px] shrink-0 cursor-pointer items-center rounded-full p-[3px] select-none data-disabled:cursor-not-allowed data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-dew-tone={tone}
        data-flush=""
        className="poetic-dew poetic-switch-fill pointer-events-none absolute inset-0 rounded-full"
      >
        <DewLayers />
      </span>
      <SwitchThumb className="relative" />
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
      data-dew-tone="white"
      className={cn(
        'poetic-dew pointer-events-none block h-5 w-5 rounded-full [--poetic-dew-drop:light-dark(oklch(0.2_0.03_265/0.22),oklch(0_0_0/0.65))] group-data-checked:translate-x-5 group-enabled:group-active:w-6 group-enabled:group-data-checked:group-active:translate-x-4 motion-reduce:group-active:w-5 motion-reduce:group-data-checked:group-active:translate-x-5',
        className,
      )}
      {...props}
    >
      <DewLayers />
    </SdkSwitchThumb>
  )
}
