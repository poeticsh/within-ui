import { Select as SdkSelect, SelectContent as SdkSelectContent, SelectItem as SdkSelectItem, SelectItemIndicator as SdkSelectItemIndicator, SelectLabel as SdkSelectLabel, SelectTrigger as SdkSelectTrigger, SelectValue as SdkSelectValue } from '@ui-sdk/react/select';
import type { ComponentProps, ReactNode } from 'react';
export { SdkSelect as Select, SdkSelectItemIndicator as SelectItemIndicator, SdkSelectValue as SelectValue };
export interface SelectLabelProps extends Omit<ComponentProps<typeof SdkSelectLabel>, 'className'> {
    className?: string | undefined;
}
export declare function SelectLabel({ className, ...props }: SelectLabelProps): import("react").JSX.Element;
export interface SelectTriggerProps extends Omit<ComponentProps<typeof SdkSelectTrigger>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function SelectTrigger({ className, children, ...props }: SelectTriggerProps): import("react").JSX.Element;
export interface SelectContentProps extends Omit<ComponentProps<typeof SdkSelectContent>, 'className'> {
    className?: string | undefined;
}
export declare function SelectContent({ className, children, ...props }: SelectContentProps): import("react").JSX.Element;
export interface SelectItemProps extends Omit<ComponentProps<typeof SdkSelectItem>, 'className' | 'children'> {
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function SelectItem({ className, children, ...props }: SelectItemProps): import("react").JSX.Element;
