import type { ReactNode } from 'react';
import { type BlockBackdrop } from './helpers';
export interface BlockSectionProps {
    id?: string | undefined;
    kicker?: ReactNode | undefined;
    title?: ReactNode | undefined;
    titleSize?: 'editorial' | 'feature' | 'display' | undefined;
    subtitle?: ReactNode | undefined;
    headerEnd?: ReactNode | undefined;
    align?: 'start' | 'center' | undefined;
    surface?: 'canvas' | 'well' | 'subtle' | undefined;
    compact?: boolean | undefined;
    className?: string | undefined;
    innerClassName?: string | undefined;
    children: ReactNode;
}
export declare function BlockSection({ id, kicker, title, titleSize, subtitle, headerEnd, align, surface, compact, className, innerClassName, children, }: BlockSectionProps): import("react").JSX.Element;
export interface BackdropFrameProps {
    backdrop?: BlockBackdrop | undefined;
    imageSrc?: string | undefined;
    imageAlt?: string | undefined;
    backdropNode?: ReactNode | undefined;
    padding?: 'none' | 'sm' | 'md' | 'lg' | undefined;
    rounded?: 'lg' | 'xl' | '2xl' | undefined;
    className?: string | undefined;
    contentClassName?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function BackdropFrame({ backdrop, imageSrc, imageAlt, backdropNode, padding, rounded, className, contentClassName, children, }: BackdropFrameProps): import("react").JSX.Element;
export type WindowMockupLayout = 'sidebar' | 'icons' | 'top-tabs' | 'split' | 'reader';
export interface WindowMockupItem {
    id: string;
    label: string;
    badge?: string | undefined;
    active?: boolean | undefined;
    dimmed?: boolean | undefined;
}
export interface WindowMockupProps {
    title?: string | undefined;
    subtitle?: string | undefined;
    secondaryTitle?: string | undefined;
    layout?: WindowMockupLayout | undefined;
    chromeTint?: string | undefined;
    items?: readonly WindowMockupItem[] | undefined;
    pins?: readonly string[] | undefined;
    lines?: number | undefined;
    bleed?: boolean | undefined;
    showSpaceDots?: boolean | undefined;
    footerSlot?: ReactNode | undefined;
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function WindowMockup({ title, subtitle, secondaryTitle, layout, chromeTint, items, pins, lines, bleed, showSpaceDots, footerSlot, className, children, }: WindowMockupProps): import("react").JSX.Element;
