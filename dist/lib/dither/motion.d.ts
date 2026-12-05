import { type RefObject } from 'react';
export declare const usePrefersReducedMotion: () => boolean;
export declare const useInView: (ref: RefObject<Element | null>, rootMargin?: string) => boolean;
export type FrameLoopState = 'running' | 'paused' | 'static';
export type FrameLoopCallback = (time: number, delta: number) => void;
export interface FrameLoopOptions {
    target?: RefObject<Element | null>;
    enabled?: boolean;
    fps?: number;
    stillTime?: number;
}
export declare const useFrameLoop: (callback: FrameLoopCallback, { target, enabled, fps, stillTime }?: FrameLoopOptions) => FrameLoopState;
