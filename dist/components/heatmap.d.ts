import type { ComponentProps } from 'react';
import { type Bloom, type DitherColor } from '../lib/dither';
export interface HeatmapDatum {
    date: string | Date;
    value: number;
}
interface HeatmapShared {
    steps?: number | undefined;
    max?: number | undefined;
    unit?: string | {
        one: string;
        other: string;
    } | undefined;
    color?: DitherColor | undefined;
    bloom?: Bloom | undefined;
    cell?: number | undefined;
    legend?: boolean | undefined;
    interactive?: boolean | undefined;
    animate?: boolean | undefined;
}
export interface CalendarHeatmapProps extends HeatmapShared {
    mode?: 'calendar' | undefined;
    data: readonly HeatmapDatum[];
    weeks?: number | undefined;
    weekStart?: 0 | 1 | undefined;
    rows?: never;
    columns?: never;
}
export interface MatrixHeatmapProps extends HeatmapShared {
    mode: 'matrix';
    data: readonly (readonly number[])[];
    rows: readonly string[];
    columns: readonly string[];
    weeks?: never;
    weekStart?: never;
}
export type HeatmapProps = Omit<ComponentProps<'div'>, 'children'> & (CalendarHeatmapProps | MatrixHeatmapProps);
export declare const Heatmap: (allProps: HeatmapProps) => import("react").JSX.Element;
export {};
