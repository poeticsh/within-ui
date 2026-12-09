import type { ReactNode } from 'react';
export interface ReleaseEntry {
    version: string;
    date: string;
    title: string;
    added?: number | undefined;
    fixed?: number | undefined;
    summary?: string | undefined;
    href?: string | undefined;
}
export interface ReleaseBandProps {
    id?: string | undefined;
    kicker?: ReactNode | undefined;
    title: ReactNode;
    body: ReactNode;
    actions?: ReactNode | undefined;
    releasesTitle?: string | undefined;
    releases: readonly ReleaseEntry[];
    surface?: 'canvas' | 'well' | 'subtle' | undefined;
    className?: string | undefined;
}
export declare function ReleaseBand({ id, kicker, title, body, actions, releasesTitle, releases, surface, className, }: ReleaseBandProps): import("react").JSX.Element;
