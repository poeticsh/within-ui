import { type DitherShaderProps } from '../lib/dither/shader';
import type { DitherColor } from '../lib/dither/tokens';
export interface TideFieldProps extends Omit<DitherShaderProps, 'field' | 'uniforms' | 'matrix' | 'palette' | 'levels'> {
    level?: number | undefined;
    shore?: number | undefined;
    ink?: DitherColor | undefined;
    paper?: DitherColor | undefined;
}
export declare function TideField({ level, shore, ink, paper, cell, speed, ...props }: TideFieldProps): import("react").JSX.Element;
