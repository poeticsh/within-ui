'use client'

import {
  Switch as SdkSwitch,
  SwitchThumb as SdkSwitchThumb,
} from '@ui-sdk/react/switch'
import type { ComponentProps } from 'react'
import { cn } from '../lib/cn'
import type { DewTone } from '../lib/dew'

export type SwitchTone = Exclude<DewTone, 'white'>

const FILL_TONE: Record<SwitchTone, string> = {
  accent: 'bg-accent',
  success: 'bg-success-solid',
  info: 'bg-info-solid',
  danger: 'bg-danger-solid',
  warning: 'bg-warning-solid',
}

export interface SwitchProps
  extends Omit<ComponentProps<typeof SdkSwitch>, 'className' | 'children'> {
  tone?: SwitchTone | undefined
  className?: string | undefined
}

export function Switch({ tone = 'accent', className, ...props }: SwitchProps) {
  return (
    <SdkSwitch
      className={cn(
        'group relative inline-flex h-[24px] w-[42px] shrink-0 cursor-pointer items-center rounded-full border border-border bg-well p-[2px] transition-[border-color] duration-150 select-none data-checked:border-transparent data-disabled:cursor-not-allowed data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn('poetic-switch-fill pointer-events-none absolute -inset-px rounded-full', FILL_TONE[tone])}
      />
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
      className={cn(
        'pointer-events-none block h-[18px] w-[18px] rounded-full bg-[oklch(0.995_0.002_96)] shadow-thumb group-data-checked:translate-x-[18px] group-enabled:group-active:w-[22px] group-enabled:group-data-checked:group-active:translate-x-[14px] motion-reduce:group-active:w-[18px] motion-reduce:group-data-checked:group-active:translate-x-[18px]',
        className,
      )}
      {...props}
    />
  )
}
