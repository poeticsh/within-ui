import type { ReactNode } from 'react';
import type { BlockBackdrop } from './helpers';
export interface HeroAnnouncement {
    badge?: string | undefined;
    label: string;
    href?: string | undefined;
    onClick?: (() => void) | undefined;
}
export interface FramedHeroProps {
    id?: string | undefined;
    announcement?: HeroAnnouncement | undefined;
    title: ReactNode;
    subtitle?: ReactNode | undefined;
    actions?: ReactNode | undefined;
    meta?: ReactNode | undefined;
    backdrop?: BlockBackdrop | undefined;
    imageSrc?: string | undefined;
    imageAlt?: string | undefined;
    backdropNode?: ReactNode | undefined;
    media?: ReactNode | undefined;
    align?: 'center' | 'start' | undefined;
    className?: string | undefined;
}
export declare function FramedHero({ id, announcement, title, subtitle, actions, meta, backdrop, imageSrc, imageAlt, backdropNode, media, align, className, }: FramedHeroProps): import("react").JSX.Element;
