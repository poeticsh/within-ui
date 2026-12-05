import type { Rgba } from './tokens';
export type OrderedMethod = 'bayer4' | 'bayer8' | 'blue-noise';
export type DiffusionMethod = 'floyd-steinberg' | 'atkinson' | 'sierra-lite';
export type DitherMethod = OrderedMethod | DiffusionMethod;
export type PaletteColor = readonly [number, number, number] | Rgba;
export type ImagePalette = readonly [PaletteColor, PaletteColor, ...PaletteColor[]];
export interface PixelBuffer {
    readonly data: Uint8ClampedArray;
    readonly width: number;
    readonly height: number;
}
interface SharedOptions {
    palette?: ImagePalette;
    threshold?: number;
}
export interface OrderedOptions extends SharedOptions {
    method: OrderedMethod;
}
export interface DiffusionOptions extends SharedOptions {
    method: DiffusionMethod;
    serpentine?: boolean;
}
export type DiffuseOptions = OrderedOptions | DiffusionOptions;
export declare const ditherImage: (image: PixelBuffer, options?: DiffuseOptions) => ImageData;
export {};
