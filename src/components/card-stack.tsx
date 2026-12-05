'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { cn } from '../lib/cn'

export type CardStackDirection = 'left' | 'right' | 'up' | 'down'

export interface LayeredCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onDragStart'> {
  layers?: 1 | 2 | 3 | undefined
  stageBackground?: string | undefined
  stageClassName?: string | undefined
  sheetClassName?: string | undefined
  footer?: ReactNode | undefined
  draggablePayload?: unknown | undefined
  onDragPayloadStart?: ((payload: unknown) => void) | undefined
  onDragPayloadEnd?: (() => void) | undefined
  interactive?: boolean | undefined
}

export function LayeredCard({
  layers = 2,
  stageBackground,
  stageClassName,
  sheetClassName,
  footer,
  draggablePayload,
  onDragPayloadStart,
  onDragPayloadEnd,
  interactive = true,
  className,
  children,
  ...props
}: LayeredCardProps) {
  const isDraggable = draggablePayload !== undefined
  return (
    <div
      data-slot="layered-card"
      draggable={isDraggable || undefined}
      onDragStart={
        isDraggable
          ? (e) => {
              try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('application/x-poetic-card', JSON.stringify(draggablePayload)) } catch {}
              e.currentTarget.setAttribute('data-dragging', '')
              onDragPayloadStart?.(draggablePayload)
            }
          : undefined
      }
      onDragEnd={isDraggable ? (e) => { e.currentTarget.removeAttribute('data-dragging'); onDragPayloadEnd?.() } : undefined}
      className={cn(
        'group flex flex-col overflow-hidden rounded-xl border border-transparent bg-surface text-left shadow-card transition-[box-shadow,transform,opacity] duration-200 ease-(--poetic-ease) data-dragging:opacity-55',
        interactive && 'cursor-pointer hover:shadow-card-hover',
        isDraggable && 'cursor-grab active:cursor-grabbing',
        className,
      )}
      {...props}
    >
      <div className={cn('relative h-40 w-full overflow-hidden bg-well/65', stageClassName)} style={stageBackground ? { background: stageBackground } : undefined}>
        {layers >= 3 && <div aria-hidden="true" className="pointer-events-none absolute inset-x-7 top-1.5 bottom-0 rounded-t-[10px] border border-b-0 border-border bg-surface-subtle opacity-70 transition-transform duration-200 ease-(--poetic-ease) group-hover:-translate-y-0.5 motion-reduce:transition-none" />}
        {layers >= 2 && <div aria-hidden="true" className="pointer-events-none absolute top-2.5 right-3.5 left-6 bottom-0 rounded-t-[10px] border border-b-0 border-border bg-surface-subtle transition-transform duration-200 ease-(--poetic-ease) group-hover:-translate-y-0.5 motion-reduce:transition-none" />}
        <div className={cn('absolute top-4 right-5 left-3.5 bottom-0 flex flex-col overflow-hidden rounded-t-[10px] border border-b-0 border-border bg-surface-raised p-3 shadow-control transition-transform duration-200 ease-(--poetic-ease) group-hover:-translate-y-1 motion-reduce:transition-none', sheetClassName)}>
          {children}
        </div>
      </div>
      {footer && <div className="px-3 py-2.5">{footer}</div>}
    </div>
  )
}

export interface CardStackItemMeta { index: number; isTop: boolean; isDragging: boolean; dragX: number; dragY: number }

export interface CardStackProps<T> {
  items: readonly T[]
  getKey: (item: T) => string
  getLabel?: ((item: T) => string) | undefined
  renderItem: (item: T, meta: CardStackItemMeta) => ReactNode
  maxVisible?: number | undefined
  swipeThreshold?: number | undefined
  allowVerticalSwipe?: boolean | undefined
  dropTargetSelector?: string | undefined
  onSwipe?: ((item: T, direction: CardStackDirection) => void) | undefined
  onCycle?: ((item: T, nextItems: T[]) => void) | undefined
  onDropTarget?: ((item: T, targetId: string) => void) | undefined
  empty?: ReactNode | undefined
  'aria-label'?: string | undefined
  className?: string | undefined
  cardClassName?: string | undefined
}

export function CardStack<T>({
  items,
  getKey,
  getLabel,
  renderItem,
  maxVisible = 3,
  swipeThreshold = 96,
  allowVerticalSwipe = false,
  dropTargetSelector = '[data-poetic-drop-target]',
  onSwipe,
  onCycle,
  onDropTarget,
  empty,
  'aria-label': ariaLabel = 'Card stack',
  className,
  cardClassName,
}: CardStackProps<T>) {
  const pointerIdRef = useRef<number | null>(null)
  const originRef = useRef({ x: 0, y: 0 })
  const activeTargetRef = useRef<Element | null>(null)
  const [dragging, setDragging] = useState(false)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [announcement, setAnnouncement] = useState('')

  const announce = useCallback((msg: string) => { setAnnouncement(''); queueMicrotask(() => setAnnouncement(msg)) }, [])
  const clearDrop = useCallback(() => { activeTargetRef.current?.removeAttribute('data-drop-active'); activeTargetRef.current = null }, [])
  const findDrop = useCallback(
    (x: number, y: number) => {
      if (!onDropTarget || typeof document.elementsFromPoint !== 'function') return null
      for (const el of document.elementsFromPoint(x, y)) {
        const m = el.closest(dropTargetSelector)
        if (m) return m
      }
      return null
    },
    [dropTargetSelector, onDropTarget],
  )

  const cycleTop = useCallback(
    (direction?: CardStackDirection) => {
      const top = items[0]
      if (!top) return
      const label = getLabel?.(top) ?? getKey(top)
      if (direction && onSwipe) { onSwipe(top, direction); announce(`Swiped ${label} ${direction}`) }
      if (onCycle) { onCycle(top, [...items.slice(1), top]); if (!direction) announce(`Sent ${label} to back of stack`) }
    },
    [announce, getKey, getLabel, items, onCycle, onSwipe],
  )

  const resetDrag = useCallback(() => {
    pointerIdRef.current = null; setDragging(false); setOffset({ x: 0, y: 0 }); clearDrop()
    document.documentElement.removeAttribute('data-poetic-dragging')
  }, [clearDrop])

  useEffect(() => {
    if (!dragging) return
    const onMove = (e: PointerEvent) => {
      if (pointerIdRef.current !== e.pointerId) return
      setOffset({ x: e.clientX - originRef.current.x, y: e.clientY - originRef.current.y })
      const target = findDrop(e.clientX, e.clientY)
      if (target !== activeTargetRef.current) {
        clearDrop()
        if (target) { target.setAttribute('data-drop-active', ''); activeTargetRef.current = target }
      }
    }
    const onUp = (e: PointerEvent) => {
      if (pointerIdRef.current !== e.pointerId) return
      const dx = e.clientX - originRef.current.x, dy = e.clientY - originRef.current.y
      const target = findDrop(e.clientX, e.clientY), top = items[0]
      resetDrag()
      if (!top) return
      const targetId = target?.getAttribute('data-poetic-drop-target')
      if (targetId && onDropTarget) {
        onDropTarget(top, targetId)
        announce(`Dropped ${getLabel?.(top) ?? getKey(top)} onto ${targetId}`)
        return
      }
      if (Math.abs(dx) >= swipeThreshold && Math.abs(dx) >= Math.abs(dy)) cycleTop(dx > 0 ? 'right' : 'left')
      else if (allowVerticalSwipe && Math.abs(dy) >= swipeThreshold && Math.abs(dy) > Math.abs(dx)) cycleTop(dy > 0 ? 'down' : 'up')
    }
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); resetDrag(); announce('Drag canceled') } }
    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerup', onUp)
    document.addEventListener('pointercancel', resetDrag)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointercancel', resetDrag)
      window.removeEventListener('keydown', onKey)
    }
  }, [allowVerticalSwipe, announce, clearDrop, cycleTop, dragging, findDrop, getKey, getLabel, items, onDropTarget, resetDrag, swipeThreshold])

  const handlePointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !items.length) return
    pointerIdRef.current = e.pointerId
    originRef.current = { x: e.clientX, y: e.clientY }
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch {}
    document.documentElement.setAttribute('data-poetic-dragging', '')
    setDragging(true); setOffset({ x: 0, y: 0 })
  }, [items.length])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (!items.length) return
      if (e.key === 'ArrowRight') { e.preventDefault(); cycleTop('right') }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); cycleTop('left') }
      else if (allowVerticalSwipe && e.key === 'ArrowUp') { e.preventDefault(); cycleTop('up') }
      else if (allowVerticalSwipe && e.key === 'ArrowDown') { e.preventDefault(); cycleTop('down') }
      else if ((e.key === ' ' || e.key === 'Enter') && onCycle) { e.preventDefault(); cycleTop() }
    },
    [allowVerticalSwipe, cycleTop, items.length, onCycle],
  )

  if (!items.length) {
    return <div role="region" aria-label={ariaLabel} data-slot="card-stack" className={cn('relative flex min-h-44 items-center justify-center', className)}>{empty ?? null}</div>
  }

  const visible = items.slice(0, Math.max(1, maxVisible))
  const dragProgress = Math.min(1, Math.hypot(offset.x, offset.y) / Math.max(1, swipeThreshold))

  return (
    <div role="region" aria-label={ariaLabel} data-slot="card-stack" data-dragging={dragging ? '' : undefined} className={cn('relative min-h-52 w-full select-none', className)}>
      <div role="status" aria-live="polite" className="sr-only">{announcement}</div>
      {[...visible].reverse().map((item, revIdx) => {
        const depth = visible.length - 1 - revIdx
        const isTop = depth === 0
        const scale = isTop ? (dragging ? 1.01 : 1) : 1 - depth * 0.04 + dragProgress * 0.04
        const ty = isTop ? offset.y : -depth * 8 + dragProgress * 8
        const tx = isTop ? offset.x : 0
        const rot = isTop && dragging ? Math.max(-8, Math.min(8, offset.x * 0.04)) : 0
        return (
          <div
            key={getKey(item)}
            data-slot="card-stack-item"
            data-top={isTop ? '' : undefined}
            data-depth={depth}
            data-dragging={isTop && dragging ? '' : undefined}
            tabIndex={isTop ? 0 : -1}
            aria-label={isTop ? getLabel?.(item) : undefined}
            onPointerDown={isTop ? handlePointerDown : undefined}
            onKeyDown={isTop ? handleKeyDown : undefined}
            style={{
              zIndex: visible.length - depth,
              transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale}) rotate(${rot}deg)`,
              opacity: isTop ? 1 : Math.max(0.55, 1 - depth * 0.16),
              ...(isTop ? { touchAction: 'none', WebkitUserSelect: 'none', userSelect: 'none' } : {}),
            }}
            className={cn(
              'absolute inset-0 rounded-2xl border border-transparent bg-surface p-4 text-ink shadow-card outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
              isTop && 'cursor-grab bg-surface-raised shadow-card-hover active:cursor-grabbing',
              isTop && dragging && 'shadow-overlay',
              !dragging && 'transition-[transform,opacity,box-shadow] duration-260 ease-(--poetic-ease) motion-reduce:transition-none',
              cardClassName,
            )}
          >
            {renderItem(item, { index: depth, isTop, isDragging: isTop && dragging, dragX: isTop ? offset.x : 0, dragY: isTop ? offset.y : 0 })}
          </div>
        )
      })}
    </div>
  )
}
