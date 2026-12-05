import { type DitherColor, type Rgba } from './tokens';
export declare const resolveColor: (value: DitherColor, el?: Element | null) => Rgba;
export declare const readDitherCell: (el?: Element | null) => number;
export declare const subscribeToTheme: (listener: () => void) => (() => void);
