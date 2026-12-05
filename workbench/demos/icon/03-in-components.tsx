import {
  Button,
  Chip,
  EmptyState,
  SegmentedControl,
  SegmentedControlItem,
  StatCard,
  Tabs,
  TabsList,
  TabsTab,
} from '@poetic/ui'
import { useState } from 'react'
import { PixelIcon } from './lib/pixel'

export default function InComponents() {
  const [theme, setTheme] = useState('paper')
  const [scope, setScope] = useState(['notes'])

  return (
    <div className="flex w-full max-w-lg flex-col gap-5 text-ink">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary">
          <PixelIcon name="upload" />
          Import deck
        </Button>
        <Button variant="secondary">
          <PixelIcon name="search" />
          Search
        </Button>
        <Button variant="ghost">
          <PixelIcon name="settings" />
          Settings
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SegmentedControl aria-label="Theme" value={theme} onValueChange={(next) => next && setTheme(next)}>
          <SegmentedControlItem value="paper" className="gap-1.5">
            <PixelIcon name="sun" />
            Paper
          </SegmentedControlItem>
          <SegmentedControlItem value="ink" className="gap-1.5">
            <PixelIcon name="moon" />
            Ink
          </SegmentedControlItem>
        </SegmentedControl>
        {(['notes', 'decks'] as const).map((s) => (
          <Chip
            key={s}
            icon={<PixelIcon name={s === 'notes' ? 'document' : 'upload'} />}
            active={scope.includes(s)}
            aria-pressed={scope.includes(s)}
            onClick={() => setScope((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))}
            className="capitalize"
          >
            {s}
          </Chip>
        ))}
      </div>

      <Tabs defaultValue="notes">
        <TabsList aria-label="Sources">
          <TabsTab value="notes">
            <PixelIcon name="document" />
            Notes
          </TabsTab>
          <TabsTab value="search">
            <PixelIcon name="search" />
            Search
          </TabsTab>
          <TabsTab value="settings">
            <PixelIcon name="settings" />
            Settings
          </TabsTab>
        </TabsList>
      </Tabs>

      <div className="grid gap-3 sm:grid-cols-2">
        <StatCard label="Notes summarized" value="128" hint="This week" icon={<PixelIcon name="document" />} />
        <StatCard label="Decks imported" value="9" hint="3 pending" icon={<PixelIcon name="upload" />} />
      </div>

      <EmptyState className="flex flex-col items-center gap-3 text-center">
        <PixelIcon name="search" size={48} />
        No mentions of pricing yet
      </EmptyState>
    </div>
  )
}
