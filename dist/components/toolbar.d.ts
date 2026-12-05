import { createToolbarController, Toolbar as SdkToolbar, ToolbarButton as SdkToolbarButton, ToolbarGroup as SdkToolbarGroup, ToolbarInput as SdkToolbarInput, ToolbarLink as SdkToolbarLink, ToolbarSeparator as SdkToolbarSeparator } from '@ui-sdk/react/toolbar';
import { type ComponentProps, type HTMLAttributes } from 'react';
export { createToolbarController };
export type ToolbarSize = 'sm' | 'md' | 'lg';
export type ToolbarMaterial = 'bar' | 'secondary';
export type ToolbarEnd = 'cap' | 'open';
export interface ToolbarProps extends Omit<ComponentProps<typeof SdkToolbar>, 'className'> {
    size?: ToolbarSize | undefined;
    material?: ToolbarMaterial | undefined;
    start?: ToolbarEnd | undefined;
    end?: ToolbarEnd | undefined;
    className?: string | undefined;
}
export declare function Toolbar({ size, material, start, end, orientation, className, ...props }: ToolbarProps): import("react").JSX.Element;
export interface ToolbarButtonProps extends Omit<ComponentProps<typeof SdkToolbarButton>, 'className'> {
    size?: ToolbarSize | undefined;
    icon?: boolean | undefined;
    selected?: boolean | undefined;
    className?: string | undefined;
}
export declare function ToolbarButton({ size: sizeProp, icon, selected, className, ...props }: ToolbarButtonProps): import("react").JSX.Element;
export interface ToolbarActionProps extends Omit<ComponentProps<typeof SdkToolbarButton>, 'className'> {
    size?: ToolbarSize | undefined;
    className?: string | undefined;
}
export declare function ToolbarAction({ size: sizeProp, className, ...props }: ToolbarActionProps): import("react").JSX.Element;
export interface ToolbarHandleProps extends HTMLAttributes<HTMLDivElement> {
    size?: ToolbarSize | undefined;
}
export declare function ToolbarHandle({ size, className, style, ...props }: ToolbarHandleProps): import("react").JSX.Element;
export interface ToolbarGroupProps extends Omit<ComponentProps<typeof SdkToolbarGroup>, 'className'> {
    className?: string | undefined;
}
export declare function ToolbarGroup({ className, ...props }: ToolbarGroupProps): import("react").JSX.Element;
export interface ToolbarLinkProps extends Omit<ComponentProps<typeof SdkToolbarLink>, 'className'> {
    className?: string | undefined;
}
export declare function ToolbarLink({ className, ...props }: ToolbarLinkProps): import("react").JSX.Element;
export interface ToolbarInputProps extends Omit<ComponentProps<typeof SdkToolbarInput>, 'className'> {
    className?: string | undefined;
}
export declare function ToolbarInput({ className, ...props }: ToolbarInputProps): import("react").JSX.Element;
export interface ToolbarSeparatorProps extends Omit<ComponentProps<typeof SdkToolbarSeparator>, 'className'> {
    dashed?: boolean | undefined;
    size?: ToolbarSize | undefined;
    className?: string | undefined;
}
export declare function ToolbarSeparator({ dashed, size: sizeProp, className, style, ...props }: ToolbarSeparatorProps): import("react").JSX.Element;
export interface FormattingBarProps extends ToolbarProps {
}
export declare function FormattingBar({ 'aria-label': ariaLabel, material, className, ...props }: FormattingBarProps): import("react").JSX.Element;
