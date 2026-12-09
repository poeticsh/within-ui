'use client'

import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Separator } from './separator'
import { Tabs, TabsList, TabsPanel, TabsTab, type TabsProps, type TabsTabProps } from './tabs'

export interface SettingsSidebarProps extends Omit<TabsProps, 'orientation'> {
  className?: string | undefined
}

export function SettingsSidebar({ className, ...props }: SettingsSidebarProps) {
  return <Tabs orientation="vertical" className={cn('w-full', className)} {...props} />
}

export interface SettingsSidebarNavProps extends HTMLAttributes<HTMLDivElement> {
  'aria-label': string
}

export function SettingsSidebarNav({
  'aria-label': ariaLabel,
  className,
  children,
  ...props
}: SettingsSidebarNavProps) {
  return (
    <div className={cn('w-56 shrink-0', className)} {...props}>
      <TabsList
        aria-label={ariaLabel}
        className="w-full data-[orientation=vertical]:rounded-[14px] data-[orientation=vertical]:border data-[orientation=vertical]:border-border data-[orientation=vertical]:bg-well/65 data-[orientation=vertical]:p-1.5"
      >
        {children}
      </TabsList>
    </div>
  )
}

export interface SettingsSidebarGroupProps extends HTMLAttributes<HTMLDivElement> {
  label?: ReactNode | undefined
  divided?: boolean | undefined
}

export function SettingsSidebarGroup({
  label,
  divided = false,
  className,
  children,
  ...props
}: SettingsSidebarGroupProps) {
  return (
    <div className={cn('flex flex-col gap-0.5', className)} {...props}>
      {divided && <Separator className="my-2" />}
      {label && (
        <div className="px-2.5 pt-1.5 pb-1 text-[11px] font-medium text-ink-subtle select-none">
          {label}
        </div>
      )}
      {children}
    </div>
  )
}

export interface SettingsSidebarItemProps extends Omit<TabsTabProps, 'children'> {
  icon?: ReactNode | undefined
  trailing?: ReactNode | undefined
  children?: ReactNode | undefined
}

export function SettingsSidebarItem({
  icon,
  trailing,
  className,
  children,
  ...props
}: SettingsSidebarItemProps) {
  return (
    <TabsTab className={cn('group justify-between', className)} {...props}>
      <span className="flex min-w-0 items-center gap-2 truncate">
        {icon && (
          <span
            aria-hidden="true"
            className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-ink-subtle group-data-selected:text-ink"
          >
            {icon}
          </span>
        )}
        <span className="truncate">{children}</span>
      </span>
      {trailing && <span className="ml-auto shrink-0">{trailing}</span>}
    </TabsTab>
  )
}

export { TabsPanel as SettingsSidebarPanel }
