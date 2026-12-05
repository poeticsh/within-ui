import { Avatar as SdkAvatar, AvatarFallback as SdkAvatarFallback, AvatarImage as SdkAvatarImage } from '@ui-sdk/react/avatar';
import type { ComponentProps, ReactNode } from 'react';
import { type DewTone } from '../lib/dew';
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg';
export declare function avatarInitials(name?: string | undefined): string;
export declare function avatarToneClass(seed?: string | undefined): string;
export interface AvatarProps extends Omit<ComponentProps<typeof SdkAvatar>, 'className' | 'children'> {
    src?: string | undefined;
    alt?: string | undefined;
    name?: string | undefined;
    initials?: string | undefined;
    size?: AvatarSize | undefined;
    tone?: DewTone | undefined;
    deterministicColor?: boolean | undefined;
    className?: string | undefined;
    children?: ReactNode | undefined;
}
export declare function Avatar({ src, alt, name, initials, size, tone, deterministicColor, className, children, ...props }: AvatarProps): import("react").JSX.Element;
export interface AvatarImageProps extends Omit<ComponentProps<typeof SdkAvatarImage>, 'className'> {
    className?: string | undefined;
}
export declare function AvatarImage({ className, ...props }: AvatarImageProps): import("react").JSX.Element;
export interface AvatarFallbackProps extends Omit<ComponentProps<typeof SdkAvatarFallback>, 'className'> {
    className?: string | undefined;
}
export declare function AvatarFallback({ className, ...props }: AvatarFallbackProps): import("react").JSX.Element;
