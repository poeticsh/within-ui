import type { ReactNode } from 'react';
import { type BlockBackdrop } from './helpers';
export interface FeatureCarouselItem {
    id: string;
    title: string;
    icon?: ReactNode | undefined;
    backdrop?: BlockBackdrop | undefined;
    imageSrc?: string | undefined;
    backdropNode?: ReactNode | undefined;
    bleed?: boolean | undefined;
    visual: ReactNode;
    captionLead: string;
    captionBody?: string | undefined;
    shortcut?: string | undefined;
}
export interface FeatureCarouselProps {
    id?: string | undefined;
    kicker?: ReactNode | undefined;
    title: ReactNode;
    subtitle?: ReactNode | undefined;
    items: readonly FeatureCarouselItem[];
    showCounter?: boolean | undefined;
    surface?: 'canvas' | 'well' | 'subtle' | undefined;
    className?: string | undefined;
}
export declare function FeatureCarousel({ id, kicker, title, subtitle, items, showCounter, surface, className, }: FeatureCarouselProps): import("react").JSX.Element;
