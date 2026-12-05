import { createResizableController, Resizable as SdkResizable, ResizableHandle as SdkResizableHandle, ResizablePanel as SdkResizablePanel, type ResizableSize } from '@ui-sdk/react/resizable';
import type { ComponentProps, ReactNode } from 'react';
export { createResizableController };
export interface SplitPaneProps extends Omit<ComponentProps<typeof SdkResizable>, 'className'> {
    className?: string | undefined;
}
export declare function SplitPane({ className, ...props }: SplitPaneProps): import("react").JSX.Element;
export interface SplitPanePanelProps extends Omit<ComponentProps<typeof SdkResizablePanel>, 'className'> {
    className?: string | undefined;
}
export declare function SplitPanePanel({ className, ...props }: SplitPanePanelProps): import("react").JSX.Element;
export interface SplitPaneHandleProps extends Omit<ComponentProps<typeof SdkResizableHandle>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function SplitPaneHandle({ className, children, ...props }: SplitPaneHandleProps): import("react").JSX.Element;
export interface ResizableSidebarProps extends Omit<SplitPaneProps, 'orientation' | 'children'> {
    sidebar: ReactNode;
    children: ReactNode;
    defaultSize?: ResizableSize | undefined;
    minSize?: ResizableSize | undefined;
    maxSize?: ResizableSize | undefined;
    collapsible?: boolean | undefined;
    collapsedSize?: ResizableSize | undefined;
    handleLabel?: string | undefined;
    sidebarClassName?: string | undefined;
    mainClassName?: string | undefined;
}
export declare function ResizableSidebar({ sidebar, children, defaultSize, minSize, maxSize, collapsible, collapsedSize, handleLabel, sidebarClassName, mainClassName, className, ...props }: ResizableSidebarProps): import("react").JSX.Element;
export { SplitPane as Resizable, SplitPaneHandle as ResizableHandle, SplitPanePanel as ResizablePanel };
