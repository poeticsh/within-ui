import { type PoeticPaletteSeed } from '../lib/seed';
export type PoeticTheme = 'paper' | 'ink';
export type PoeticThemePreference = PoeticTheme | 'system';
export declare function readPoeticThemePreference(): PoeticThemePreference;
export declare function readPoeticTheme(): PoeticTheme;
export declare function applyPoeticThemePreference(pref: PoeticThemePreference): void;
export declare const applyPoeticTheme: (theme: PoeticTheme) => void;
export interface PoeticSeed {
    hue: number;
    hue2: number;
    chroma: number;
    stockHue?: number;
    inkHue?: number;
    accentChroma?: number;
    surfaceTint?: number;
}
export declare function readPoeticSeed(): PoeticSeed | null;
export declare function applyPoeticPalette(palette: PoeticPaletteSeed | null): PoeticPaletteSeed | null;
export declare function applyPoeticSeed(hue: number | null, options?: {
    chroma?: number;
    hue2?: number | undefined;
    stockHue?: number;
    inkHue?: number;
    accentChroma?: number;
    surfaceTint?: number;
}): number | null;
export declare function usePoeticTheme(): {
    theme: PoeticTheme;
    setTheme: (next: PoeticTheme) => void;
    preference: PoeticThemePreference;
    setPreference: (next: PoeticThemePreference) => void;
};
export interface ThemeToggleProps {
    className?: string | undefined;
}
export declare function ThemeToggle({ className }: ThemeToggleProps): import("react").JSX.Element;
