'use client'

import {
  Avatar as SdkAvatar,
  AvatarFallback as SdkAvatarFallback,
  AvatarImage as SdkAvatarImage,
} from '@ui-sdk/react/avatar'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { DewLayers, type DewTone } from '../lib/dew'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg'

const AVATAR_SIZES: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
}

const DETERMINISTIC_TONES = [
  'bg-well text-ink',
  'bg-info-soft text-info-ink',
  'bg-success-soft text-success-ink',
  'bg-warning-soft text-warning-ink',
  'bg-danger-soft text-danger-ink',
] as const

const DETERMINISTIC_DEW_TONES: readonly DewTone[] = [
  'white',
  'info',
  'success',
  'warning',
  'danger',
]

export function avatarInitials(name?: string | undefined): string {
  if (!name) return '?'
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase()
  return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase()
}

function hashSeed(seed: string): number {
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0
  }
  return Math.abs(hash)
}

export function avatarToneClass(seed?: string | undefined): string {
  if (!seed) return DETERMINISTIC_TONES[0]
  return DETERMINISTIC_TONES[hashSeed(seed) % DETERMINISTIC_TONES.length]!
}

export interface AvatarProps
  extends Omit<ComponentProps<typeof SdkAvatar>, 'className' | 'children'> {
  src?: string | undefined
  alt?: string | undefined
  name?: string | undefined
  initials?: string | undefined
  size?: AvatarSize | undefined
  tone?: DewTone | undefined
  deterministicColor?: boolean | undefined
  className?: string | undefined
  children?: ReactNode | undefined
}

export function Avatar({
  src,
  alt,
  name,
  initials,
  size = 'sm',
  tone,
  deterministicColor = true,
  className,
  children,
  ...props
}: AvatarProps) {
  const label = alt ?? name ?? ''
  const resolvedInitials = initials ?? avatarInitials(name ?? alt)
  const seed = name ?? alt ?? initials
  const resolvedTone: DewTone =
    tone ?? (deterministicColor && seed ? DETERMINISTIC_DEW_TONES[hashSeed(seed) % DETERMINISTIC_DEW_TONES.length]! : 'white')

  return (
    <SdkAvatar
      data-dew-tone={resolvedTone}
      className={cn(
        'poetic-dew relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full select-none [--poetic-dew-drop:transparent]',
        AVATAR_SIZES[size],
        className,
      )}
      {...props}
    >
      <DewLayers />
      {children ?? (
        <>
          {src && <AvatarImage src={src} alt={label} />}
          <AvatarFallback className="poetic-dew-ink bg-transparent text-inherit">
            <span aria-hidden="true">{resolvedInitials}</span>
            {label && <span className="sr-only">{label}</span>}
          </AvatarFallback>
        </>
      )}
    </SdkAvatar>
  )
}

export interface AvatarImageProps
  extends Omit<ComponentProps<typeof SdkAvatarImage>, 'className'> {
  className?: string | undefined
}

export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <SdkAvatarImage
      className={cn('h-full w-full rounded-full object-cover', className)}
      {...props}
    />
  )
}

export interface AvatarFallbackProps
  extends Omit<ComponentProps<typeof SdkAvatarFallback>, 'className'> {
  className?: string | undefined
}

export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <SdkAvatarFallback
      className={cn(
        'inline-flex h-full w-full items-center justify-center rounded-full bg-well font-semibold leading-none tracking-[-0.01em] text-ink',
        className,
      )}
      {...props}
    />
  )
}
