export type BlockBackdrop = 'meadow' | 'coast' | 'canyon' | 'twilight' | 'harbor' | 'gallery' | 'paper';
export interface BlockBackdropPreset {
    readonly label: string;
    readonly background: string;
    readonly backgroundColor: string;
    readonly darkText: boolean;
}
export declare const BLOCK_BACKDROPS: Record<BlockBackdrop, BlockBackdropPreset>;
export interface BenchmarkEntry {
    id?: string | undefined;
    label: string;
    value: number;
    formattedValue?: string | undefined;
    highlight?: boolean | undefined;
    note?: string | undefined;
}
export interface ComputedBenchmarkBar {
    label: string;
    value: number;
    formattedValue: string;
    widthPercent: number;
    highlight: boolean;
    note?: string | undefined;
}
export declare function computeBenchmarkBars(entries: readonly BenchmarkEntry[], unit?: string): ComputedBenchmarkBar[];
export type ComparisonCellStatus = 'yes' | 'partial' | 'no' | 'unknown';
export type ComparisonCellValue = ComparisonCellStatus | {
    status: ComparisonCellStatus;
    label?: string | undefined;
} | {
    text: string;
    tone?: 'default' | 'accent' | 'muted' | undefined;
};
export interface NormalizedComparisonCell {
    kind: 'status' | 'text';
    status?: ComparisonCellStatus | undefined;
    text: string;
    tone: 'default' | 'accent' | 'muted';
}
export declare function resolveComparisonCell(value: ComparisonCellValue): NormalizedComparisonCell;
export declare function clampCarouselIndex(current: number, delta: number, count: number): number;
