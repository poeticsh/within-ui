import { type ComponentProps, type ReactNode } from 'react';
import { type DitherMatrix } from './matrices';
import { type DitherPalette } from './tokens';
export type ShaderUniformValue = number | readonly [number, number] | readonly [number, number, number] | readonly [number, number, number, number];
export type DitherUniforms = Readonly<Record<string, ShaderUniformValue>>;
export type DitherShaderState = 'fallback' | 'running' | 'paused' | 'static';
export interface DitherShaderProps extends Omit<ComponentProps<'div'>, 'children'> {
    field: string;
    uniforms?: DitherUniforms;
    matrix?: DitherMatrix;
    levels?: number;
    cell?: number;
    palette?: DitherPalette;
    speed?: number;
    animate?: boolean;
    fps?: number;
    stillTime?: number;
    fallback?: ReactNode;
}
export declare const DitherShader: ({ field, uniforms, matrix, levels, cell, palette, speed, animate, fps, stillTime, fallback, className, "aria-hidden": ariaHidden, ref, ...props }: DitherShaderProps) => import("react").JSX.Element;
