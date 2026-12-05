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

export { createTabsController }

export interface TabsProps extends Omit<ComponentProps<typeof SdkTabs>, 'className'> {
  className?: string | undefined
}

export function Tabs({ className, ...props }: TabsProps) {
  return (
    <SdkTabs
      className={cn(
        'flex flex-col data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start data-[orientation=vertical]:gap-6',
        className,
      )}
      {...props}
    />
  )
}

export interface TabsListProps
  extends Omit<ComponentProps<typeof SdkTabsList>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}

interface HoverPillRect {
  top: number
  height: number
  visible: boolean
  instant: boolean
}

function isTabDisabled(tab: HTMLElement) {
  return (
    tab.hasAttribute('data-disabled') ||
    tab.getAttribute('aria-disabled') === 'true' ||
    tab.matches(':disabled')
  )
}

export function TabsList({
  className,
  children,
  ref: forwardedRef,
  onPointerOver,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: TabsListProps) {
  const listRef = useRef<HTMLDivElement | null>(null)
  const [hoverRect, setHoverRect] = useState<HoverPillRect>({
    top: 0,
    height: 0,
    visible: false,
    instant: true,
  })

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      listRef.current = node
      if (typeof forwardedRef === 'function') {
        forwardedRef(node)
      } else if (forwardedRef) {
        forwardedRef.current = node
      }
    },
    [forwardedRef],
  )

  const hideHover = useCallback(() => {
    setHoverRect((prev) => (prev.visible ? { ...prev, visible: false } : prev))
  }, [])

  const moveHoverTo = useCallback(
    (target: EventTarget | null) => {
      const list = listRef.current
      if (!list || list.getAttribute('data-orientation') !== 'vertical') return
      const tab = target instanceof HTMLElement ? target.closest<HTMLElement>('[role="tab"]') : null
      if (!tab || !list.contains(tab)) return
      if (isTabDisabled(tab)) {
        hideHover()
        return
      }
      let top: number
      let height: number
      if (tab.offsetHeight > 0) {
        top = 0
        let node: HTMLElement | null = tab
        while (node && node !== list) {
          top += node.offsetTop
          node = node.offsetParent as HTMLElement | null
        }
        if (node === list) {
          height = tab.offsetHeight
        } else {
          const listBox = list.getBoundingClientRect()
          const tabBox = tab.getBoundingClientRect()
          top = tabBox.top - listBox.top - list.clientTop + list.scrollTop
          height = tabBox.height
        }
      } else {
        const listBox = list.getBoundingClientRect()
        const tabBox = tab.getBoundingClientRect()
        top = tabBox.top - listBox.top - list.clientTop + list.scrollTop
        height = tabBox.height
      }
      setHoverRect((prev) =>
        prev.visible && prev.top === top && prev.height === height
          ? prev
          : { top, height, visible: true, instant: !prev.visible },
      )
    },
    [hideHover],
  )

  return (
    <SdkTabsList
      ref={setRef}
      onPointerOver={(e) => {
        moveHoverTo(e.target)
        onPointerOver?.(e)
      }}
      onPointerLeave={(e) => {
        hideHover()
        onPointerLeave?.(e)
      }}
      onFocus={(e) => {
        moveHoverTo(e.target)
        onFocus?.(e)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          hideHover()
        }
        onBlur?.(e)
      }}
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-well p-0.5 data-[orientation=vertical]:flex data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap data-[orientation=vertical]:items-stretch data-[orientation=vertical]:gap-0.5 data-[orientation=vertical]:rounded-none data-[orientation=vertical]:border-transparent data-[orientation=vertical]:bg-transparent data-[orientation=vertical]:p-0',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        data-tabs-hover-pill=""
        data-visible={hoverRect.visible ? '' : undefined}
        data-instant={hoverRect.instant ? '' : undefined}
        className="poetic-tabs-hover-pill pointer-events-none absolute inset-x-0 top-0 z-[-2] rounded-lg bg-well/55"
        style={{
          transform: `translateY(${hoverRect.top}px)`,
          height: `${hoverRect.height}px`,
          opacity: hoverRect.visible ? 1 : 0,
        }}
      />
      {children}
      <TabsIndicator />
    </SdkTabsList>
  )
}

export interface TabsIndicatorProps
  extends Omit<ComponentProps<typeof SdkTabsIndicator>, 'className'> {
  className?: string | undefined
}

export function TabsIndicator({ className, ...props }: TabsIndicatorProps) {
  return (
    <SdkTabsIndicator
      className={cn(
        'rounded-[6px] border border-transparent bg-surface-raised shadow-control data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:bg-well data-[orientation=vertical]:shadow-none',
        className,
      )}
      {...props}
    />
  )
}

export interface TabsTabProps extends Omit<ComponentProps<typeof SdkTabsTab>, 'className'> {
  className?: string | undefined
}

export function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <SdkTabsTab
      className={cn(
        'inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-[6px] px-3 text-[13px] font-medium tracking-[-0.01em] text-ink-muted transition-colors duration-150 select-none hover:text-ink data-selected:text-ink data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:px-2.5 data-disabled:cursor-not-allowed data-disabled:opacity-45',
        className,
      )}
      {...props}
    />
  )
}

export interface TabsPanelProps extends Omit<ComponentProps<typeof SdkTabsPanel>, 'className'> {
  className?: string | undefined
}

export function TabsPanel({ className, ...props }: TabsPanelProps) {
  return <SdkTabsPanel className={cn('outline-none', className)} {...props} />
}
