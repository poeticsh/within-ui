import type { ComponentProps } from 'react';
import { type DitherMatrix } from './matrices';
import { type Bloom, type FillEdge, type FillVariant } from './style';
import { type DitherColor } from './tokens';
export interface FillRamp {
    edge: FillEdge;
    at: number;
    length: number;
    extent?: number;
}
export interface FillPatternProps {
    id: string;
    fill: FillVariant;
    color?: DitherColor;
    cell?: number;
    level?: number;
    floor?: number;
    matrix?: DitherMatrix;
    ramp?: FillRamp;
}
export declare const FillPattern: ({ id, fill, color, cell, level, floor, matrix, ramp, }: FillPatternProps) => import("react").JSX.Element;
export interface BloomGroupProps extends ComponentProps<'g'> {
    bloom: Bloom;
}
export declare const BloomGroup: ({ bloom, style, ...props }: BloomGroupProps) => import("react").JSX.Element | null;
