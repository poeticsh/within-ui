'use client'

import { useCallback, useEffect, useState } from 'react'
import { normalizePaletteSeed, type PoeticPaletteSeed, SECOND_HUE_OFFSET, seedChromaLimits } from '../lib/seed'
import { SegmentedControl, SegmentedControlItem } from './segmented-control'

export type PoeticTheme = 'paper' | 'ink'
export type PoeticThemePreference = PoeticTheme | 'system'

const STORAGE_KEY = 'poetic-theme'
const SEED_KEY = 'poetic-seed'
const themeListeners = new Set<(theme: PoeticTheme) => void>()
const prefListeners = new Set<(pref: PoeticThemePreference) => void>()

const resolveSystemTheme = (): PoeticTheme =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'ink' : 'paper'

export function readPoeticThemePreference(): PoeticThemePreference {
  if (typeof document === 'undefined') return 'paper'
  try {
    const s = window.localStorage.getItem(STORAGE_KEY)
    if (s === 'ink' || s === 'paper' || s === 'system') return s
  } catch {}
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'ink' || attr === 'paper' ? attr : 'paper'
}

export function readPoeticTheme(): PoeticTheme {
  if (typeof document === 'undefined') return 'paper'
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'ink' || attr === 'paper') return attr
  const pref = readPoeticThemePreference()
  return pref === 'system' ? resolveSystemTheme() : pref
}

function applyResolvedTheme(resolved: PoeticTheme) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.setAttribute('data-theme-switching', '')
  if (resolved === 'ink') root.setAttribute('data-theme', 'ink')
  else root.removeAttribute('data-theme')
  void root.offsetHeight
  const schedule = typeof globalThis.requestAnimationFrame === 'function' ? globalThis.requestAnimationFrame : (cb: () => void) => setTimeout(cb, 0)
  schedule(() => root.removeAttribute('data-theme-switching'))
  for (const fn of themeListeners) fn(resolved)
}

export function applyPoeticThemePreference(pref: PoeticThemePreference) {
  if (typeof document === 'undefined') return
  try { window.localStorage.setItem(STORAGE_KEY, pref) } catch {}
  applyResolvedTheme(pref === 'system' ? resolveSystemTheme() : pref)
  for (const fn of prefListeners) fn(pref)
}

export const applyPoeticTheme = (theme: PoeticTheme) => applyPoeticThemePreference(theme)

const SEED_PROPS = [
  '--poetic-hue-accent',
  '--poetic-hue-accent-2',
  '--poetic-hue-ink',
  '--poetic-hue-stock',
  '--poetic-seed-chroma',
  '--poetic-accent-scale',
  '--poetic-surface-tint',
] as const
const LIMIT_PROPS = Object.keys(seedChromaLimits(0, 'srgb'))
const wrapHue = (h: number) => ((h % 360) + 360) % 360

export interface PoeticSeed {
  hue: number
  hue2: number
  chroma: number
  stockHue?: number
  inkHue?: number
  accentChroma?: number
  surfaceTint?: number
}

function toPaletteSeed(seed: PoeticSeed): PoeticPaletteSeed {
  return normalizePaletteSeed({
    accentHue: seed.hue,
    accent2Hue: seed.hue2,
    stockHue: seed.stockHue ?? seed.hue,
    inkHue: seed.inkHue ?? seed.hue,
    chroma: seed.chroma,
    accentChroma: seed.accentChroma ?? 1,
    surfaceTint: seed.surfaceTint ?? 1,
  })
}

function paintSeed(seed: PoeticSeed | null) {
  const root = document.documentElement, { style } = root
  root.toggleAttribute('data-poetic-seed', seed !== null)
  if (!seed) {
    for (const p of [...SEED_PROPS, ...LIMIT_PROPS]) style.removeProperty(p)
    return
  }
  const pal = toPaletteSeed(seed)
  style.setProperty('--poetic-hue-accent', String(pal.accentHue))
  style.setProperty('--poetic-hue-accent-2', String(pal.accent2Hue))
  style.setProperty('--poetic-hue-ink', String(pal.inkHue))
  style.setProperty('--poetic-hue-stock', String(pal.stockHue))
  style.setProperty('--poetic-seed-chroma', String(pal.chroma))
  style.setProperty('--poetic-accent-scale', String(Math.round(pal.chroma * pal.accentChroma * 1000) / 1000))
  style.setProperty('--poetic-surface-tint', String(Math.round(pal.chroma * pal.surfaceTint * 1000) / 1000))
  const gamut = window.matchMedia?.('(color-gamut: p3)').matches ? 'p3' : 'srgb'
  for (const [p, max] of Object.entries(seedChromaLimits(pal.accentHue, gamut, pal.accent2Hue, pal.inkHue))) style.setProperty(p, String(max))
}

export function readPoeticSeed(): PoeticSeed | null {
  if (typeof window === 'undefined') return null
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(SEED_KEY) ?? 'null')
    if (!raw || typeof raw !== 'object') return null
    const rec = raw as Record<string, unknown>
    const hue = typeof rec.hue === 'number' ? rec.hue : typeof rec.accentHue === 'number' ? rec.accentHue : NaN
    const chroma = typeof rec.chroma === 'number' ? rec.chroma : NaN
    if (!Number.isFinite(hue) || !Number.isFinite(chroma)) return null
    const hue2Raw = typeof rec.hue2 === 'number' ? rec.hue2 : typeof rec.accent2Hue === 'number' ? rec.accent2Hue : hue + SECOND_HUE_OFFSET
    const out: PoeticSeed = {
      hue: wrapHue(hue),
      hue2: wrapHue(Number.isFinite(hue2Raw) ? hue2Raw : hue + SECOND_HUE_OFFSET),
      chroma: Math.min(1, Math.max(0, chroma)),
    }
    if (typeof rec.stockHue === 'number' && Number.isFinite(rec.stockHue)) out.stockHue = wrapHue(rec.stockHue)
    if (typeof rec.inkHue === 'number' && Number.isFinite(rec.inkHue)) out.inkHue = wrapHue(rec.inkHue)
    if (typeof rec.accentChroma === 'number' && Number.isFinite(rec.accentChroma)) out.accentChroma = Math.min(1, Math.max(0.3, rec.accentChroma))
    if (typeof rec.surfaceTint === 'number' && Number.isFinite(rec.surfaceTint)) out.surfaceTint = Math.min(1.5, Math.max(0.5, rec.surfaceTint))
    return out
  } catch { return null }
}

export function applyPoeticPalette(palette: PoeticPaletteSeed | null): PoeticPaletteSeed | null {
  if (typeof document === 'undefined') return palette
  const normalized = palette ? normalizePaletteSeed(palette) : null
  const seed: PoeticSeed | null = normalized
    ? {
        hue: normalized.accentHue,
        hue2: normalized.accent2Hue,
        chroma: normalized.chroma,
        ...(normalized.stockHue !== normalized.accentHue ? { stockHue: normalized.stockHue } : {}),
        ...(normalized.inkHue !== normalized.accentHue ? { inkHue: normalized.inkHue } : {}),
        ...(normalized.accentChroma !== 1 ? { accentChroma: normalized.accentChroma } : {}),
        ...(normalized.surfaceTint !== 1 ? { surfaceTint: normalized.surfaceTint } : {}),
      }
    : null
  paintSeed(seed)
  try {
    if (seed) window.localStorage.setItem(SEED_KEY, JSON.stringify(seed))
    else window.localStorage.removeItem(SEED_KEY)
  } catch {}
  return normalized
}

export function applyPoeticSeed(
  hue: number | null,
  options: { chroma?: number; hue2?: number | undefined; stockHue?: number; inkHue?: number; accentChroma?: number; surfaceTint?: number } = {},
): number | null {
  if (typeof document === 'undefined') return hue
  if (hue === null) {
    applyPoeticPalette(null)
    return null
  }
  applyPoeticPalette(
    normalizePaletteSeed({
      accentHue: hue,
      accent2Hue: options.hue2 ?? hue + SECOND_HUE_OFFSET,
      stockHue: options.stockHue ?? hue,
      inkHue: options.inkHue ?? hue,
      chroma: options.chroma ?? 1,
      accentChroma: options.accentChroma ?? 1,
      surfaceTint: options.surfaceTint ?? 1,
    }),
  )
  return hue
}

export function usePoeticTheme() {
  const [theme, setThemeState] = useState<PoeticTheme>('paper')
  const [preference, setPreferenceState] = useState<PoeticThemePreference>('paper')

  useEffect(() => {
    const pref = readPoeticThemePreference()
    const resolved = pref === 'system' ? resolveSystemTheme() : readPoeticTheme()
    setPreferenceState(pref); setThemeState(resolved)
    if (resolved === 'ink') document.documentElement.setAttribute('data-theme', 'ink')
    const seed = readPoeticSeed()
    if (seed) paintSeed(seed)
    themeListeners.add(setThemeState); prefListeners.add(setPreferenceState)
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    const onSys = () => { if (readPoeticThemePreference() === 'system') applyResolvedTheme(resolveSystemTheme()) }
    mq?.addEventListener?.('change', onSys)
    return () => { themeListeners.delete(setThemeState); prefListeners.delete(setPreferenceState); mq?.removeEventListener?.('change', onSys) }
  }, [])

  const setTheme = useCallback((next: PoeticTheme) => { setPreferenceState(next); setThemeState(next); applyPoeticThemePreference(next) }, [])
  const setPreference = useCallback((next: PoeticThemePreference) => { setPreferenceState(next); setThemeState(next === 'system' ? resolveSystemTheme() : next); applyPoeticThemePreference(next) }, [])

  return { theme, setTheme, preference, setPreference }
}

export interface ThemeToggleProps { className?: string | undefined }
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = usePoeticTheme()
  return (
    <SegmentedControl aria-label="Theme" value={theme} onValueChange={(next) => { if (next === 'paper' || next === 'ink') setTheme(next) }} className={className}>
      <SegmentedControlItem value="paper">Paper</SegmentedControlItem>
      <SegmentedControlItem value="ink">Ink</SegmentedControlItem>
    </SegmentedControl>
  )
}
