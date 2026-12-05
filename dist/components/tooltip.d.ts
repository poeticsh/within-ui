import { createTooltipController, Tooltip as SdkTooltip, TooltipArrow as SdkTooltipArrow, TooltipContent as SdkTooltipContent, TooltipShortcut as SdkTooltipShortcut, TooltipTrigger as SdkTooltipTrigger } from '@ui-sdk/react/tooltip';
import { type ComponentProps, type ReactNode } from 'react';
export { createTooltipController, SdkTooltip as Tooltip, SdkTooltipTrigger as TooltipTrigger };
export interface TooltipArrowProps extends Omit<ComponentProps<typeof SdkTooltipArrow>, 'className'> {
    className?: string | undefined;
}
export declare function TooltipArrow({ className, ...props }: TooltipArrowProps): import("react").JSX.Element;
export interface TooltipShortcutProps extends Omit<ComponentProps<typeof SdkTooltipShortcut>, 'className'> {
    className?: string | undefined;
}
export declare function TooltipShortcut({ className, ...props }: TooltipShortcutProps): import("react").JSX.Element;
export interface TooltipContentProps extends Omit<ComponentProps<typeof SdkTooltipContent>, 'className'> {
    className?: string | undefined;
    arrow?: boolean | undefined;
}
export declare function TooltipContent({ className, arrow, sideOffset, collisionPadding, arrowPadding, children, ...props }: TooltipContentProps): import("react").JSX.Element;
export interface TooltipGroupProps {
    children: ReactNode;
    side?: ComponentProps<typeof SdkTooltipContent>['side'];
    align?: ComponentProps<typeof SdkTooltipContent>['align'];
    sideOffset?: number | undefined;
    alignOffset?: number | undefined;
    collisionPadding?: number | undefined;
    arrowPadding?: number | undefined;
    arrow?: boolean | undefined;
    anchor?: 'trigger' | 'group' | undefined;
    delay?: number | undefined;
    closeDelay?: number | undefined;
    disabled?: boolean | undefined;
    contentClassName?: string | undefined;
}
export declare function TooltipGroup({ children, side, align, sideOffset, alignOffset, collisionPadding, arrowPadding, arrow, anchor, delay, closeDelay, disabled, contentClassName, }: TooltipGroupProps): import("react").JSX.Element;
export interface TooltipGroupTriggerProps extends Omit<ComponentProps<typeof SdkTooltipTrigger>, 'controller' | 'payload'> {
    tooltip: ReactNode;
    shortcut?: string | undefined;
    id?: string | undefined;
}
export declare function TooltipGroupTrigger({ tooltip, shortcut, id: explicitId, ref, ...props }: TooltipGroupTriggerProps): import("react").JSX.Element;
