import type { ReactNode } from 'react';
export interface SiteFooterLink {
    label: string;
    href: string;
    external?: boolean | undefined;
}
export interface SiteFooterColumn {
    heading: string;
    links: readonly SiteFooterLink[];
}
export interface SiteFooterProps {
    brand?: ReactNode | undefined;
    tagline?: ReactNode | undefined;
    meta?: ReactNode | undefined;
    actions?: ReactNode | undefined;
    columns?: readonly SiteFooterColumn[] | undefined;
    copyright?: ReactNode | undefined;
    bottomEnd?: ReactNode | undefined;
    className?: string | undefined;
}
export declare function SiteFooter({ brand, tagline, meta, actions, columns, copyright, bottomEnd, className, }: SiteFooterProps): import("react").JSX.Element;
