import type { HTMLAttributes } from 'react';
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    interactive?: boolean | undefined;
    variant?: 'raised' | 'well' | 'frame' | undefined;
}
export declare function Card({ interactive, variant, className, ...props }: CardProps): import("react").JSX.Element;
export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
}
export declare function EmptyState({ className, ...props }: EmptyStateProps): import("react").JSX.Element;
export type AlertTone = 'danger' | 'warning' | 'info' | 'success';
export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
    tone?: AlertTone | undefined;
}
export declare function Alert({ tone, className, children, ...props }: AlertProps): import("react").JSX.Element;
