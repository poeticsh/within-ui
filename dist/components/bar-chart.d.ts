import { type ComponentProps, type ReactNode } from 'react';
import { type DitherMatrix } from '../lib/dither';
import { type Accessor, type ChartSeries, type ChartStyleProps, type NonEmpty, type ValueFormat } from './cartesian-chart';
export type { Accessor, ChartSeries, ValueFormat } from './cartesian-chart';
export type BarLayout = 'grouped' | 'stacked' | 'percent';
export interface BarChartProps<T> extends Omit<ComponentProps<'div'>, 'children'>, ChartStyleProps {
    data: readonly T[];
    x: Accessor<T, string | number>;
    series: NonEmpty<ChartSeries<T>>;
    layout?: BarLayout | undefined;
    highlight?: number | 'last' | 'max' | 'none' | undefined;
    guide?: {
        value: number;
        label: string;
    } | undefined;
    caption?: ReactNode | undefined;
    height?: number | undefined;
    level?: number | undefined;
    matrix?: DitherMatrix | undefined;
    cell?: number | undefined;
    axes?: boolean | undefined;
    tooltip?: boolean | undefined;
    legend?: boolean | undefined;
    format?: ValueFormat | undefined;
}
export declare const BarChart: <T>({ data, x, series, layout, highlight, guide, caption, height, fill, bloom, colors, level, matrix, cell, axes, tooltip, legend, interactive, animate, format, ...props }: BarChartProps<T>) => import("react").JSX.Element;
