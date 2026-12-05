'use client'

import { cssColor, type DitherColor, type Rgba } from './tokens'

let probe: CanvasRenderingContext2D | null = null

const getProbe = () => {
  if (!probe) {
    const c = document.createElement('canvas')
    c.width = c.height = 1
    probe = c.getContext('2d', { willReadFrequently: true })
  }
  return probe
}

export const resolveColor = (value: DitherColor, el?: Element | null): Rgba => {
  const span = document.createElement('span')
  span.style.color = cssColor(value)
  span.style.display = 'none'
  ;(el ?? document.documentElement).append(span)
  const { color } = getComputedStyle(span)
  span.remove()
  const ctx = getProbe()
  if (!ctx) return [0, 0, 0, 1]
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255, a / 255]
}

export const readDitherCell = (el?: Element | null): number => {
  const value = Number.parseFloat(getComputedStyle(el ?? document.documentElement).getPropertyValue('--dither-cell'))
  return Number.isFinite(value) && value > 0 ? value : 3
}

const listeners = new Set<() => void>()
let observer: MutationObserver | null = null

export const subscribeToTheme = (listener: () => void): (() => void) => {
  listeners.add(listener)
  if (!observer) {
    observer = new MutationObserver(() => {
      for (const fn of listeners) fn()
    })
    observer.observe(document.documentElement, { attributeFilter: ['class', 'style', 'data-theme'], attributes: true })
  }
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      observer?.disconnect()
      observer = null
    }
  }
}
