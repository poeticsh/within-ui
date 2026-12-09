import type { ReactNode } from 'react';
import { type ComparisonCellValue } from './helpers';
export interface ComparisonColumn {
    id: string;
    label: string;
    badge?: string | undefined;
    highlight?: boolean | undefined;
}
export interface ComparisonRow {
    id: string;
    label: string;
    note?: string | undefined;
    cells: Readonly<Record<string, ComparisonCellValue>>;
}
export interface ComparisonGroup {
    id: string;
    label: string;
    rows: readonly ComparisonRow[];
}
export interface ComparisonMatrixProps {
    id?: string | undefined;
    kicker?: ReactNode | undefined;
    title: ReactNode;
    subtitle?: ReactNode | undefined;
    methodLink?: {
        label: string;
        href: string;
    } | undefined;
    columns: readonly ComparisonColumn[];
    groups: readonly ComparisonGroup[];
    showLegend?: boolean | undefined;
    surface?: 'canvas' | 'well' | 'subtle' | undefined;
    className?: string | undefined;
}
export declare function ComparisonMatrix({ id, kicker, title, subtitle, methodLink, columns, groups, showLegend, surface, className, }: ComparisonMatrixProps): import("react").JSX.Element;
