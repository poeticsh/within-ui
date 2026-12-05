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

export { createTooltipController, SdkTooltip as Tooltip, SdkTooltipTrigger as TooltipTrigger }

const CONTENT_CLS =
  'isolate z-50 overflow-visible rounded-lg border border-transparent bg-transparent px-2.5 py-1.5 text-[11px] font-medium leading-snug text-primary-fg'

export interface TooltipArrowProps extends Omit<ComponentProps<typeof SdkTooltipArrow>, 'className'> { className?: string | undefined }
export function TooltipArrow({ className, ...props }: TooltipArrowProps) {
  return <SdkTooltipArrow className={cn(className)} {...props} />
}

export interface TooltipShortcutProps extends Omit<ComponentProps<typeof SdkTooltipShortcut>, 'className'> { className?: string | undefined }
export function TooltipShortcut({ className, ...props }: TooltipShortcutProps) {
  return <SdkTooltipShortcut className={cn('ml-1.5 inline-flex items-center font-mono text-[10px] opacity-65', className)} {...props} />
}

export interface TooltipContentProps extends Omit<ComponentProps<typeof SdkTooltipContent>, 'className'> {
  className?: string | undefined
  arrow?: boolean | undefined
}
export function TooltipContent({ className, arrow = true, sideOffset, collisionPadding = 10, arrowPadding = 10, children, ...props }: TooltipContentProps) {
  return (
    <SdkTooltipContent sideOffset={sideOffset ?? (arrow ? 8 : 6)} collisionPadding={collisionPadding} arrowPadding={arrowPadding} className={cn(CONTENT_CLS, className)} {...props}>
      {typeof children === 'function' ? (state) => <><PopupBubble tone="tooltip" arrow={arrow} />{children(state)}</> : <><PopupBubble tone="tooltip" arrow={arrow} />{children}</>}
    </SdkTooltipContent>
  )
}

interface TooltipGroupPayload { id: string; content: ReactNode; shortcut?: string | undefined; getTriggerEl: () => HTMLElement | null }
interface TooltipGroupCtx {
  controller: TooltipController<TooltipGroupPayload>
  registerTrigger: (el: HTMLElement) => void
  unregisterTrigger: (el: HTMLElement) => void
}
const TooltipGroupContext = createContext<TooltipGroupCtx | null>(null)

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
  const triggersRef = useRef(new Set<HTMLElement>())
  const contentRef = useRef<HTMLDivElement | null>(null)
  const isOpenRef = useRef(false)
  const prevIdRef = useRef<string | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [activePayload, setActivePayload] = useState<TooltipGroupPayload | undefined>(undefined)
  const [switching, setSwitching] = useState(false)

  const registerTrigger = useCallback((el: HTMLElement) => { triggersRef.current.add(el) }, [])
  const unregisterTrigger = useCallback((el: HTMLElement) => { triggersRef.current.delete(el) }, [])

  const groupAnchor = useMemo(() => {
    if (anchor !== 'group') return undefined
    return {
      getBoundingClientRect(): DOMRect {
        let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity
        for (const el of triggersRef.current) {
          const r = el.getBoundingClientRect()
          if (!r.width && !r.height) continue
          left = Math.min(left, r.left); top = Math.min(top, r.top)
          right = Math.max(right, r.right); bottom = Math.max(bottom, r.bottom)
        }
        const rect = Number.isFinite(left)
          ? { left, top, right, bottom, width: right - left, height: bottom - top, x: left, y: top }
          : { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0 }
        return { ...rect, toJSON() { return this } } as DOMRect
      },
    }
  }, [anchor])

  const updateArrow = useCallback(() => {
    if (anchor !== 'group') return
    const cEl = contentRef.current, tEl = activePayload?.getTriggerEl()
    if (!cEl || !tEl) return
    const cr = cEl.getBoundingClientRect(), tr = tEl.getBoundingClientRect()
    if (!cr.width && !cr.height) return
    const s = cEl.getAttribute('data-side') ?? 'top'
    const vert = s === 'top' || s === 'bottom'
    const target = vert ? tr.left + tr.width / 2 - cr.left : tr.top + tr.height / 2 - cr.top
    const span = vert ? cr.width : cr.height
    cEl.style.setProperty('--poetic-group-arrow-pos', `${Math.min(Math.max(target, arrowPadding), Math.max(arrowPadding, span - arrowPadding))}px`)
  }, [anchor, activePayload, arrowPadding])

  useLayoutEffect(() => {
    if (anchor !== 'group' || !activePayload) return
    updateArrow()
    const frame = requestAnimationFrame(updateArrow)
    return () => cancelAnimationFrame(frame)
  }, [anchor, activePayload, updateArrow])

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  const ctx = useMemo<TooltipGroupCtx>(() => ({ controller, registerTrigger, unregisterTrigger }), [controller, registerTrigger, unregisterTrigger])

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
          if (!open) { prevIdRef.current = null; setSwitching(false) }
        }}
        onPayloadChange={(raw) => {
          const next = raw as TooltipGroupPayload | undefined
          if (isOpenRef.current && prevIdRef.current && next && next.id !== prevIdRef.current) {
            setSwitching(true)
            if (timerRef.current) clearTimeout(timerRef.current)
            timerRef.current = setTimeout(() => setSwitching(false), 220)
          } else setSwitching(false)
          prevIdRef.current = next?.id ?? null
          setActivePayload(next)
        }}
      >
        <SdkTooltipContent<TooltipGroupPayload>
          ref={contentRef}
          side={side}
          align={align}
          sideOffset={sideOffset ?? (arrow ? 8 : 6)}
          {...(alignOffset !== undefined ? { alignOffset } : {})}
          collisionPadding={collisionPadding}
          arrowPadding={arrowPadding}
          {...(groupAnchor !== undefined ? { anchor: groupAnchor } : {})}
          data-group-arrow={anchor === 'group' ? '' : undefined}
          data-switching={switching ? '' : undefined}
          className={cn(CONTENT_CLS, contentClassName)}
        >
          {({ payload }) => (
            <>
              <PopupBubble tone="tooltip" arrow={arrow} />
              {payload && <>{payload.content}{payload.shortcut && <TooltipShortcut shortcut={payload.shortcut} />}</>}
            </>
          )}
        </SdkTooltipContent>
      </SdkTooltip>
    </TooltipGroupContext.Provider>
  )
}

export interface TooltipGroupTriggerProps extends Omit<ComponentProps<typeof SdkTooltipTrigger>, 'controller' | 'payload'> {
  tooltip: ReactNode
  shortcut?: string | undefined
  id?: string | undefined
}

export function TooltipGroupTrigger({ tooltip, shortcut, id: explicitId, ref, ...props }: TooltipGroupTriggerProps) {
  const ctx = useContext(TooltipGroupContext)
  if (!ctx) throw new Error('TooltipGroupTrigger must be used inside a TooltipGroup')
  const id = explicitId ?? useId()
  const elRef = useRef<HTMLElement | null>(null)

  const setRef = useCallback(
    (node: HTMLButtonElement | null) => {
      if (elRef.current && elRef.current !== node) ctx.unregisterTrigger(elRef.current)
      elRef.current = node
      if (node) ctx.registerTrigger(node)
      if (typeof ref === 'function') ref(node)
      else if (ref && 'current' in ref) (ref as { current: HTMLButtonElement | null }).current = node
    },
    [ctx, ref],
  )

  useEffect(() => () => { if (elRef.current) { ctx.unregisterTrigger(elRef.current); elRef.current = null } }, [ctx])
  const payload = useMemo<TooltipGroupPayload>(() => ({ id, content: tooltip, shortcut, getTriggerEl: () => elRef.current }), [id, tooltip, shortcut])

  return <SdkTooltipTrigger ref={setRef} controller={ctx.controller} payload={payload} {...props} />
}
