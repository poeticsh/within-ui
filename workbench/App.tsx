import { Badge, PoeticWordmark, SegmentedControl, SegmentedControlItem, Separator, usePoeticTheme } from '@poetic/ui'
import { useSyncExternalStore } from 'react'
import { Preview } from './Preview'
import { entries, GROUPS } from './registry'
import { Overview } from './Overview'
import { PixelEditor } from './PixelEditor'

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const getSlug = () => window.location.hash.replace(/^#\/?/, '')

const linkClass =
  'block rounded-md px-2.5 py-1.5 text-[13px] text-ink-muted transition-colors hover:bg-well/75 hover:text-ink aria-[current=page]:bg-well aria-[current=page]:font-medium aria-[current=page]:text-ink'

export function App() {
  const { theme, setTheme } = usePoeticTheme()
  const slug = useSyncExternalStore(subscribe, getSlug)
  const entry = entries.find((e) => e.slug === slug)

  return (
    <div className="poetic-paper min-h-screen text-ink">
      <header className="sticky top-0 z-30 border-b border-border bg-canvas/90 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <a href="#/" className="flex items-center gap-3">
            <PoeticWordmark className="h-6" />
            <Separator orientation="vertical" />
            <Badge size="xs" mono>
              UI Workbench
            </Badge>
          </a>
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

      {slug === 'pixel-editor' ? (
        <PixelEditor />
      ) : (
      <div className="flex flex-col md:flex-row">
        <nav
          aria-label="Components"
          className="max-h-48 shrink-0 overflow-y-auto border-b border-border p-3 md:sticky md:top-[53px] md:h-[calc(100vh-53px)] md:max-h-none md:w-56 md:border-r md:border-b-0"
        >
          <a href="#/" aria-current={entry ? undefined : 'page'} className={linkClass}>
            Overview
          </a>
          <a href="#/pixel-editor" className={linkClass}>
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
                    className={linkClass}
                  >
                    {e.meta.title}
                  </a>
                ))}
              </div>
            )
          })}
        </nav>

        <main className="min-w-0 flex-1 px-4 py-6 pb-16 sm:px-8">
          {entry ? (
            <div key={entry.slug} className="mx-auto max-w-4xl space-y-10">
              <div className="poetic-arrive space-y-2">
                <h1 className="poetic-display text-4xl text-ink">{entry.meta.title}</h1>
                <p className="text-sm text-ink-muted">{entry.meta.description}</p>
              </div>
              {entry.examples.map((example) => (
                <Preview key={example.title} example={example} />
              ))}
            </div>
          ) : (
            <Overview />
          )}
        </main>
      </div>
      )}
    </div>
  )
}
