'use client'

import {
  createInputController,
  Input as SdkInput,
  InputClear as SdkInputClear,
  InputGroup as SdkInputGroup,
} from '@ui-sdk/react/input'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Icon } from './icon'
import { Kbd } from './kbd'

export { createInputController }

export interface InputProps extends Omit<ComponentProps<typeof SdkInput>, 'className'> {
  className?: string | undefined
}

export function Input({ className, ...props }: InputProps) {
  return (
    <SdkInput
      className={cn(
        'poetic-dew-well w-full rounded-[10px] border border-transparent px-3.5 py-2 text-[13.5px] text-ink placeholder:text-ink-subtle transition-[background-color,box-shadow] duration-150 focus:bg-well-focus focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-disabled:cursor-not-allowed data-disabled:opacity-45',
        className,
      )}
      {...props}
    />
  )
}

export interface InputGroupProps extends Omit<ComponentProps<typeof SdkInputGroup>, 'className'> {
  className?: string | undefined
}

export function InputGroup({ className, ...props }: InputGroupProps) {
  return (
    <SdkInputGroup
      className={cn(
        'poetic-dew-well relative flex w-full items-center rounded-[10px] border border-transparent transition-[background-color,box-shadow] duration-150 focus-within:bg-well-focus has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus data-disabled:opacity-45',
        className,
      )}
      {...props}
    />
  )
}

export interface InputClearProps extends Omit<ComponentProps<typeof SdkInputClear>, 'className'> {
  className?: string | undefined
}

export function InputClear({ className, children, ...props }: InputClearProps) {
  return (
    <SdkInputClear
      className={cn(
        'inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface-raised hover:text-ink',
        className,
      )}
      {...props}
    >
      {children ?? <Icon name="close" size={14} />}
    </SdkInputClear>
  )
}

export interface SearchInputProps extends Omit<InputProps, 'type'> {
  shortcut?: ReactNode | undefined
  clearLabel?: string | undefined
  groupClassName?: string | undefined
}

export function SearchInput({
  shortcut,
  clearLabel = 'Clear search',
  groupClassName,
  className,
  ...props
}: SearchInputProps) {
  return (
    <InputGroup className={cn('px-3', groupClassName)}>
      <SdkInput
        type="search"
        className={cn(
          'w-full bg-transparent py-2 text-[13px] text-ink placeholder:text-ink-subtle focus:outline-none [&::-webkit-search-cancel-button]:hidden',
          className,
        )}
        {...props}
      />
      <div className="flex shrink-0 items-center gap-1.5 pl-2">
        <InputClear aria-label={clearLabel} />
        {shortcut && <Kbd className="pointer-events-none">{shortcut}</Kbd>}
      </div>
    </InputGroup>
  )
}
