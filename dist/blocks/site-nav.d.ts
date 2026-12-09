import type { ReactNode } from 'react';
export interface SiteNavLink {
    label: string;
    href: string;
    badge?: string | undefined;
    external?: boolean | undefined;
    onClick?: (() => void) | undefined;
}
export interface SiteNavProps {
    brand: ReactNode;
    brandHref?: string | undefined;
    brandLabel?: string | undefined;
    links?: readonly SiteNavLink[] | undefined;
    action?: ReactNode | undefined;
    sticky?: boolean | undefined;
    bordered?: boolean | undefined;
    className?: string | undefined;
}
export declare function SiteNav({ brand, brandHref, brandLabel, links, action, sticky, bordered, className, }: SiteNavProps): import("react").JSX.Element;
