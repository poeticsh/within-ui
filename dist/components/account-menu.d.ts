import { type ReactNode } from 'react';
export type AccountWorkspace = 'personal' | 'studio' | 'team';
export type AccountMenuAction = 'profile' | 'preferences' | 'billing' | 'help' | 'signout';
export interface AccountMenuItem {
    id: string;
    label: string;
    description?: string | undefined;
    checked?: boolean | undefined;
    trailing?: ReactNode | undefined;
    tone?: 'default' | 'danger' | undefined;
    disabled?: boolean | undefined;
    closeOnSelect?: boolean | undefined;
    testId?: string | undefined;
    onSelect?: (() => void) | undefined;
}
export interface AccountMenuSection {
    id?: string | undefined;
    items: AccountMenuItem[];
}
export interface AccountMenuProps {
    initial?: string | undefined;
    trigger?: ReactNode | undefined;
    triggerTestId?: string | undefined;
    userLabel?: string | undefined;
    sections?: AccountMenuSection[] | undefined;
    workspace?: AccountWorkspace | undefined;
    defaultWorkspace?: AccountWorkspace | undefined;
    onWorkspaceChange?: ((workspace: AccountWorkspace) => void) | undefined;
    onAction?: ((action: AccountMenuAction) => void) | undefined;
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    onOpenChange?: ((open: boolean) => void) | undefined;
    side?: 'top' | 'right' | 'bottom' | 'left' | undefined;
    align?: 'start' | 'center' | 'end' | undefined;
    disabled?: boolean | undefined;
    className?: string | undefined;
    contentClassName?: string | undefined;
}
export declare function AccountMenu({ initial, trigger, triggerTestId, userLabel, sections, workspace: controlledWs, defaultWorkspace, onWorkspaceChange, onAction, open: controlledOpen, defaultOpen, onOpenChange, side, align, disabled, className, contentClassName, }: AccountMenuProps): import("react").JSX.Element;
