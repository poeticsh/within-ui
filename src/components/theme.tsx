'use client'

import { useCallback, useEffect, useState } from 'react'
import { SegmentedControl, SegmentedControlItem } from './segmented-control'

export type PoeticTheme = 'paper' | 'ink'
export type PoeticThemePreference = PoeticTheme | 'system'

const STORAGE_KEY = 'poetic-theme'
const themeListeners = new Set<(theme: PoeticTheme) => void>()
const prefListeners = new Set<(pref: PoeticThemePreference) => void>()

function resolveSystemTheme(): PoeticTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'paper'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'ink' : 'paper'
}

export function readPoeticThemePreference(): PoeticThemePreference {
  if (typeof document === 'undefined') return 'paper'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'ink' || stored === 'paper' || stored === 'system') return stored
  } catch {}
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'ink' || attr === 'paper') return attr
  return 'paper'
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
  if (resolved === 'ink') {
    root.setAttribute('data-theme', 'ink')
  } else {
    root.removeAttribute('data-theme')
  }
  void root.offsetHeight
  const schedule =
    typeof globalThis.requestAnimationFrame === 'function'
      ? globalThis.requestAnimationFrame
      : (cb: () => void) => setTimeout(cb, 0)
  schedule(() => {
    root.removeAttribute('data-theme-switching')
  })
  for (const listener of themeListeners) {
    listener(resolved)
  }
}

export function applyPoeticThemePreference(pref: PoeticThemePreference) {
  if (typeof document === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, pref)
  } catch {}
  const resolved = pref === 'system' ? resolveSystemTheme() : pref
  applyResolvedTheme(resolved)
  for (const listener of prefListeners) {
    listener(pref)
  }
}

export function applyPoeticTheme(theme: PoeticTheme) {
  applyPoeticThemePreference(theme)
}

const SEED_PROPS = ['--poetic-hue-accent', '--poetic-hue-ink', '--poetic-hue-stock'] as const

/**
 * Re-tints every Poetic surface, ink and accent from one OKLCH hue (0-360), in Paper and Ink alike;
 * lightness and chroma stay as designed so contrast holds. Pass null to restore the house colours.
 * Pair with seedHueFromImage to theme from a picture. The app owns persisting the returned hue.
 */
export function applyPoeticSeed(hue: number | null): number | null {
  if (typeof document === 'undefined') return hue
  const el = document.documentElement
  for (const prop of SEED_PROPS) {
    if (hue === null) el.style.removeProperty(prop)
    else el.style.setProperty(prop, String(hue))
  }
  return hue
}

export function usePoeticTheme() {
  const [theme, setThemeState] = useState<PoeticTheme>('paper')
  const [preference, setPreferenceState] = useState<PoeticThemePreference>('paper')

  useEffect(() => {
    const currentPref = readPoeticThemePreference()
    const currentTheme = currentPref === 'system' ? resolveSystemTheme() : readPoeticTheme()
    setPreferenceState(currentPref)
    setThemeState(currentTheme)
    if (currentTheme === 'ink') {
      document.documentElement.setAttribute('data-theme', 'ink')
    }
    themeListeners.add(setThemeState)
    prefListeners.add(setPreferenceState)

    const mq =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null
    const onSystemChange = () => {
      if (readPoeticThemePreference() === 'system') {
        applyResolvedTheme(resolveSystemTheme())
      }
    }
    mq?.addEventListener?.('change', onSystemChange)

    return () => {
      themeListeners.delete(setThemeState)
      prefListeners.delete(setPreferenceState)
      mq?.removeEventListener?.('change', onSystemChange)
    }
  }, [])

  const setTheme = useCallback((next: PoeticTheme) => {
    setPreferenceState(next)
    setThemeState(next)
    applyPoeticThemePreference(next)
  }, [])

  const setPreference = useCallback((next: PoeticThemePreference) => {
    setPreferenceState(next)
    setThemeState(next === 'system' ? resolveSystemTheme() : next)
    applyPoeticThemePreference(next)
  }, [])

  return { theme, setTheme, preference, setPreference }
}

export interface ThemeToggleProps {
  className?: string | undefined
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = usePoeticTheme()
  return (
    <SegmentedControl
      aria-label="Theme"
      value={theme}
      onValueChange={(next) => {
        if (next === 'paper' || next === 'ink') setTheme(next)
      }}
      className={className}
    >
      <SegmentedControlItem value="paper">Paper</SegmentedControlItem>
      <SegmentedControlItem value="ink">Ink</SegmentedControlItem>
    </SegmentedControl>
  )
}
