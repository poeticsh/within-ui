import type { HTMLAttributes, ReactNode } from 'react';
export type StatDeltaTone = 'good' | 'bad' | 'neutral';
export interface StatItemProps {
    label: ReactNode;
    value: ReactNode;
    format?: ((value: number) => string) | undefined;
    delta?: ReactNode | undefined;
    deltaTone?: StatDeltaTone | undefined;
    hint?: ReactNode | undefined;
    icon?: ReactNode | undefined;
}
export interface StatCardProps extends HTMLAttributes<HTMLDivElement>, StatItemProps {
    variant?: 'raised' | 'well' | undefined;
}
export declare function StatCard({ label, value, format, delta, deltaTone, hint, icon, variant, className, ...props }: StatCardProps): import("react").JSX.Element;
export interface StatBarProps extends HTMLAttributes<HTMLDivElement> {
    caption?: ReactNode | undefined;
    items: StatItemProps[];
}
export declare function StatBar({ caption, items, className, ...props }: StatBarProps): import("react").JSX.Element;
