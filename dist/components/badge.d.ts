import type { HTMLAttributes } from 'react';
export type BadgeTone = 'neutral' | 'inverted' | 'success' | 'warning' | 'danger' | 'info' | 'accent';
export type BadgeSize = 'xs' | 'sm';
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: BadgeTone | undefined;
    size?: BadgeSize | undefined;
    mono?: boolean | undefined;
}
export declare function Badge({ tone, size, mono, className, children, ...props }: BadgeProps): import("react").JSX.Element;
