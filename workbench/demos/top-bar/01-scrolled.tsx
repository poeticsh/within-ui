import { Badge, Button, TopBar } from '@poetic/ui'
import { useState } from 'react'

export default function Scrolled() {
  const [scrolled, setScrolled] = useState(false)

  return (
    <div
      className="h-64 w-full overflow-y-auto rounded-xl border border-border bg-canvas"
      onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 24)}
    >
      <TopBar
        scrolled={scrolled}
        scrolledContent={
          <>
            <span className="text-[13px] font-semibold text-ink">Algorithms</span>
            <Badge size="xs" mono className="ml-auto">14 due</Badge>
          </>
        }
      >
        <h2 className="poetic-heading text-lg text-ink">Algorithms</h2>
        <Button size="xs" className="ml-auto">Study</Button>
      </TopBar>
      <div className="space-y-2 px-7 pb-6">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="rounded-lg bg-surface-subtle px-3 py-2 text-xs text-ink-muted">
            Card {i + 1} — scroll to see the compact bar
          </div>
        ))}
      </div>
    </div>
  )
}
