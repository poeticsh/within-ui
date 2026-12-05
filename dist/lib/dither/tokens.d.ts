export type Rgba = readonly [number, number, number, number];
export type DitherColorName = 'ink' | 'blue' | 'purple' | 'green' | 'pink' | 'orange' | 'red' | 'grey';
export type DitherColor = DitherColorName | (string & {});
export type DitherPalette = readonly [DitherColor, DitherColor, ...DitherColor[]];
export declare const DEFAULT_PALETTE: readonly ["--dither-paper", "--dither-ink"];
export declare const cssColor: (value: DitherColor) => string;
export declare const MOTION: {
    readonly base: 240;
    readonly ease: "cubic-bezier(0.23, 1, 0.32, 1)";
    readonly fast: 150;
    readonly slow: 600;
};
