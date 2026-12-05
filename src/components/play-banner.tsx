'use client'

import { useMemo, type SVGProps } from 'react'
import { cn } from '../lib/cn'
import { thresholdAt } from '../lib/dither/matrices'

export const PLAY_HUES = ['clay', 'vermilion', 'moss', 'ochre'] as const
export type PlayHue = (typeof PLAY_HUES)[number]
export const PLAY_BANNER_PATTERNS = ['swell', 'sunburst', 'rings', 'horizon', 'chevron', 'beams'] as const
export type PlayBannerPattern = (typeof PLAY_BANNER_PATTERNS)[number]

const PLAY_STEPS = ['light', 'base', 'shade'] as const

function hashSeed(input: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i++) h = Math.imul(h ^ input.charCodeAt(i), 0x01000193)
  return h >>> 0
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export const pickPlayHue = (seed: string): PlayHue => PLAY_HUES[Math.floor(mulberry32(hashSeed(`hue:${seed}`))() * PLAY_HUES.length)]!
export const pickPlayBannerPattern = (seed: string): PlayBannerPattern => PLAY_BANNER_PATTERNS[Math.floor(mulberry32(hashSeed(`pattern:${seed}`))() * PLAY_BANNER_PATTERNS.length)]!

export function spreadPlayHues(seeds: readonly string[]): PlayHue[] {
  const recent: PlayHue[] = []
  return seeds.map((seed) => {
    const pref = pickPlayHue(seed)
    const start = PLAY_HUES.indexOf(pref)
    const chosen = PLAY_HUES.map((_, o) => PLAY_HUES[(start + o) % PLAY_HUES.length]!).find((c) => !recent.includes(c)) ?? pref
    recent.push(chosen)
    if (recent.length >= PLAY_HUES.length) recent.shift()
    return chosen
  })
}

export interface PlayBannerOptions {
  seed?: string | undefined
  hue?: PlayHue | undefined
  pattern?: PlayBannerPattern | undefined
  cols?: number | undefined
  rows?: number | undefined
}
export interface PlayBannerSpec {
  hue: PlayHue
  pattern: PlayBannerPattern
  cols: number
  rows: number
  paths: readonly [string, string, string]
}

export function generatePlayBanner({ seed = 'poetic', hue, pattern, cols = 36, rows = 10 }: PlayBannerOptions = {}): PlayBannerSpec {
  const safeCols = Math.max(4, Math.round(cols)), safeRows = Math.max(2, Math.round(rows))
  const resolvedHue = hue ?? pickPlayHue(seed), resolvedPattern = pattern ?? pickPlayBannerPattern(seed)
  const rng = mulberry32(hashSeed(`params:${seed}:${resolvedPattern}`))
  const flipX = rng() > 0.5, flipY = rng() > 0.5, phase = rng() * Math.PI * 2, p1 = rng(), p2 = rng()
  const aspect = safeCols / safeRows, fx = 0.14 + rng() * 0.72, fy = 0.16 + rng() * 0.68
  const buckets: [string[], string[], string[]] = [[], [], []]

  for (let y = 0; y < safeRows; y++) {
    let runStep = -1, runStart = 0
    const flush = (endX: number) => {
      if (runStep >= 0 && endX > runStart) buckets[runStep]!.push(`M${runStart} ${y}h${endX - runStart}v1h-${endX - runStart}z`)
    }
    for (let x = 0; x < safeCols; x++) {
      const nx = flipX ? 1 - (x + 0.5) / safeCols : (x + 0.5) / safeCols
      const ny = flipY ? 1 - (y + 0.5) / safeRows : (y + 0.5) / safeRows
      let tone: number
      if (resolvedPattern === 'swell') tone = nx * 0.52 + ny * 0.48 + Math.sin(nx * (4.2 + p1 * 3) + ny * 2.1 + phase) * 0.16
      else if (resolvedPattern === 'sunburst') {
        const maxD = Math.hypot(Math.max(fx, 1 - fx) * aspect, Math.max(fy, 1 - fy))
        tone = Math.pow(Math.hypot((nx - fx) * aspect, ny - fy) / Math.max(0.01, maxD), 0.85) * 1.04
      } else if (resolvedPattern === 'rings') {
        const d = Math.hypot((nx - fx) * aspect, ny - fy)
        tone = 0.5 + 0.4 * Math.cos(d * (5.2 + p1 * 3.2) + phase) + (d * 0.14 - 0.12)
      } else if (resolvedPattern === 'horizon') {
        const r1 = 0.34 + 0.13 * Math.sin(nx * (3.4 + p1 * 2.2) + phase)
        const r2 = 0.67 + 0.12 * Math.sin(nx * (4.8 + p2 * 2.4) + phase + 2)
        tone = smoothstep(r1 - 0.16, r1 + 0.16, ny) * 0.52 + smoothstep(r2 - 0.16, r2 + 0.16, ny) * 0.48
      } else if (resolvedPattern === 'chevron') {
        tone = 0.5 + 0.45 * Math.sin((Math.abs(ny - (0.35 + p2 * 0.3)) * 1.15 + nx * aspect * 0.42) * (4.8 + p1 * 2.6) + phase)
      } else {
        const beam = 0.5 + 0.5 * Math.cos((nx * (1.25 + p2 * 0.4) + ny * 0.52) * (5.2 + p1 * 3) + phase)
        tone = 0.9 - beam * (0.78 - ny * 0.22)
      }
      const scaled = Math.min(1.999, clamp01(tone) * 2), lo = Math.floor(scaled)
      const step = Math.min(2, lo + (scaled - lo > thresholdAt('bayer4', x, y) ? 1 : 0))
      if (step !== runStep) { flush(x); runStep = step; runStart = x }
    }
    flush(safeCols)
  }
  return { hue: resolvedHue, pattern: resolvedPattern, cols: safeCols, rows: safeRows, paths: [buckets[0].join(''), buckets[1].join(''), buckets[2].join('')] }
}

export interface PlayBannerProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  seed?: string | undefined
  hue?: PlayHue | undefined
  pattern?: PlayBannerPattern | undefined
  cols?: number | undefined
  rows?: number | undefined
}
export function PlayBanner({ seed = 'poetic', hue, pattern, cols = 36, rows = 10, className, ...props }: PlayBannerProps) {
  const spec = useMemo(() => generatePlayBanner({ seed, hue, pattern, cols, rows }), [seed, hue, pattern, cols, rows])
  return (
    <svg aria-hidden="true" data-play-hue={spec.hue} data-play-pattern={spec.pattern} viewBox={`0 0 ${spec.cols} ${spec.rows}`} preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" className={cn('pointer-events-none block size-full select-none', className)} {...props}>
      {PLAY_STEPS.map((step, i) => (spec.paths[i] ? <path key={step} d={spec.paths[i]} fill={`var(--poetic-play-${spec.hue}-${step})`} /> : null))}
    </svg>
  )
}
