import type { HTMLAttributes, SVGProps } from 'react';
/**
 * Inked pixel cells, as [column, row], for a tone that falls from solid ink (column 0) to paper.
 * Frame 0 is the calm shoreline; later frames reach a little further or shorter and scatter the pixels.
 */
export declare function shorelineCells(columns: number, rows: number, frame?: number): Array<readonly [number, number]>;
export interface ShorelineProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
    /** Width of the dissolve in pixel cells. */
    columns?: number | undefined;
    /** Size of one pixel cell in CSS px. */
    cell?: number | undefined;
    /** Rows of cells to draw; extra is clipped by the parent. */
    rows?: number | undefined;
    /** Shuffle the pixels through a few frames so the edge foams. Still under reduced motion. */
    foam?: boolean | undefined;
}
export declare function Shoreline({ columns, cell, rows, foam, className, style, ...props }: ShorelineProps): import("react").JSX.Element;
export interface TideLoaderProps extends HTMLAttributes<HTMLSpanElement> {
    /** Accessible label. */
    label?: string | undefined;
}
/** The wave mark filling like a tide: solid ink below the waterline, dots at it, paper above. */
export declare function TideLoader({ label, className, ...props }: TideLoaderProps): import("react").JSX.Element;
