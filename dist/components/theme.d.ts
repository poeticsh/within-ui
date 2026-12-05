export type PoeticTheme = 'paper' | 'ink';
export type PoeticThemePreference = PoeticTheme | 'system';
export declare function readPoeticThemePreference(): PoeticThemePreference;
export declare function readPoeticTheme(): PoeticTheme;
export declare function applyPoeticThemePreference(pref: PoeticThemePreference): void;
export declare function applyPoeticTheme(theme: PoeticTheme): void;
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
