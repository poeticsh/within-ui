import type { ReactNode } from 'react';
import { type BlockBackdrop } from './helpers';
export interface InteractiveStageMode {
    id: string;
    label: string;
    icon?: ReactNode | undefined;
    stage: ReactNode;
}
export interface InteractiveStageProps {
    id?: string | undefined;
    kicker?: ReactNode | undefined;
    title: ReactNode;
    subtitle?: ReactNode | undefined;
    modes: readonly InteractiveStageMode[];
    defaultModeId?: string | undefined;
    value?: string | undefined;
    onValueChange?: ((modeId: string) => void) | undefined;
    backdrop?: BlockBackdrop | undefined;
    imageSrc?: string | undefined;
    backdropNode?: ReactNode | undefined;
    fullBleed?: boolean | undefined;
    className?: string | undefined;
}
export declare function InteractiveStage({ id, kicker, title, subtitle, modes, defaultModeId, value, onValueChange, backdrop, imageSrc, backdropNode, fullBleed, className, }: InteractiveStageProps): import("react").JSX.Element;
