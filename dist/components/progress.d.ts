import { Progress as SdkProgress, ProgressIndicator as SdkProgressIndicator, ProgressLabel as SdkProgressLabel, ProgressTrack as SdkProgressTrack, ProgressValue as SdkProgressValue } from '@ui-sdk/react/progress';
import { type ComponentProps, type HTMLAttributes, type ReactNode } from 'react';
export type ProgressTone = 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
export type ProgressSize = 'xs' | 'sm' | 'md';
export interface ProgressProps extends Omit<ComponentProps<typeof SdkProgress>, 'className'> {
    className?: string | undefined;
}
export declare function Progress({ className, ...props }: ProgressProps): import("react").JSX.Element;
export interface ProgressLabelProps extends Omit<ComponentProps<typeof SdkProgressLabel>, 'className'> {
    className?: string | undefined;
}
export declare function ProgressLabel({ className, ...props }: ProgressLabelProps): import("react").JSX.Element;
export interface ProgressValueProps extends Omit<ComponentProps<typeof SdkProgressValue>, 'className'> {
    className?: string | undefined;
}
export declare function ProgressValue({ className, ...props }: ProgressValueProps): import("react").JSX.Element;
export interface ProgressTrackProps extends Omit<ComponentProps<typeof SdkProgressTrack>, 'className'> {
    size?: ProgressSize | undefined;
    className?: string | undefined;
}
export declare function ProgressTrack({ size, className, ...props }: ProgressTrackProps): import("react").JSX.Element;
export interface ProgressIndicatorProps extends Omit<ComponentProps<typeof SdkProgressIndicator>, 'className'> {
    tone?: ProgressTone | undefined;
    className?: string | undefined;
}
export declare function ProgressIndicator({ tone, className, ...props }: ProgressIndicatorProps): import("react").JSX.Element;
export interface ProgressBarProps extends Omit<ProgressProps, 'children'> {
    label?: ReactNode | undefined;
    showValue?: boolean | undefined;
    size?: ProgressSize | undefined;
    tone?: ProgressTone | undefined;
}
export declare function ProgressBar({ label, showValue, size, tone, ...props }: ProgressBarProps): import("react").JSX.Element;
export interface ProgressSegment {
    value: number;
    tone?: ProgressTone | undefined;
    color?: string | undefined;
    label?: string | undefined;
}
export interface StackedProgressBarProps extends HTMLAttributes<HTMLDivElement> {
    segments: ProgressSegment[];
    total?: number | undefined;
    size?: ProgressSize | undefined;
}
export declare function StackedProgressBar({ segments, total, size, className, ...props }: StackedProgressBarProps): import("react").JSX.Element;
export interface ProgressRingProps extends HTMLAttributes<HTMLDivElement> {
    value?: number | null | undefined;
    max?: number | undefined;
    size?: number | undefined;
    strokeWidth?: number | undefined;
    tone?: ProgressTone | undefined;
    color?: string | undefined;
    empty?: boolean | undefined;
    children?: ReactNode | undefined;
}
export declare function ProgressRing({ value, max, size, strokeWidth, tone, color, empty, children, className, ...props }: ProgressRingProps): import("react").JSX.Element;
