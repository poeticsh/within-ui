/** How far round the wheel the second hue sits when a picture, or a hand-picked seed, has no clear one. */
export declare const SECOND_HUE_OFFSET = 150;
/**
 * The two OKLCH hues (0-360) that dominate RGBA pixel data, weighted by chroma so vivid colours win
 * over large dull areas. The second is the strongest hue at least 90° from the first, so it reads as another colour, not a shade; when the image
 * holds little of one it sits SECOND_HUE_OFFSET round the wheel. Returns null when the image is essentially grey.
 */
export declare function seedHuesFromPixels(data: ArrayLike<number>): [number, number] | null;
/** The OKLCH hue (0-360) that dominates RGBA pixel data, or null when it is essentially grey. */
export declare function seedHueFromPixels(data: ArrayLike<number>): number | null;
/** Reads an image (a File/Blob or a same-origin or CORS-enabled URL) and returns its two seed hues. */
export declare function seedHuesFromImage(source: Blob | string): Promise<[number, number] | null>;
/** Reads an image and returns its dominant seed hue. */
export declare function seedHueFromImage(source: Blob | string): Promise<number | null>;
export type SeedGamut = 'srgb' | 'p3';
/**
 * Accent tokens the seed hues drive, as [name, lightness, chroma, hue offset, seed hue]. tokens.css caps
 * each one's chroma at --poetic-seed-max-<name>; seed.test.ts checks this table against tokens.css.
 */
export declare const SEED_ACCENT_TOKENS: readonly (readonly [string, number, number, number, 'accent' | 'accent-2'])[];
export declare function inGamut(L: number, C: number, hue: number, gamut: SeedGamut): boolean;
/** The --poetic-seed-max-* values that keep every accent token for these hues on screen. */
export declare function seedChromaLimits(hue: number, gamut: SeedGamut, hue2?: number): Record<string, number>;
