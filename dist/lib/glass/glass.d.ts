import { type HTMLAttributes, type ReactNode } from 'react';
import { type GlassOptics } from './glass-layer';
export type GlassProps = {
    children?: ReactNode;
    /** Frosted backdrop blur in px, like CSS `blur()`. Default `8`. */
    blur?: number;
    /** Translucent tint opacity over the refracted backdrop (0–1). Default `0.18`. */
    tint?: number;
    /** Rim refraction strength multiplier. Default `1.4`. */
    refraction?: number;
    /** Repaint the backdrop every frame when content moves behind the glass. */
    live?: boolean;
    /** CSS selector of the ancestor whose content is refracted (default: page). */
    backdrop?: string;
    /** CSS selector of elements excluded from refraction. */
    except?: string;
    /** Attach the glass layer to the single child element (`<button>`, `<a>`, etc.) instead of a `<div>`. */
    asChild?: boolean;
    /** Disable WebGL2 refraction and keep only the CSS fallback. */
    disabled?: boolean;
    /** Optical overrides merged over the static frosted glass defaults. */
    optics?: GlassOptics;
    className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>;
export declare const DEFAULT_GLASS_OPTICS: GlassOptics;
export declare function Glass({ children, blur, tint, refraction, live, backdrop, except, asChild, disabled, optics, className, style, ...rest }: GlassProps): import("react").JSX.Element;
export default Glass;
