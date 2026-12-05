import type { CSSProperties } from 'react';
import { type DitherMatrix } from './matrices';
import { type DitherColor } from './tokens';
export type FillVariant = 'gradient' | 'dotted' | 'hatched' | 'solid';
export type FillEdge = 'top' | 'bottom' | 'left' | 'right';
export type Bloom = 'off' | 'low' | 'high';
export declare const SERIES_COLORS: readonly ["ink", "orange", "green", "pink", "purple", "blue", "red", "grey"];
export declare const seriesColor: (color: DitherColor | undefined, index: number) => DitherColor;
export declare const ditherPath: (level: number, matrix?: DitherMatrix) => string;
export interface DitherMaskStyleOptions {
    matrix?: DitherMatrix;
    cell?: number | string;
}
export declare const ditherMaskStyle: (level: number, { matrix, cell }?: DitherMaskStyleOptions) => CSSProperties;
export declare const fillTile: (variant: "dotted" | "hatched") => {
    path: string;
    size: number;
};
export interface RampOptions {
    edge: FillEdge;
    length: number;
    extent?: number;
    from: number;
    to: number;
    matrix?: DitherMatrix;
}
export interface RampTile {
    width: number;
    height: number;
    path: string;
}
export declare const ditherRamp: ({ edge, length, extent, from, to, matrix }: RampOptions) => RampTile;
export interface FillStyleOptions {
    color?: DitherColor;
    cell?: number | string;
    edge?: FillEdge;
    length?: number;
    from?: number;
    to?: number;
    matrix?: DitherMatrix;
}
export declare const fillStyle: (variant: FillVariant, { color, cell, edge, length, from, to, matrix }?: FillStyleOptions) => CSSProperties;
export declare const bloomLayerStyle: (bloom: Bloom) => CSSProperties | undefined;
