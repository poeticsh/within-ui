import type { ReactNode } from 'react';
import type { BlockBackdrop } from './helpers';
export interface SpotlightMetric {
    value: string;
    delta?: string | undefined;
    deltaTone?: 'success' | 'accent' | 'neutral' | undefined;
    label?: string | undefined;
}
export interface SpotlightWaitlist {
    placeholder?: string | undefined;
    buttonLabel?: string | undefined;
    successMessage?: string | undefined;
    finePrint?: ReactNode | undefined;
    onSubmit?: ((email: string) => void | Promise<void>) | undefined;
}
export interface SpotlightSectionProps {
    id?: string | undefined;
    kicker?: ReactNode | undefined;
    title: ReactNode;
    body: ReactNode;
    link?: {
        label: string;
        href: string;
        onClick?: (() => void) | undefined;
    } | undefined;
    actions?: ReactNode | undefined;
    waitlist?: SpotlightWaitlist | undefined;
    mediaSide?: 'right' | 'left' | undefined;
    backdrop?: BlockBackdrop | undefined;
    imageSrc?: string | undefined;
    backdropNode?: ReactNode | undefined;
    media: ReactNode;
    metric?: SpotlightMetric | undefined;
    surface?: 'canvas' | 'well' | 'subtle' | undefined;
    className?: string | undefined;
}
export declare function SpotlightSection({ id, kicker, title, body, link, actions, waitlist, mediaSide, backdrop, imageSrc, backdropNode, media, metric, surface, className, }: SpotlightSectionProps): import("react").JSX.Element;
