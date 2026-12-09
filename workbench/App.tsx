import { PoeticMark, PoeticWordmark, SegmentedControl, SegmentedControlItem, usePoeticTheme } from '@poetic/ui'
import { useSyncExternalStore } from 'react'
import { CraftPage } from './craft/CraftPage'
import { Overview } from './Overview'
import { PixelEditor } from './PixelEditor'
import { Preview } from './Preview'
import { entries, GROUPS } from './registry'

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const getSlug = () => window.location.hash.replace(/^#\/?/, '')

const navLinkClass =
  'block rounded-[10px] px-2.5 py-1.5 text-[13px] font-medium text-ink-muted transition-colors duration-200 ease-(--poetic-ease) hover:bg-well hover:text-ink aria-[current=page]:bg-well aria-[current=page]:text-ink'

const topLinkClass =
  'rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium text-ink-muted transition-colors duration-200 ease-(--poetic-ease) hover:text-ink aria-[current=page]:bg-well aria-[current=page]:text-ink'

export function App() {
  const { theme, setTheme } = usePoeticTheme()
  const slug = useSyncExternalStore(subscribe, getSlug)
  if (slug === 'craft' || slug.startsWith('craft-')) {
    return <CraftPage />
  }
  const entry = entries.find((e) => e.slug === slug)
  const isHome = !entry && slug !== 'pixel-editor'

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="sticky top-3 z-40 mx-auto max-w-[1224px] px-3 sm:px-6">
        <header className="grid h-[54px] grid-cols-[1fr_auto_1fr] items-center rounded-[16px] border border-border bg-canvas/80 px-3 backdrop-blur-xl backdrop-saturate-150">
          <a href="#/" className="flex items-center gap-2.5 justify-self-start">
            <PoeticMark className="h-[18px] text-ink" />
            <PoeticWordmark className="h-[18px] text-ink" />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 sm:flex">
            <a href="#/" aria-current={isHome ? 'page' : undefined} className={topLinkClass}>
              Overview
            </a>
            <a
              href="#/blocks-landing-preset"
              aria-current={entry?.meta.group === 'Blocks' ? 'page' : undefined}
              className={topLinkClass}
            >
              Blocks
            </a>
            <a href="#/glass" aria-current={slug === 'glass' ? 'page' : undefined} className={topLinkClass}>
              Glass
            </a>
            <a
              href="#/button"
              aria-current={entry && slug !== 'glass' && entry.meta.group !== 'Blocks' ? 'page' : undefined}
              className={topLinkClass}
            >
              Components
            </a>
            <a href="#/pixel-editor" aria-current={slug === 'pixel-editor' ? 'page' : undefined} className={topLinkClass}>
              Icons
            </a>
            <a href="#/craft" className={topLinkClass}>
              Craft 1:1
            </a>
          </nav>

          <div className="justify-self-end">
            <SegmentedControl
              aria-label="Page theme"
              value={theme}
              onValueChange={(v) => (v === 'paper' || v === 'ink') && setTheme(v)}
            >
              <SegmentedControlItem value="paper">Paper</SegmentedControlItem>
              <SegmentedControlItem value="ink">Ink</SegmentedControlItem>
            </SegmentedControl>
          </div>
        </header>
      </div>

      {slug === 'pixel-editor' ? (
        <div className="pt-4">
          <PixelEditor />
        </div>
      ) : isHome ? (
        <main className="min-w-0 px-4 pt-12 pb-24 sm:px-6">
          <Overview />
        </main>
      ) : (
        <div className="mx-auto flex max-w-[1224px] flex-col gap-6 px-4 pt-8 pb-24 sm:px-6 md:flex-row">
          <nav
            aria-label="Components"
            className="max-h-48 shrink-0 overflow-y-auto rounded-[22px] bg-well p-3 md:sticky md:top-[82px] md:h-[calc(100vh-106px)] md:max-h-none md:w-56"
          >
            <a href="#/" className={navLinkClass}>
              Overview
            </a>
            <a href="#/pixel-editor" className={navLinkClass}>
              Pixel editor
            </a>
            {GROUPS.map((group) => {
              const items = entries.filter((e) => e.meta.group === group)
              if (!items.length) return null
              return (
                <div key={group} className="mt-4">
                  <div className="px-2.5 pb-1 text-[11px] font-medium text-ink-subtle">{group}</div>
                  {items.map((e) => (
                    <a
                      key={e.slug}
                      href={`#/${e.slug}`}
                      aria-current={e.slug === slug ? 'page' : undefined}
                      className={navLinkClass}
                    >
                      {e.meta.title}
                    </a>
                  ))}
                </div>
              )
            })}
          </nav>

          <main className="min-w-0 flex-1">
            {entry && (
              <div
                key={entry.slug}
                className={entry.meta.group === 'Blocks' ? 'mx-auto max-w-6xl space-y-12' : 'mx-auto max-w-4xl space-y-12'}
              >
                <div className="poetic-stage-enter space-y-3">
                  <span className="poetic-kicker">{entry.meta.group}</span>
                  <h1 className="poetic-display text-4xl text-ink">{entry.meta.title}</h1>
                  <p className="max-w-xl text-[15px] leading-relaxed text-ink-muted">{entry.meta.description}</p>
                </div>
                {entry.examples.map((example) => (
                  <Preview key={example.title} example={example} />
                ))}
              </div>
            )}
          </main>
        </div>
      )}
    </div>
  )
}
