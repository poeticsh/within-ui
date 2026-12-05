'use client'

import {
  createResizableController,
  Resizable as SdkResizable,
  ResizableHandle as SdkResizableHandle,
  ResizablePanel as SdkResizablePanel,
  type ResizableSize,
} from '@ui-sdk/react/resizable'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../lib/cn'

export { createResizableController }

export interface SplitPaneProps extends Omit<ComponentProps<typeof SdkResizable>, 'className'> { className?: string | undefined }
export function SplitPane({ className, ...props }: SplitPaneProps) {
  return <SdkResizable className={cn('flex h-full w-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col', className)} {...props} />
}

export interface SplitPanePanelProps extends Omit<ComponentProps<typeof SdkResizablePanel>, 'className'> { className?: string | undefined }
export function SplitPanePanel({ className, ...props }: SplitPanePanelProps) {
  return <SdkResizablePanel className={cn('min-h-0 min-w-0 overflow-hidden data-collapsed:pointer-events-none', className)} {...props} />
}

export interface SplitPaneHandleProps extends Omit<ComponentProps<typeof SdkResizableHandle>, 'className' | 'children'> {
  className?: string | undefined
  children?: ReactNode | undefined
}
export function SplitPaneHandle({ className, children, ...props }: SplitPaneHandleProps) {
  return (
    <SdkResizableHandle
      className={cn('group relative flex shrink-0 items-center justify-center bg-transparent outline-none select-none data-[orientation=horizontal]:w-px data-[orientation=horizontal]:cursor-col-resize data-[orientation=vertical]:h-px data-[orientation=vertical]:cursor-row-resize', className)}
      {...props}
    >
      {children ?? (
        <span
          aria-hidden="true"
          className="pointer-events-none block bg-border transition-[background-color,width,height] duration-150 group-hover:bg-border-strong group-focus-visible:bg-focus group-data-dragging:bg-ink-muted group-data-[orientation=horizontal]:h-full group-data-[orientation=horizontal]:w-px group-hover:group-data-[orientation=horizontal]:w-[2px] group-data-dragging:group-data-[orientation=horizontal]:w-[2px] group-data-[orientation=vertical]:h-px group-data-[orientation=vertical]:w-full group-hover:group-data-[orientation=vertical]:h-[2px] group-data-dragging:group-data-[orientation=vertical]:h-[2px]"
        />
      )}
    </SdkResizableHandle>
  )
}

export interface ResizableSidebarProps extends Omit<SplitPaneProps, 'orientation' | 'children'> {
  sidebar: ReactNode
  children: ReactNode
  defaultSize?: ResizableSize | undefined
  minSize?: ResizableSize | undefined
  maxSize?: ResizableSize | undefined
  collapsible?: boolean | undefined
  collapsedSize?: ResizableSize | undefined
  handleLabel?: string | undefined
  sidebarClassName?: string | undefined
  mainClassName?: string | undefined
}
export function ResizableSidebar({
  sidebar,
  children,
  defaultSize = '240px',
  minSize = '180px',
  maxSize = '360px',
  collapsible = true,
  collapsedSize = 0,
  handleLabel = 'Resize sidebar',
  sidebarClassName,
  mainClassName,
  className,
  ...props
}: ResizableSidebarProps) {
  return (
    <SplitPane orientation="horizontal" className={className} {...props}>
      <SplitPanePanel defaultSize={defaultSize} minSize={minSize} maxSize={maxSize} collapsible={collapsible} collapsedSize={collapsedSize} className={cn('bg-surface-subtle', sidebarClassName)}>
        {sidebar}
      </SplitPanePanel>
      <SplitPaneHandle aria-label={handleLabel} />
      <SplitPanePanel className={cn('flex-1 bg-canvas', mainClassName)}>{children}</SplitPanePanel>
    </SplitPane>
  )
}

export { SplitPane as Resizable, SplitPaneHandle as ResizableHandle, SplitPanePanel as ResizablePanel }
