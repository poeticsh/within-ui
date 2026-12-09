import type { ReactNode } from 'react';
import type { BlockBackdrop } from './helpers';
export interface DownloadModalProps {
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    onOpenChange?: ((open: boolean) => void) | undefined;
    trigger?: ReactNode | undefined;
    backdrop?: BlockBackdrop | undefined;
    imageSrc?: string | undefined;
    backdropNode?: ReactNode | undefined;
    appIcon?: ReactNode | undefined;
    lead: string;
    description: string;
    emailPlaceholder?: string | undefined;
    finePrint?: ReactNode | undefined;
    primaryLabel?: string | undefined;
    skipLabel?: string | undefined;
    onDownload?: ((email?: string) => void | Promise<void>) | undefined;
    onSkip?: (() => void | Promise<void>) | undefined;
    className?: string | undefined;
}
export declare function DownloadModal({ open, defaultOpen, onOpenChange, trigger, backdrop, imageSrc, backdropNode, appIcon, lead, description, emailPlaceholder, finePrint, primaryLabel, skipLabel, onDownload, onSkip, className, }: DownloadModalProps): import("react").JSX.Element;
