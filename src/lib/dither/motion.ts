'use client'

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
const subscribeReduced = (cb: () => void) => {
  const q = window.matchMedia(REDUCED_QUERY)
  q.addEventListener('change', cb)
  return () => q.removeEventListener('change', cb)
}

export const usePrefersReducedMotion = (): boolean =>
  useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED_QUERY).matches, () => false)

const subscribeVis = (cb: () => void) => {
  document.addEventListener('visibilitychange', cb)
  return () => document.removeEventListener('visibilitychange', cb)
}

export const useInView = (ref: RefObject<Element | null>, rootMargin = '120px'): boolean => {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setInView(e?.isIntersecting ?? false), { rootMargin })
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref, rootMargin])
  return inView
}

export type FrameLoopState = 'running' | 'paused' | 'static'
export type FrameLoopCallback = (time: number, delta: number) => void
export interface FrameLoopOptions {
  target?: RefObject<Element | null>
  enabled?: boolean
  fps?: number
  stillTime?: number
}

const NO_TARGET: RefObject<Element | null> = { current: null }

export const useFrameLoop = (
  callback: FrameLoopCallback,
  { target, enabled = true, fps = 30, stillTime = 0 }: FrameLoopOptions = {},
): FrameLoopState => {
  const cbRef = useRef(callback)
  cbRef.current = callback

  const reduced = usePrefersReducedMotion()
  const visible = useSyncExternalStore(subscribeVis, () => document.visibilityState === 'visible', () => true)
  const inView = useInView(target ?? NO_TARGET)
  const isStatic = reduced || !enabled
  const isRunning = !isStatic && visible && (target ? inView : true)
  const timeRef = useRef(0)

  useEffect(() => {
    if (isStatic) {
      cbRef.current(stillTime, 0)
      return
    }
    if (!isRunning) return
    const interval = 1000 / Math.max(1, fps)
    let frame = 0
    let lastTick = performance.now()
    let lastDraw = -Infinity
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const delta = Math.min((now - lastTick) / 1000, 0.1)
      lastTick = now
      timeRef.current += delta
      if (now - lastDraw >= interval - 2) {
        const since = Math.min((now - lastDraw) / 1000, 0.1)
        lastDraw = now
        cbRef.current(timeRef.current, since)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isStatic, isRunning, fps, stillTime])

  return isStatic ? 'static' : isRunning ? 'running' : 'paused'
}
