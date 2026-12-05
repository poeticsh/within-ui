import { Checkbox as SdkCheckbox, CheckboxGroup as SdkCheckboxGroup, CheckboxIndicator as SdkCheckboxIndicator, createCheckboxController, createCheckboxGroupController } from '@ui-sdk/react/checkbox';
import type { ComponentProps, ReactNode } from 'react';
import { type DewTone } from '../lib/dew';
export { createCheckboxController, createCheckboxGroupController };
export type CheckboxTone = Exclude<DewTone, 'white'>;
export interface CheckboxProps extends Omit<ComponentProps<typeof SdkCheckbox>, 'className' | 'children'> {
    tone?: CheckboxTone | undefined;
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function Checkbox({ tone, className, children, ...props }: CheckboxProps): import("react").JSX.Element;
export interface CheckboxIndicatorProps extends Omit<ComponentProps<typeof SdkCheckboxIndicator>, 'className' | 'children'> {
    tone?: CheckboxTone | undefined;
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function CheckboxIndicator({ tone, className, children, ...props }: CheckboxIndicatorProps): import("react").JSX.Element;
export interface CheckboxGroupProps extends Omit<ComponentProps<typeof SdkCheckboxGroup>, 'className'> {
    className?: string | undefined;
}
export declare function CheckboxGroup({ className, ...props }: CheckboxGroupProps): import("react").JSX.Element;
export interface CheckboxRowProps extends Omit<CheckboxProps, 'children'> {
    label: ReactNode;
    description?: ReactNode | undefined;
    trailing?: ReactNode | undefined;
    rowClassName?: string | undefined;
}
export declare function CheckboxRow({ label, description, trailing, rowClassName, disabled, className, ...props }: CheckboxRowProps): import("react").JSX.Element;
