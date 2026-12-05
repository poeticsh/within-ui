'use client'

import { useCallback, useEffect, useState } from 'react'
import { SECOND_HUE_OFFSET, seedChromaLimits } from '../lib/seed'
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

const HUE_PROPS = ['--poetic-hue-accent', '--poetic-hue-ink', '--poetic-hue-stock'] as const
const LIMIT_PROPS = Object.keys(seedChromaLimits(0, 'srgb'))
const wrapHue = (h: number) => ((h % 360) + 360) % 360

export interface PoeticSeed { hue: number; hue2: number; chroma: number }

function paintSeed(seed: PoeticSeed | null) {
  const root = document.documentElement, { style } = root
  root.toggleAttribute('data-poetic-seed', seed !== null)
  if (!seed) {
    for (const p of [...HUE_PROPS, '--poetic-hue-accent-2', '--poetic-seed-chroma', ...LIMIT_PROPS]) style.removeProperty(p)
    return
  }
  for (const p of HUE_PROPS) style.setProperty(p, String(seed.hue))
  style.setProperty('--poetic-hue-accent-2', String(seed.hue2))
  style.setProperty('--poetic-seed-chroma', String(seed.chroma))
  const gamut = window.matchMedia?.('(color-gamut: p3)').matches ? 'p3' : 'srgb'
  for (const [p, max] of Object.entries(seedChromaLimits(seed.hue, gamut, seed.hue2))) style.setProperty(p, String(max))
}

export function readPoeticSeed(): PoeticSeed | null {
  if (typeof window === 'undefined') return null
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(SEED_KEY) ?? 'null')
    if (!raw || typeof raw !== 'object') return null
    const { hue, hue2, chroma } = raw as Record<string, unknown>
    if (typeof hue !== 'number' || typeof chroma !== 'number' || !Number.isFinite(hue) || !Number.isFinite(chroma)) return null
    return {
      hue: wrapHue(hue),
      hue2: wrapHue(typeof hue2 === 'number' && Number.isFinite(hue2) ? hue2 : hue + SECOND_HUE_OFFSET),
      chroma: Math.min(1, Math.max(0, chroma)),
    }
  } catch { return null }
}

export function applyPoeticSeed(hue: number | null, options: { chroma?: number; hue2?: number | undefined } = {}): number | null {
  if (typeof document === 'undefined') return hue
  const seed = hue === null ? null : { hue: wrapHue(hue), hue2: wrapHue(options.hue2 ?? hue + SECOND_HUE_OFFSET), chroma: Math.min(1, Math.max(0, options.chroma ?? 1)) }
  paintSeed(seed)
  try {
    if (seed) window.localStorage.setItem(SEED_KEY, JSON.stringify(seed))
    else window.localStorage.removeItem(SEED_KEY)
  } catch {}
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
