export type DitherMatrix = 'bayer2' | 'bayer4' | 'bayer8' | 'blue-noise';
export interface ThresholdMap {
    readonly size: number;
    readonly thresholds: Float32Array;
    readonly ranks: Uint8Array;
    readonly steps: number;
}
export declare const BAYER_4: ThresholdMap;
export declare const getThresholdMap: (matrix: DitherMatrix) => ThresholdMap;
export declare const thresholdAt: (matrix: DitherMatrix, x: number, y: number) => number;
export declare const isInked: (matrix: DitherMatrix, x: number, y: number, tone: number) => boolean;
