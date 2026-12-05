import type { ComponentProps, ReactNode } from 'react';
import { type Bloom, type DitherColor, type FillVariant } from '../lib/dither';
export type KeyOfType<T, V> = {
    [K in keyof T]-?: T[K] extends V ? K : never;
}[keyof T];
export type Accessor<T, V> = KeyOfType<T, V> | ((datum: T) => V);
export type ValueFormat = Intl.NumberFormatOptions | ((value: number) => string);
export type NonEmpty<T> = readonly [T, ...T[]];
export interface ChartSeries<T> {
    label: string;
    value: Accessor<T, number>;
    color?: DitherColor | undefined;
}
export interface Scale {
    min: number;
    max: number;
    ticks: readonly number[];
}
export interface Plot {
    left: number;
    right: number;
    top: number;
    bottom: number;
}
export interface ScrubPoint {
    seriesIndex: number;
    y: number;
}
export interface ReadoutRow {
    label: string;
    color: DitherColor;
    value: string;
}
export interface ChartStyleProps {
    fill?: FillVariant | undefined;
    bloom?: Bloom | undefined;
    colors?: readonly DitherColor[] | undefined;
    interactive?: boolean | undefined;
    animate?: boolean | undefined;
}
export interface ChartContext {
    uid: string;
    width: number;
    height: number;
    cell: number;
    plot: Plot;
    xAt: (index: number) => number;
    band: number;
    yAt: (value: number) => number;
    animate: boolean;
    focus: number | null;
    scrubbing: boolean;
    colorOf: (index: number) => DitherColor;
    opacityOf: (index: number) => number;
}
export interface CartesianChartProps<T> extends Omit<ComponentProps<'div'>, 'children'> {
    data: readonly T[];
    x: Accessor<T, string | number>;
    series: NonEmpty<ChartSeries<T>>;
    colors: readonly DitherColor[] | undefined;
    scale: Scale;
    height: number;
    axes: boolean;
    tooltip: boolean;
    legend: boolean;
    interactive: boolean;
    animate: boolean;
    cell?: number | undefined;
    formatValue: (value: number) => string;
    formatTick?: ((value: number) => string) | undefined;
    readout?: ((datum: T) => readonly ReadoutRow[]) | undefined;
    swatch: (index: number, color: DitherColor) => ReactNode;
    pointsAt: (index: number, context: ChartContext) => readonly ScrubPoint[];
    footer?: ReactNode | undefined;
    activeMarks?: ((index: number, context: ChartContext) => ReactNode) | undefined;
    summary: string;
    children: (context: ChartContext) => ReactNode;
}
export declare const readValue: <T>(datum: T, accessor: Accessor<T, number>) => number;
export declare const toFormatter: (format?: ValueFormat) => ((value: number) => string);
export declare const seriesColor: (color: DitherColor | undefined, index: number, colors?: readonly DitherColor[]) => DitherColor;
export declare const niceScale: (values: readonly number[], { zero, count }?: {
    zero?: boolean;
    count?: number;
}) => Scale;
export declare const chartSummary: <T>({ kind, series, data, x }: {
    kind: string;
    series: readonly {
        label: string;
    }[];
    data: readonly T[];
    x: Accessor<T, string | number>;
}) => string;
export declare const CartesianChart: <T>({ data, x, series, colors, scale, height, axes, tooltip, legend, interactive, animate, cell, formatValue, formatTick, readout, swatch, pointsAt, activeMarks, footer, summary, children, className, "aria-label": ariaLabel, ...props }: CartesianChartProps<T>) => import("react").JSX.Element;
