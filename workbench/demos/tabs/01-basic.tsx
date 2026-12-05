import { Tabs, TabsList, TabsPanel, TabsTab } from '@poetic/ui'

export default function Basic() {
  return (
    <Tabs defaultValue="states" className="w-full max-w-md">
      <TabsList aria-label="Workbench tabs">
        <TabsTab value="states">States</TabsTab>
        <TabsTab value="motion">Motion</TabsTab>
        <TabsTab value="agents">Agents</TabsTab>
        <TabsTab value="locked" disabled>Locked</TabsTab>
      </TabsList>
      <TabsPanel value="states" className="pt-2.5 text-xs leading-relaxed text-ink-muted">
        Inspect idle, hover, focus-visible, active, checked, pending, and disabled without leaving the viewport.
      </TabsPanel>
      <TabsPanel value="motion" className="pt-2.5 text-xs leading-relaxed text-ink-muted">
        Ease-out <code className="font-mono text-[11px] text-ink">cubic-bezier(0.23, 1, 0.32, 1)</code> at 150–240ms
        with reduced-motion fallback.
      </TabsPanel>
      <TabsPanel value="agents" className="pt-2.5 text-xs leading-relaxed text-ink-muted">
        All interactive controls expose semantic roles via <code className="font-mono text-[11px] text-ink">@poetic/ui/agent</code>.
      </TabsPanel>
    </Tabs>
  )
}
