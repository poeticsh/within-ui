'use client'

import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../lib/cn'

/** A point in viewport coordinates with the height of the line it sits on (a caret, a link, a pointer). */
export interface FloatingAnchor {
  x: number
  y: number
  height: number
}

export type FloatingSide = 'top' | 'bottom'

export interface FloatingPreviewProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Read on every animation frame, so the preview follows scrolling and typing. `null` closes it. */
  anchor: (() => FloatingAnchor | null) | null
  side?: FloatingSide | undefined
  /** Gap between the anchor's line and the preview. */
  offset?: number | undefined
  /** Smallest distance kept from the viewport edge. */
  padding?: number | undefined
  children: ReactNode
}

export interface Spring {
  value: number
  velocity: number
}

const STIFFNESS = 420
const DAMPING = 32
const TILT_PER_VELOCITY = 0.012
const MAX_TILT = 6

/** Advances a damped spring toward `target` by `dt` seconds (semi-implicit Euler). */
export function stepSpring(s: Spring, target: number, dt: number, stiffness = STIFFNESS, damping = DAMPING): Spring {
  const velocity = s.velocity + (stiffness * (target - s.value) - damping * s.velocity) * dt
  return { value: s.value + velocity * dt, velocity }
}

/** Where the preview's top-left goes: centred on the anchor, above its line, flipped below or clamped when it would leave the viewport. */
export function placeFloating(
  anchor: FloatingAnchor,
  size: { width: number; height: number },
  viewport: { width: number; height: number },
  side: FloatingSide = 'top',
  offset = 10,
  padding = 8,
): { x: number; y: number; side: FloatingSide } {
  const above = anchor.y - offset - size.height
  const below = anchor.y + anchor.height + offset
  const fitsAbove = above >= padding
  const fitsBelow = below + size.height <= viewport.height - padding
  const placed: FloatingSide = side === 'top' ? (fitsAbove || !fitsBelow ? 'top' : 'bottom') : fitsBelow || !fitsAbove ? 'bottom' : 'top'
  const maxX = Math.max(padding, viewport.width - padding - size.width)
  const x = Math.min(Math.max(anchor.x - size.width / 2, padding), maxX)
  return { x, y: placed === 'top' ? above : below, side: placed }
}

const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * A card that floats beside a moving anchor on a spring and leans into its velocity.
 * Use it for caret previews (math, live links) and hover cards.
 */
export function FloatingPreview({
  anchor,
  side = 'top',
  offset = 10,
  padding = 8,
  className,
  style,
  children,
  ...props
}: FloatingPreviewProps) {
  const open = anchor !== null
  const [mounted, setMounted] = useState(open)
  const ref = useRef<HTMLDivElement | null>(null)
  const anchorRef = useRef(anchor)
  const lastChildren = useRef(children)
  const kick = useRef<() => void>(() => {})
  if (open) {
    anchorRef.current = anchor
    lastChildren.current = children
  }
  const openRef = useRef(open)
  openRef.current = open

  if (open && !mounted) setMounted(true)

  useLayoutEffect(() => {
    if (!mounted) return
    const el = ref.current
    if (!el) return
    let x: Spring | null = null
    let y: Spring = { value: 0, velocity: 0 }
    let tilt: Spring = { value: 0, velocity: 0 }
    let presence: Spring = { value: 0, velocity: 0 }
    let lastAnchor: FloatingAnchor | null = null
    let frame = 0
    let last = 0

    const tick = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000 || 1 / 60, 1 / 30)
      last = now
      const reduce = reducedMotion()
      const visible = openRef.current
      if (visible) lastAnchor = anchorRef.current?.() ?? lastAnchor
      if (!lastAnchor) {
        frame = 0
        if (!visible) setMounted(false)
        return
      }
      const target = placeFloating(
        lastAnchor,
        { width: el.offsetWidth, height: el.offsetHeight },
        { width: innerWidth, height: innerHeight },
        side,
        offset,
        padding,
      )
      if (!x || reduce) {
        x = { value: target.x, velocity: 0 }
        y = { value: target.y, velocity: 0 }
      } else {
        x = stepSpring(x, target.x, dt)
        y = stepSpring(y, target.y, dt)
      }
      const lean = reduce ? 0 : Math.max(-MAX_TILT, Math.min(MAX_TILT, -x.velocity * TILT_PER_VELOCITY))
      tilt = stepSpring(tilt, lean, dt, 600, 40)
      presence = reduce ? { value: visible ? 1 : 0, velocity: 0 } : stepSpring(presence, visible ? 1 : 0, dt, 500, 38)

      const scale = 0.94 + 0.06 * Math.min(presence.value, 1.02)
      el.dataset.side = target.side
      el.style.opacity = String(Math.max(0, Math.min(1, presence.value)))
      el.style.transformOrigin = target.side === 'top' ? '50% 100%' : '50% 0%'
      el.style.transform = `translate3d(${x.value}px, ${y.value}px, 0) rotate(${tilt.value}deg) scale(${scale})`

      const settled =
        Math.abs(x.velocity) + Math.abs(y.velocity) + Math.abs(tilt.value) + Math.abs(presence.velocity) < 0.05 &&
        Math.abs(presence.value - (visible ? 1 : 0)) < 0.01
      if (!visible && settled) {
        frame = 0
        setMounted(false)
        return
      }
      frame = settled ? 0 : requestAnimationFrame(tick)
    }

    kick.current = () => {
      if (!frame) {
        last = 0
        frame = requestAnimationFrame(tick)
      }
    }
    el.style.opacity = '0'
    // The top layer keeps the preview above modal dialogs, which a body portal cannot.
    if (typeof el.showPopover === 'function' && !el.matches(':popover-open')) {
      try {
        el.showPopover()
      } catch {}
    }
    kick.current()
    addEventListener('scroll', kick.current, true)
    addEventListener('resize', kick.current)
    const sizes = new ResizeObserver(() => kick.current())
    sizes.observe(el)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', kick.current, true)
      removeEventListener('resize', kick.current)
      sizes.disconnect()
      kick.current = () => {}
    }
  }, [mounted, side, offset, padding])

  // Every render may carry a moved anchor or new content, so wake the loop.
  useEffect(() => kick.current())

  if (!mounted || typeof document === 'undefined') return null
  return createPortal(
    <div
      ref={ref}
      popover="manual"
      {...props}
      data-state={open ? 'open' : 'closed'}
      className={cn(className)}
      style={{
        position: 'fixed',
        inset: '0 auto auto 0',
        margin: 0,
        border: 'none',
        overflow: 'visible',
        zIndex: 60,
        maxWidth: `calc(100vw - ${padding * 2}px)`,
        padding: '8px 12px',
        borderRadius: 12,
        background: 'var(--poetic-overlay)',
        boxShadow: 'var(--poetic-shadow-overlay), 0 0 0 var(--poetic-overlay-edge-width) var(--poetic-overlay-edge)',
        color: 'var(--poetic-ink)',
        pointerEvents: open ? undefined : 'none',
        willChange: 'transform, opacity',
        ...style,
      }}
    >
      {lastChildren.current}
    </div>,
    document.body,
  )
}
