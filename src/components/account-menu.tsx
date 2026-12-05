'use client'

import { PopoverContent as SdkPopoverContent } from '@ui-sdk/react/popover'
import { Fragment, useCallback, useRef, useState, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Icon } from './icon'
import { Popover, PopoverTitle, PopoverTrigger } from './popover'
import { PopupBubble } from './popup-bubble'
import { Separator } from './separator'

export type AccountWorkspace = 'personal' | 'studio' | 'team'
export type AccountMenuAction = 'profile' | 'preferences' | 'billing' | 'help' | 'signout'

export interface AccountMenuItem {
  id: string
  label: string
  description?: string | undefined
  checked?: boolean | undefined
  trailing?: ReactNode | undefined
  tone?: 'default' | 'danger' | undefined
  disabled?: boolean | undefined
  closeOnSelect?: boolean | undefined
  testId?: string | undefined
  onSelect?: (() => void) | undefined
}

export interface AccountMenuSection {
  id?: string | undefined
  items: AccountMenuItem[]
}

export interface AccountMenuProps {
  initial?: string | undefined
  trigger?: ReactNode | undefined
  triggerTestId?: string | undefined
  userLabel?: string | undefined
  sections?: AccountMenuSection[] | undefined
  workspace?: AccountWorkspace | undefined
  defaultWorkspace?: AccountWorkspace | undefined
  onWorkspaceChange?: ((workspace: AccountWorkspace) => void) | undefined
  onAction?: ((action: AccountMenuAction) => void) | undefined
  open?: boolean | undefined
  defaultOpen?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
  side?: 'top' | 'right' | 'bottom' | 'left' | undefined
  align?: 'start' | 'center' | 'end' | undefined
  disabled?: boolean | undefined
  className?: string | undefined
  contentClassName?: string | undefined
}

function CheckIcon({ visible }: { visible: boolean }) {
  return (
    <Icon
      name="checkmark"
      size={14}
      data-checked={visible ? '' : undefined}
      className={cn(
        'poetic-account-check ml-auto text-ink',
        visible ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-50',
      )}
    />
  )
}

interface HighlightRect {
  top: number
  height: number
  visible: boolean
  instant: boolean
}

function HoverGroup({
  children,
  className,
}: {
  children: (handlers: {
    onItemEnter: (el: HTMLElement) => void
    onItemFocus: (el: HTMLElement) => void
  }) => ReactNode
  className?: string | undefined
}) {
  const groupRef = useRef<HTMLDivElement | null>(null)
  const [rect, setRect] = useState<HighlightRect>({
    top: 0,
    height: 0,
    visible: false,
    instant: true,
  })

  const moveTo = useCallback((el: HTMLElement) => {
    const group = groupRef.current
    if (!group) return
    let top: number
    let height: number
    if (el.offsetHeight > 0) {
      top = 0
      let node: HTMLElement | null = el
      while (node && node !== group) {
        top += node.offsetTop
        node = node.offsetParent as HTMLElement | null
      }
      height = el.offsetHeight
    } else {
      const groupBox = group.getBoundingClientRect()
      const itemBox = el.getBoundingClientRect()
      top = itemBox.top - groupBox.top
      height = itemBox.height
    }
    setRect((prev) => ({
      top,
      height,
      visible: true,
      instant: !prev.visible,
    }))
  }, [])

  const hide = useCallback(() => {
    setRect((prev) => (prev.visible ? { ...prev, visible: false } : prev))
  }, [])

  return (
    <div
      ref={groupRef}
      onPointerLeave={hide}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          hide()
        }
      }}
      className={cn('relative', className)}
    >
      <div
        aria-hidden="true"
        data-visible={rect.visible ? '' : undefined}
        data-instant={rect.instant ? '' : undefined}
        className="poetic-account-hover-pill pointer-events-none absolute inset-x-1 top-0 z-[1] rounded-xl bg-ink/[0.06]"
        style={{
          transform: `translateY(${rect.top}px)`,
          height: `${rect.height}px`,
          opacity: rect.visible ? 1 : 0,
        }}
      />
      {children({ onItemEnter: moveTo, onItemFocus: moveTo })}
    </div>
  )
}

const WORKSPACE_ITEMS: {
  id: AccountWorkspace
  label: string
}[] = [
  { id: 'personal', label: 'Personal' },
  { id: 'studio', label: 'Studio' },
  { id: 'team', label: 'Team' },
]

export function AccountMenu({
  initial = 'J',
  trigger,
  triggerTestId,
  userLabel = 'Account menu',
  sections,
  workspace: controlledWorkspace,
  defaultWorkspace = 'personal',
  onWorkspaceChange,
  onAction,
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
  side = 'bottom',
  align = 'end',
  disabled = false,
  className,
  contentClassName,
}: AccountMenuProps) {
  const [uncontrolledWorkspace, setUncontrolledWorkspace] =
    useState<AccountWorkspace>(defaultWorkspace)
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false)

  const workspace = controlledWorkspace ?? uncontrolledWorkspace
  const isOpen = controlledOpen ?? uncontrolledOpen

  function handleOpenChange(next: boolean) {
    if (controlledOpen === undefined) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  function selectWorkspace(next: AccountWorkspace) {
    if (controlledWorkspace === undefined) setUncontrolledWorkspace(next)
    onWorkspaceChange?.(next)
  }

  function triggerAction(action: AccountMenuAction) {
    onAction?.(action)
    handleOpenChange(false)
  }

  const resolvedSections: AccountMenuSection[] = sections ?? [
    {
      id: 'workspaces',
      items: WORKSPACE_ITEMS.map((item) => ({
        id: item.id,
        label: item.label,
        checked: workspace === item.id,
        closeOnSelect: false,
        onSelect: () => selectWorkspace(item.id),
      })),
    },
    {
      id: 'account',
      items: [
        { id: 'profile', label: 'Profile', onSelect: () => triggerAction('profile') },
        { id: 'preferences', label: 'Preferences', onSelect: () => triggerAction('preferences') },
      ],
    },
    {
      id: 'session',
      items: [
        { id: 'billing', label: 'Billing', onSelect: () => triggerAction('billing') },
        { id: 'help', label: 'Help', onSelect: () => triggerAction('help') },
        { id: 'signout', label: 'Sign out', onSelect: () => triggerAction('signout') },
      ],
    },
  ]

  const visibleSections = resolvedSections.filter((section) => section.items.length > 0)

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        disabled={disabled}
        aria-label={userLabel}
        data-testid={triggerTestId}
        className={cn(
          'group relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent bg-surface p-[2.5px] shadow-control transition-[box-shadow,scale] duration-200 ease-(--poetic-ease) will-change-[scale] select-none hover:shadow-control-hover enabled:active:scale-(--poetic-press-scale) enabled:active:duration-75 motion-reduce:active:scale-100 data-open:shadow-[0_0_0_1.5px_var(--poetic-ink),0_1px_2px_0_oklch(0_0_0/0.10)] data-disabled:cursor-not-allowed data-disabled:opacity-50',
          className,
        )}
      >
        {trigger ?? (
          <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-well text-xs font-semibold leading-none text-ink transition-colors duration-150 group-hover:bg-well-focus">
            {initial}
          </span>
        )}
      </PopoverTrigger>

      <SdkPopoverContent
        data-account-menu=""
        side={side}
        align={align}
        sideOffset={10}
        alignOffset={align === 'center' ? 0 : -12}
        collisionPadding={12}
        arrowPadding={16}
        className={cn(
          'isolate z-50 w-52 overflow-visible rounded-2xl border border-transparent bg-transparent p-0 text-ink',
          contentClassName,
        )}
      >
        <PopupBubble tone="overlay" />
        <PopoverTitle className="sr-only">{userLabel}</PopoverTitle>
        <div className="max-h-(--available-height) overscroll-contain overflow-x-hidden overflow-y-auto rounded-[inherit]">
          <HoverGroup>
            {({ onItemEnter, onItemFocus }) => (
              <>
                {visibleSections.map((section, sectionIndex) => (
                  <Fragment key={section.id ?? sectionIndex}>
                    {sectionIndex > 0 ? <Separator className="relative z-0" /> : null}
                    <div className="flex flex-col p-1">
                      {section.items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          disabled={item.disabled}
                          aria-pressed={item.checked !== undefined ? item.checked : undefined}
                          data-testid={item.testId}
                          onPointerEnter={(e) => {
                            if (!item.disabled) onItemEnter(e.currentTarget)
                          }}
                          onFocus={(e) => {
                            if (!item.disabled) onItemFocus(e.currentTarget)
                          }}
                          onClick={() => {
                            item.onSelect?.()
                            if (item.closeOnSelect !== false) handleOpenChange(false)
                          }}
                          className={cn(
                            'relative z-10 flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-[13px] font-normal tracking-[-0.01em] text-ink transition-transform duration-150 ease-out select-none active:scale-(--poetic-press-scale) motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-40',
                            item.tone === 'danger' && 'text-danger-ink',
                          )}
                        >
                          {item.description ? (
                            <span className="flex min-w-0 flex-1 flex-col">
                              <span className="truncate">{item.label}</span>
                              <span className="truncate text-[11px] leading-tight text-ink-muted">
                                {item.description}
                              </span>
                            </span>
                          ) : (
                            <span>{item.label}</span>
                          )}
                          {item.trailing}
                          {item.checked !== undefined ? <CheckIcon visible={item.checked} /> : null}
                        </button>
                      ))}
                    </div>
                  </Fragment>
                ))}
              </>
            )}
          </HoverGroup>
        </div>
      </SdkPopoverContent>
    </Popover>
  )
}
