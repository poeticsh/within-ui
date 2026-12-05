import { type HTMLAttributes, type ReactNode } from 'react';
export interface FloatingAnchor {
    x: number;
    y: number;
    height: number;
}
export type FloatingSide = 'top' | 'bottom';
export interface Spring {
    value: number;
    velocity: number;
}
export interface FloatingPreviewProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    anchor: (() => FloatingAnchor | null) | null;
    side?: FloatingSide | undefined;
    offset?: number | undefined;
    padding?: number | undefined;
    children: ReactNode;
}
export declare function stepSpring(s: Spring, target: number, dt: number, stiffness?: number, damping?: number): Spring;
export declare function placeFloating(anchor: FloatingAnchor, size: {
    width: number;
    height: number;
}, viewport: {
    width: number;
    height: number;
}, side?: FloatingSide, offset?: number, padding?: number): {
    x: number;
    y: number;
    side: FloatingSide;
};
export declare function FloatingPreview({ anchor, side, offset, padding, className, style, children, ...props }: FloatingPreviewProps): import("react").ReactPortal | null;
