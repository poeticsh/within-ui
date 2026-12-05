import { createMenuController, Menu as SdkMenu, MenuCheckboxItem as SdkMenuCheckboxItem, MenuContent as SdkMenuContent, MenuContextTrigger as SdkMenuContextTrigger, MenuGroup as SdkMenuGroup, MenuGroupLabel as SdkMenuGroupLabel, MenuItem as SdkMenuItem, MenuItemIcon as SdkMenuItemIcon, MenuItemIndicator as SdkMenuItemIndicator, MenuRadioGroup as SdkMenuRadioGroup, MenuRadioItem as SdkMenuRadioItem, MenuSeparator as SdkMenuSeparator, MenuShortcut as SdkMenuShortcut, MenuSub as SdkMenuSub, MenuSubContent as SdkMenuSubContent, MenuSubTrigger as SdkMenuSubTrigger, MenuTrigger as SdkMenuTrigger } from '@ui-sdk/react/menu';
import { type ComponentProps, type ReactNode } from 'react';
export { createMenuController, SdkMenu as DropdownMenu, SdkMenu as Menu, SdkMenuContextTrigger as MenuContextTrigger, SdkMenuGroup as MenuGroup, SdkMenuSub as MenuSub, SdkMenuTrigger as MenuTrigger, };
type OnValChange = NonNullable<ComponentProps<typeof SdkMenuRadioGroup>['onValueChange']>;
export type MenuRadioGroupProps<T extends string = string> = Omit<ComponentProps<typeof SdkMenuRadioGroup>, 'value' | 'defaultValue' | 'onValueChange'> & {
    value?: T | null | undefined;
    defaultValue?: T | null | undefined;
    onValueChange?: ((value: T, details: Parameters<OnValChange>[1]) => void) | undefined;
};
export declare function MenuRadioGroup<T extends string = string>({ value, defaultValue, onValueChange, children, ...props }: MenuRadioGroupProps<T>): import("react").JSX.Element;
export interface MenuContentProps extends Omit<ComponentProps<typeof SdkMenuContent>, 'className'> {
    className?: string | undefined;
}
export declare function MenuContent({ sideOffset, collisionPadding, className, children, ...props }: MenuContentProps): import("react").JSX.Element;
export interface MenuSubContentProps extends Omit<ComponentProps<typeof SdkMenuSubContent>, 'className'> {
    className?: string | undefined;
}
export declare function MenuSubContent({ sideOffset, collisionPadding, className, children, ...props }: MenuSubContentProps): import("react").JSX.Element;
export interface MenuItemProps extends Omit<ComponentProps<typeof SdkMenuItem>, 'className'> {
    tone?: 'default' | 'danger' | undefined;
    className?: string | undefined;
}
export declare function MenuItem({ tone, destructive, shortcut, className, children, ...props }: MenuItemProps): import("react").JSX.Element;
export interface MenuCheckboxItemProps extends Omit<ComponentProps<typeof SdkMenuCheckboxItem>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function MenuCheckboxItem({ className, children, ...props }: MenuCheckboxItemProps): import("react").JSX.Element;
export interface MenuRadioItemProps extends Omit<ComponentProps<typeof SdkMenuRadioItem>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function MenuRadioItem({ value, className, children, ...props }: MenuRadioItemProps): import("react").JSX.Element;
export interface MenuSubTriggerProps extends Omit<ComponentProps<typeof SdkMenuSubTrigger>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function MenuSubTrigger({ className, children, ...props }: MenuSubTriggerProps): import("react").JSX.Element;
export interface MenuGroupLabelProps extends Omit<ComponentProps<typeof SdkMenuGroupLabel>, 'className'> {
    className?: string | undefined;
}
export declare function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps): import("react").JSX.Element;
export interface MenuSeparatorProps extends Omit<ComponentProps<typeof SdkMenuSeparator>, 'className'> {
    className?: string | undefined;
}
export declare function MenuSeparator({ className, ...props }: MenuSeparatorProps): import("react").JSX.Element;
export interface MenuShortcutProps extends Omit<ComponentProps<typeof SdkMenuShortcut>, 'className'> {
    className?: string | undefined;
}
export declare function MenuShortcut({ className, ...props }: MenuShortcutProps): import("react").JSX.Element;
export interface MenuItemIconProps extends Omit<ComponentProps<typeof SdkMenuItemIcon>, 'className'> {
    className?: string | undefined;
}
export declare function MenuItemIcon({ className, ...props }: MenuItemIconProps): import("react").JSX.Element;
export interface MenuItemIndicatorProps extends Omit<ComponentProps<typeof SdkMenuItemIndicator>, 'className'> {
    className?: string | undefined;
}
export declare function MenuItemIndicator({ className, ...props }: MenuItemIndicatorProps): import("react").JSX.Element;
