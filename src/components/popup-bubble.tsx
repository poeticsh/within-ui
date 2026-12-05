'use client'

import { useLayoutEffect, useRef } from 'react'
import { buildBubblePath, type BubbleSide } from '../lib/bubble-path'

export type PopupBubbleTone = 'overlay' | 'tooltip'

export interface PopupBubbleProps {
  tone?: PopupBubbleTone | undefined
  arrow?: boolean | undefined
  arrowWidth?: number | undefined
  arrowHeight?: number | undefined
}

const PRESETS: Record<PopupBubbleTone, { arrowWidth: number; arrowHeight: number }> = {
  overlay: { arrowWidth: 20, arrowHeight: 6.5 },
  tooltip: { arrowWidth: 14, arrowHeight: 5 },
}

function parseSide(value: string | null): BubbleSide {
  if (value === 'bottom' || value === 'left' || value === 'right') return value
  return 'top'
}

function parseOffset(raw: string, edgeLength: number): number | undefined {
  const trimmed = raw.trim()
  if (!trimmed) return undefined
  if (trimmed.endsWith('%')) {
    const pct = Number.parseFloat(trimmed)
    return Number.isFinite(pct) ? (pct / 100) * edgeLength : undefined
  }
  const px = Number.parseFloat(trimmed)
  return Number.isFinite(px) ? px : undefined
}

export function PopupBubble({
  tone = 'overlay',
  arrow = true,
  arrowWidth,
  arrowHeight,
}: PopupBubbleProps) {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const pathRef = useRef<SVGPathElement | null>(null)

  const preset = PRESETS[tone]
  const resolvedArrowWidth = arrowWidth ?? preset.arrowWidth
  const resolvedArrowHeight = arrowHeight ?? preset.arrowHeight

  useLayoutEffect(() => {
    const svg = svgRef.current
    const path = pathRef.current
    const parent = svg?.parentElement
    if (!svg || !path || !parent) return

    const sync = () => {
      const width = parent.clientWidth || parent.offsetWidth
      const height = parent.clientHeight || parent.offsetHeight
      if (width === 0 || height === 0) return

      const side = parseSide(parent.getAttribute('data-side'))
      const edgeLength = side === 'top' || side === 'bottom' ? width : height
      const computed = getComputedStyle(parent)
      const radius = Number.parseFloat(computed.borderTopLeftRadius) || 0

      const rawOffset =
        parent.style.getPropertyValue('--poetic-group-arrow-pos') ||
        parent.style.getPropertyValue('--arrow-offset') ||
        computed.getPropertyValue('--arrow-offset')
      const arrowOffset = parseOffset(rawOffset, edgeLength)

      const d = buildBubblePath({
        width,
        height,
        radius,
        side,
        arrow,
        arrowOffset,
        arrowWidth: resolvedArrowWidth,
        arrowHeight: resolvedArrowHeight,
      })

      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
      path.setAttribute('d', d)
    }

    sync()

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null
    ro?.observe(parent)

    const mo =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(sync)
        : null
    mo?.observe(parent, {
      attributes: true,
      attributeFilter: ['data-side', 'style', 'class'],
    })

    return () => {
      ro?.disconnect()
      mo?.disconnect()
    }
  }, [arrow, resolvedArrowWidth, resolvedArrowHeight])

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      data-slot="popup-bubble"
      data-tone={tone}
      data-arrow={arrow ? '' : undefined}
      className="poetic-popup-bubble pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible"
    >
      <path ref={pathRef} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
