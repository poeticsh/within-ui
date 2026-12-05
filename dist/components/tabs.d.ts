import { createTabsController, Tabs as SdkTabs, TabsIndicator as SdkTabsIndicator, TabsList as SdkTabsList, TabsPanel as SdkTabsPanel, TabsTab as SdkTabsTab } from '@ui-sdk/react/tabs';
import { type ComponentProps, type ReactNode } from 'react';
export { createTabsController };
export interface TabsProps extends Omit<ComponentProps<typeof SdkTabs>, 'className'> {
    className?: string | undefined;
}
export declare function Tabs({ className, ...props }: TabsProps): import("react").JSX.Element;
export interface TabsListProps extends Omit<ComponentProps<typeof SdkTabsList>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function TabsList({ className, children, ref: fwdRef, onPointerOver, onPointerLeave, onFocus, onBlur, ...props }: TabsListProps): import("react").JSX.Element;
export interface TabsIndicatorProps extends Omit<ComponentProps<typeof SdkTabsIndicator>, 'className'> {
    className?: string | undefined;
}
export declare function TabsIndicator({ className, ...props }: TabsIndicatorProps): import("react").JSX.Element;
export interface TabsTabProps extends Omit<ComponentProps<typeof SdkTabsTab>, 'className'> {
    className?: string | undefined;
}
export declare function TabsTab({ className, ...props }: TabsTabProps): import("react").JSX.Element;
export interface TabsPanelProps extends Omit<ComponentProps<typeof SdkTabsPanel>, 'className'> {
    className?: string | undefined;
}
export declare function TabsPanel({ className, ...props }: TabsPanelProps): import("react").JSX.Element;
