import type { ReactNode } from 'react';
import { type BenchmarkEntry, type BlockBackdrop } from './helpers';
export interface BenchmarkSeries {
    id: string;
    title: string;
    icon?: ReactNode | undefined;
    subtitle?: string | undefined;
    unit?: string | undefined;
    entries: readonly BenchmarkEntry[];
}
export interface BenchmarkGridProps {
    id?: string | undefined;
    kicker?: ReactNode | undefined;
    title: ReactNode;
    subtitle?: ReactNode | undefined;
    methodology?: ReactNode | undefined;
    series: readonly BenchmarkSeries[];
    backdrop?: BlockBackdrop | undefined;
    imageSrc?: string | undefined;
    surface?: 'canvas' | 'well' | 'subtle' | undefined;
    className?: string | undefined;
}
export declare function BenchmarkGrid({ id, kicker, title, subtitle, methodology, series, backdrop, imageSrc, surface, className, }: BenchmarkGridProps): import("react").JSX.Element;
