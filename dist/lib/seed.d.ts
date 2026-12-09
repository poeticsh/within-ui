/** How far round the wheel the second hue sits when a picture, or a hand-picked seed, has no clear one. */
export declare const SECOND_HUE_OFFSET = 150;
/**
 * 3-anchor OKLCH seed that drives Poetic's tonal ramps: split neutral ground (stock + ink),
 * primary accent, and secondary companion (accent-2), plus natural saturation and surface tint.
 */
export interface PoeticPaletteSeed {
    /** OKLCH hue (0-359) for light Paper surfaces and Ink text. */
    stockHue: number;
    /** OKLCH hue (0-359) for dark ink, borders, shadows, framed chrome, and Ink surfaces. */
    inkHue: number;
    /** OKLCH hue (0-359) for primary actions, active states, and accent highlights. */
    accentHue: number;
    /** OKLCH hue (0-359) for secondary charts, counts, heatmap, and muted chrome metadata. */
    accent2Hue: number;
    /** Overall vibrancy multiplier, 0 (monochrome) to 1 (full). */
    chroma: number;
    /** Natural accent saturation proportion (0.35 to 1), keeping moody photos refined. */
    accentChroma: number;
    /** Surface tint multiplier (0.5 to 1.5). */
    surfaceTint: number;
}
export interface PoeticPaletteVariant {
    id: string;
    label: string;
    seed: PoeticPaletteSeed;
}
export interface PoeticPalettePreset extends PoeticPaletteVariant {
    description: string;
}
export interface PoeticSwatch {
    role: 'base' | 'accent' | 'muted' | 'surface' | 'card';
    label: string;
    hex: string;
}
/** Curated 3-anchor presets tuned for both Paper and Ink. */
export declare const POETIC_PALETTE_PRESETS: readonly PoeticPalettePreset[];
export declare function normalizePaletteSeed(input: Partial<PoeticPaletteSeed> & {
    hue?: number;
    hue2?: number;
}): PoeticPaletteSeed;
/**
 * The two OKLCH hues (0-360) that dominate RGBA pixel data, weighted by chroma so vivid colours win
 * over large dull areas. The second is the strongest hue at least 90° from the first, so it reads as another colour, not a shade; when the image
 * holds little of one it sits SECOND_HUE_OFFSET round the wheel. Returns null when the image is essentially grey.
 */
export declare function seedHuesFromPixels(data: ArrayLike<number>): [number, number] | null;
/** The OKLCH hue (0-360) that dominates RGBA pixel data, or null when it is essentially grey. */
export declare function seedHueFromPixels(data: ArrayLike<number>): number | null;
/**
 * Extracts 3 to 4 harmonized 3-anchor palette variants from RGBA pixel data.
 * Splits neutral ground (stockHue + inkHue) from standout accent and companion hues,
 * keeping natural photo chroma instead of forcing every picture to full saturation.
 */
export declare function paletteVariantsFromPixels(data: ArrayLike<number>): PoeticPaletteVariant[];
/** Reads an image (a File/Blob or a same-origin or CORS-enabled URL) and returns its two seed hues. */
export declare function seedHuesFromImage(source: Blob | string): Promise<[number, number] | null>;
/** Reads an image and returns its dominant seed hue. */
export declare function seedHueFromImage(source: Blob | string): Promise<number | null>;
/** Reads an image and returns 3 to 4 harmonized palette variants derived from its pixel clusters. */
export declare function paletteVariantsFromImage(source: Blob | string): Promise<PoeticPaletteVariant[]>;
export type SeedGamut = 'srgb' | 'p3';
export type SeedHueSeat = 'accent' | 'accent-2' | 'ink';
/**
 * Accent and frame tokens the seed hues drive, as [name, lightness, chroma, hue offset, seed hue].
 * tokens.css caps each one's chroma at --poetic-seed-max-<name>; seed.test.ts checks this table against tokens.css.
 */
export declare const SEED_ACCENT_TOKENS: readonly (readonly [string, number, number, number, SeedHueSeat])[];
export declare function inGamut(L: number, C: number, hue: number, gamut: SeedGamut): boolean;
/** Converts an OKLCH colour to a gamut-safe #RRGGBB sRGB hex string. */
export declare function oklchToHex(L: number, C: number, hue: number): string;
/** WCAG 2 contrast ratio between two #RRGGBB hex colours. */
export declare function contrastRatio(hexA: string, hexB: string): number;
/** The 5 headline design-token swatches (Base, Accent, Muted, Surface, Card) projected from a palette seed. */
export declare function resolvePaletteSwatches(seed: PoeticPaletteSeed, theme?: 'paper' | 'ink'): PoeticSwatch[];
/** The --poetic-seed-max-* values that keep every accent and frame token for these hues on screen. */
export declare function seedChromaLimits(hue: number, gamut: SeedGamut, hue2?: number, inkHue?: number): Record<string, number>;
