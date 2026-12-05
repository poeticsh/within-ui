'use client'

import {
  createTooltipController,
  Tooltip as SdkTooltip,
  TooltipArrow as SdkTooltipArrow,
  TooltipContent as SdkTooltipContent,
  TooltipShortcut as SdkTooltipShortcut,
  TooltipTrigger as SdkTooltipTrigger,
  type TooltipController,
} from '@ui-sdk/react/tooltip'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react'
import { cn } from '../lib/cn'
import { PopupBubble } from './popup-bubble'

export {
  createTooltipController,
  SdkTooltip as Tooltip,
  SdkTooltipTrigger as TooltipTrigger,
}

export interface TooltipArrowProps
  extends Omit<ComponentProps<typeof SdkTooltipArrow>, 'className'> {
  className?: string | undefined
}

export function TooltipArrow({ className, ...props }: TooltipArrowProps) {
  return <SdkTooltipArrow className={cn(className)} {...props} />
}

export interface TooltipShortcutProps
  extends Omit<ComponentProps<typeof SdkTooltipShortcut>, 'className'> {
  className?: string | undefined
}

export function TooltipShortcut({ className, ...props }: TooltipShortcutProps) {
  return (
    <SdkTooltipShortcut
      className={cn('ml-1.5 inline-flex items-center font-mono text-[10px] opacity-65', className)}
      {...props}
    />
  )
}

export interface TooltipContentProps
  extends Omit<ComponentProps<typeof SdkTooltipContent>, 'className'> {
  className?: string | undefined
  arrow?: boolean | undefined
}

export function TooltipContent({
  className,
  arrow = true,
  sideOffset,
  collisionPadding = 10,
  arrowPadding = 10,
  children,
  ...props
}: TooltipContentProps) {
  const resolvedSideOffset = sideOffset ?? (arrow ? 8 : 6)

  return (
    <SdkTooltipContent
      sideOffset={resolvedSideOffset}
      collisionPadding={collisionPadding}
      arrowPadding={arrowPadding}
      className={cn(
        'isolate z-50 overflow-visible rounded-lg border border-transparent bg-transparent px-2.5 py-1.5 text-[11px] font-medium leading-snug text-primary-fg',
        className,
      )}
      {...props}
    >
      {typeof children === 'function' ? (
        (state) => (
          <>
            <PopupBubble tone="tooltip" arrow={arrow} />
            {children(state)}
          </>
        )
      ) : (
        <>
          <PopupBubble tone="tooltip" arrow={arrow} />
          {children}
        </>
      )}
    </SdkTooltipContent>
  )
}

interface TooltipGroupPayload {
  id: string
  content: ReactNode
  shortcut?: string | undefined
  getTriggerEl: () => HTMLElement | null
}

interface TooltipGroupContextValue {
  controller: TooltipController<TooltipGroupPayload>
  registerTrigger: (el: HTMLElement) => void
  unregisterTrigger: (el: HTMLElement) => void
}

const TooltipGroupContext = createContext<TooltipGroupContextValue | null>(null)

export interface TooltipGroupProps {
  children: ReactNode
  side?: ComponentProps<typeof SdkTooltipContent>['side']
  align?: ComponentProps<typeof SdkTooltipContent>['align']
  sideOffset?: number | undefined
  alignOffset?: number | undefined
  collisionPadding?: number | undefined
  arrowPadding?: number | undefined
  arrow?: boolean | undefined
  anchor?: 'trigger' | 'group' | undefined
  delay?: number | undefined
  closeDelay?: number | undefined
  disabled?: boolean | undefined
  contentClassName?: string | undefined
}

export function TooltipGroup({
  children,
  side = 'top',
  align = 'center',
  sideOffset,
  alignOffset,
  collisionPadding = 10,
  arrowPadding = 10,
  arrow = true,
  anchor = 'trigger',
  delay = 250,
  closeDelay = 100,
  disabled = false,
  contentClassName,
}: TooltipGroupProps) {
  const [controller] = useState(() => createTooltipController<TooltipGroupPayload>())
  const triggersRef = useRef<Set<HTMLElement>>(new Set())
  const contentRef = useRef<HTMLDivElement | null>(null)
  const isOpenRef = useRef(false)
  const prevPayloadIdRef = useRef<string | null>(null)
  const switchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [activePayload, setActivePayload] = useState<TooltipGroupPayload | undefined>(undefined)
  const [switching, setSwitching] = useState(false)

  const registerTrigger = useCallback((el: HTMLElement) => {
    triggersRef.current.add(el)
  }, [])

  const unregisterTrigger = useCallback((el: HTMLElement) => {
    triggersRef.current.delete(el)
  }, [])

  const groupAnchor = useMemo(() => {
    if (anchor !== 'group') return undefined
    return {
      getBoundingClientRect(): DOMRect {
        let left = Number.POSITIVE_INFINITY
        let top = Number.POSITIVE_INFINITY
        let right = Number.NEGATIVE_INFINITY
        let bottom = Number.NEGATIVE_INFINITY

        for (const el of triggersRef.current) {
          const r = el.getBoundingClientRect()
          if (r.width === 0 && r.height === 0) continue
          if (r.left < left) left = r.left
          if (r.top < top) top = r.top
          if (r.right > right) right = r.right
          if (r.bottom > bottom) bottom = r.bottom
        }

        if (!Number.isFinite(left)) {
          return {
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            width: 0,
            height: 0,
            x: 0,
            y: 0,
            toJSON() {
              return this
            },
          } as DOMRect
        }
        const width = right - left
        const height = bottom - top
        return {
          left,
          top,
          right,
          bottom,
          width,
          height,
          x: left,
          y: top,
          toJSON() {
            return this
          },
        } as DOMRect
      },
    }
  }, [anchor])

  const updateGroupArrowPosition = useCallback(() => {
    if (anchor !== 'group') return
    const contentEl = contentRef.current
    const triggerEl = activePayload?.getTriggerEl()
    if (!contentEl || !triggerEl) return

    const contentRect = contentEl.getBoundingClientRect()
    const triggerRect = triggerEl.getBoundingClientRect()
    if (contentRect.width === 0 && contentRect.height === 0) return

    const resolvedSide = contentEl.getAttribute('data-side') ?? 'top'
    const isVertical = resolvedSide === 'top' || resolvedSide === 'bottom'

    if (isVertical) {
      const target = triggerRect.left + triggerRect.width / 2 - contentRect.left
      const max = Math.max(arrowPadding, contentRect.width - arrowPadding)
      const clamped = Math.min(Math.max(target, arrowPadding), max)
      contentEl.style.setProperty('--poetic-group-arrow-pos', `${clamped}px`)
    } else {
      const target = triggerRect.top + triggerRect.height / 2 - contentRect.top
      const max = Math.max(arrowPadding, contentRect.height - arrowPadding)
      const clamped = Math.min(Math.max(target, arrowPadding), max)
      contentEl.style.setProperty('--poetic-group-arrow-pos', `${clamped}px`)
    }
  }, [anchor, activePayload, arrowPadding])

  useLayoutEffect(() => {
    if (anchor !== 'group' || !activePayload) return
    updateGroupArrowPosition()
    const frame = requestAnimationFrame(updateGroupArrowPosition)
    return () => cancelAnimationFrame(frame)
  }, [anchor, activePayload, updateGroupArrowPosition])

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) clearTimeout(switchTimerRef.current)
    }
  }, [])

  const ctx = useMemo<TooltipGroupContextValue>(
    () => ({ controller, registerTrigger, unregisterTrigger }),
    [controller, registerTrigger, unregisterTrigger],
  )

  const resolvedSideOffset = sideOffset ?? (arrow ? 8 : 6)

  return (
    <TooltipGroupContext.Provider value={ctx}>
      {children}
      <SdkTooltip
        controller={controller}
        delay={delay}
        closeDelay={closeDelay}
        disabled={disabled}
        onOpenChange={(open) => {
          isOpenRef.current = open
          if (!open) {
            prevPayloadIdRef.current = null
            setSwitching(false)
          }
        }}
        onPayloadChange={(rawPayload) => {
          const next = rawPayload as TooltipGroupPayload | undefined
          const prevId = prevPayloadIdRef.current

          if (isOpenRef.current && prevId && next && next.id !== prevId) {
            setSwitching(true)
            if (switchTimerRef.current) clearTimeout(switchTimerRef.current)
            switchTimerRef.current = setTimeout(() => {
              setSwitching(false)
            }, 220)
          } else {
            setSwitching(false)
          }

          prevPayloadIdRef.current = next?.id ?? null
          setActivePayload(next)
        }}
      >
        <SdkTooltipContent<TooltipGroupPayload>
          ref={contentRef}
          side={side}
          align={align}
          sideOffset={resolvedSideOffset}
          {...(alignOffset !== undefined ? { alignOffset } : {})}
          collisionPadding={collisionPadding}
          arrowPadding={arrowPadding}
          {...(groupAnchor !== undefined ? { anchor: groupAnchor } : {})}
          data-group-arrow={anchor === 'group' ? '' : undefined}
          data-switching={switching ? '' : undefined}
          className={cn(
            'isolate z-50 overflow-visible rounded-lg border border-transparent bg-transparent px-2.5 py-1.5 text-[11px] font-medium leading-snug text-primary-fg',
            contentClassName,
          )}
        >
          {(state) => {
            const payload = state.payload
            return (
              <>
                <PopupBubble tone="tooltip" arrow={arrow} />
                {payload ? (
                  <>
                    {payload.content}
                    {payload.shortcut ? (
                      <TooltipShortcut shortcut={payload.shortcut} />
                    ) : null}
                  </>
                ) : null}
              </>
            )
          }}
        </SdkTooltipContent>
      </SdkTooltip>
    </TooltipGroupContext.Provider>
  )
}

export interface TooltipGroupTriggerProps
  extends Omit<ComponentProps<typeof SdkTooltipTrigger>, 'controller' | 'payload'> {
  tooltip: ReactNode
  shortcut?: string | undefined
  id?: string | undefined
}

export function TooltipGroupTrigger({
  tooltip,
  shortcut,
  id: explicitId,
  ref,
  ...props
}: TooltipGroupTriggerProps) {
  const ctx = useContext(TooltipGroupContext)
  if (!ctx) {
    throw new Error('TooltipGroupTrigger must be used inside a TooltipGroup')
  }

  const generatedId = useId()
  const id = explicitId ?? generatedId
  const elRef = useRef<HTMLElement | null>(null)

  const setRef = useCallback(
    (node: HTMLButtonElement | null) => {
      if (elRef.current && elRef.current !== node) {
        ctx.unregisterTrigger(elRef.current)
      }
      elRef.current = node
      if (node) {
        ctx.registerTrigger(node)
      }
      if (typeof ref === 'function') {
        ref(node)
      } else if (ref && 'current' in ref) {
        ;(ref as { current: HTMLButtonElement | null }).current = node
      }
    },
    [ctx, ref],
  )

  useEffect(() => {
    return () => {
      if (elRef.current) {
        ctx.unregisterTrigger(elRef.current)
        elRef.current = null
      }
    }
  }, [ctx])

  const payload = useMemo<TooltipGroupPayload>(
    () => ({
      id,
      content: tooltip,
      shortcut,
      getTriggerEl: () => elRef.current,
    }),
    [id, tooltip, shortcut],
  )

  return (
    <SdkTooltipTrigger
      ref={setRef}
      controller={ctx.controller}
      payload={payload}
      {...props}
    />
  )
}
