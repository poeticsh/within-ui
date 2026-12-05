'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from './cn'

interface HighlightPillState {
  top: number
  height: number
  visible: boolean
  instant: boolean
  danger: boolean
}

const HIDDEN_PILL: HighlightPillState = {
  top: 0,
  height: 0,
  visible: false,
  instant: true,
  danger: false,
}

function measureRelativeTo(el: HTMLElement, container: HTMLElement) {
  if (el.offsetHeight > 0) {
    let top = 0
    let node: HTMLElement | null = el
    while (node && node !== container) {
      top += node.offsetTop
      node = node.offsetParent as HTMLElement | null
    }
    if (node === container) {
      return { top, height: el.offsetHeight }
    }
  }
  const containerBox = container.getBoundingClientRect()
  const itemBox = el.getBoundingClientRect()
  return {
    top: itemBox.top - containerBox.top - container.clientTop + container.scrollTop,
    height: itemBox.height,
  }
}

export function HighlightPill({ className }: { className?: string | undefined }) {
  const pillRef = useRef<HTMLDivElement | null>(null)
  const [pill, setPill] = useState<HighlightPillState>(HIDDEN_PILL)

  useEffect(() => {
    const container = pillRef.current?.parentElement
    if (!container) return

    let pointerInside = false

    const hide = () => {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev))
    }

    const sync = () => {
      const active = container.querySelector<HTMLElement>('[data-highlighted]')
      if (!active) {
        if (!pointerInside) hide()
        return
      }
      const { top, height } = measureRelativeTo(active, container)
      const danger = active.hasAttribute('data-destructive')
      setPill((prev) =>
        prev.visible && prev.top === top && prev.height === height && prev.danger === danger
          ? prev
          : { top, height, visible: true, instant: !prev.visible, danger },
      )
    }

    const onPointerOver = () => {
      pointerInside = true
    }

    const onPointerMove = (event: PointerEvent) => {
      pointerInside = true
      const target = event.target
      if (target instanceof HTMLElement && target.closest('[data-disabled]')) {
        hide()
      }
    }

    const onPointerLeave = () => {
      pointerInside = false
      if (!container.querySelector('[data-highlighted]')) {
        hide()
      }
    }

    sync()
    container.addEventListener('pointerover', onPointerOver)
    container.addEventListener('mouseover', onPointerOver)
    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerleave', onPointerLeave)
    container.addEventListener('mouseleave', onPointerLeave)

    const observer = new MutationObserver(sync)
    observer.observe(container, {
      attributes: true,
      attributeFilter: ['data-highlighted', 'data-destructive'],
      subtree: true,
      childList: true,
    })

    return () => {
      observer.disconnect()
      container.removeEventListener('pointerover', onPointerOver)
      container.removeEventListener('mouseover', onPointerOver)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
      container.removeEventListener('mouseleave', onPointerLeave)
    }
  }, [])

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      data-highlight-pill=""
      data-visible={pill.visible ? '' : undefined}
      data-instant={pill.instant ? '' : undefined}
      data-tone={pill.danger ? 'danger' : undefined}
      className={cn(
        'poetic-highlight-pill pointer-events-none absolute inset-x-1 top-0 z-[-1] rounded-md',
        pill.danger ? 'bg-danger-soft' : 'bg-well',
        className,
      )}
      style={{
        transform: `translateY(${pill.top}px)`,
        height: `${pill.height}px`,
        opacity: pill.visible ? 1 : 0,
      }}
    />
  )
}
