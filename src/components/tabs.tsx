'use client'

import {
  createTabsController,
  Tabs as SdkTabs,
  TabsIndicator as SdkTabsIndicator,
  TabsList as SdkTabsList,
  TabsPanel as SdkTabsPanel,
  TabsTab as SdkTabsTab,
} from '@ui-sdk/react/tabs'
import { useCallback, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { DewLayers } from '../lib/dew'

export { createTabsController }

export interface TabsProps extends Omit<ComponentProps<typeof SdkTabs>, 'className'> { className?: string | undefined }
export function Tabs({ className, ...props }: TabsProps) {
  return <SdkTabs className={cn('flex flex-col data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start data-[orientation=vertical]:gap-6', className)} {...props} />
}

export interface TabsListProps extends Omit<ComponentProps<typeof SdkTabsList>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}
export function TabsList({ className, children, ref: fwdRef, onPointerOver, onPointerLeave, onFocus, onBlur, ...props }: TabsListProps) {
  const listRef = useRef<HTMLDivElement | null>(null)
  const [rect, setRect] = useState({ top: 0, height: 0, visible: false, instant: true })

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      listRef.current = node
      if (typeof fwdRef === 'function') fwdRef(node)
      else if (fwdRef) fwdRef.current = node
    },
    [fwdRef],
  )
  const hideHover = useCallback(() => setRect((p) => (p.visible ? { ...p, visible: false } : p)), [])

  const moveHoverTo = useCallback(
    (target: EventTarget | null) => {
      const list = listRef.current
      if (!list || list.getAttribute('data-orientation') !== 'vertical') return
      const tab = target instanceof HTMLElement ? target.closest<HTMLElement>('[role="tab"]') : null
      if (!tab || !list.contains(tab)) return
      if (tab.hasAttribute('data-disabled') || tab.getAttribute('aria-disabled') === 'true' || tab.matches(':disabled')) { hideHover(); return }
      let top = 0, height = tab.offsetHeight
      if (height > 0) {
        let n: HTMLElement | null = tab
        while (n && n !== list) { top += n.offsetTop; n = n.offsetParent as HTMLElement | null }
        if (n !== list) {
          const lb = list.getBoundingClientRect(), tb = tab.getBoundingClientRect()
          top = tb.top - lb.top - list.clientTop + list.scrollTop; height = tb.height
        }
      } else {
        const lb = list.getBoundingClientRect(), tb = tab.getBoundingClientRect()
        top = tb.top - lb.top - list.clientTop + list.scrollTop; height = tb.height
      }
      setRect((p) => (p.visible && p.top === top && p.height === height ? p : { top, height, visible: true, instant: !p.visible }))
    },
    [hideHover],
  )

  return (
    <SdkTabsList
      ref={setRef}
      onPointerOver={(e) => { moveHoverTo(e.target); onPointerOver?.(e) }}
      onPointerLeave={(e) => { hideHover(); onPointerLeave?.(e) }}
      onFocus={(e) => { moveHoverTo(e.target); onFocus?.(e) }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hideHover(); onBlur?.(e) }}
      className={cn(
        'poetic-dew-well inline-flex flex-wrap items-center gap-0.5 rounded-[12px] p-[3px] data-[orientation=vertical]:flex data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap data-[orientation=vertical]:items-stretch data-[orientation=vertical]:gap-0.5 data-[orientation=vertical]:rounded-none data-[orientation=vertical]:bg-transparent data-[orientation=vertical]:p-0 data-[orientation=vertical]:shadow-none',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        data-tabs-hover-pill=""
        data-visible={rect.visible ? '' : undefined}
        data-instant={rect.instant ? '' : undefined}
        className="poetic-tabs-hover-pill pointer-events-none absolute inset-x-0 top-0 z-[-2] rounded-[10px] bg-well/55"
        style={{ transform: `translateY(${rect.top}px)`, height: `${rect.height}px`, opacity: rect.visible ? 1 : 0 }}
      />
      {children}
      <TabsIndicator />
    </SdkTabsList>
  )
}

export interface TabsIndicatorProps extends Omit<ComponentProps<typeof SdkTabsIndicator>, 'className'> { className?: string | undefined }
export function TabsIndicator({ className, ...props }: TabsIndicatorProps) {
  return (
    <SdkTabsIndicator data-dew-tone="white" className={cn('poetic-dew rounded-[9px] [--poetic-dew-drop:light-dark(oklch(0.2_0.03_265/0.12),oklch(0_0_0/0.65))] data-[orientation=vertical]:rounded-[10px]', className)} {...props}>
      <DewLayers />
    </SdkTabsIndicator>
  )
}

export interface TabsTabProps extends Omit<ComponentProps<typeof SdkTabsTab>, 'className'> { className?: string | undefined }
export function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <SdkTabsTab
      className={cn('group inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-[9px] px-3 text-[13px] font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-selected:text-ink data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-[orientation=vertical]:rounded-[10px] data-[orientation=vertical]:px-2.5 data-disabled:cursor-not-allowed data-disabled:opacity-45', className)}
      {...props}
    />
  )
}

export interface TabsPanelProps extends Omit<ComponentProps<typeof SdkTabsPanel>, 'className'> { className?: string | undefined }
export function TabsPanel({ className, ...props }: TabsPanelProps) {
  return <SdkTabsPanel className={cn('outline-none', className)} {...props} />
}
