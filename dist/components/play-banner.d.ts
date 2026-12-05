import { type SVGProps } from 'react';
export declare const PLAY_HUES: readonly ["clay", "vermilion", "moss", "ochre"];
export type PlayHue = (typeof PLAY_HUES)[number];
export declare const PLAY_BANNER_PATTERNS: readonly ["swell", "sunburst", "rings", "horizon", "chevron", "beams"];
export type PlayBannerPattern = (typeof PLAY_BANNER_PATTERNS)[number];
export declare const pickPlayHue: (seed: string) => PlayHue;
export declare const pickPlayBannerPattern: (seed: string) => PlayBannerPattern;
export declare function spreadPlayHues(seeds: readonly string[]): PlayHue[];
export interface PlayBannerOptions {
    seed?: string | undefined;
    hue?: PlayHue | undefined;
    pattern?: PlayBannerPattern | undefined;
    cols?: number | undefined;
    rows?: number | undefined;
}
export interface PlayBannerSpec {
    hue: PlayHue;
    pattern: PlayBannerPattern;
    cols: number;
    rows: number;
    paths: readonly [string, string, string];
}
export declare function generatePlayBanner({ seed, hue, pattern, cols, rows }?: PlayBannerOptions): PlayBannerSpec;
export interface PlayBannerProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
    seed?: string | undefined;
    hue?: PlayHue | undefined;
    pattern?: PlayBannerPattern | undefined;
    cols?: number | undefined;
    rows?: number | undefined;
}
export declare function PlayBanner({ seed, hue, pattern, cols, rows, className, ...props }: PlayBannerProps): import("react").JSX.Element;
