import { ResizableSidebar } from '@poetic/ui'

export default function Basic() {
  return (
    <div className="h-64 w-full overflow-hidden rounded-xl border border-border bg-canvas">
      <ResizableSidebar
        defaultSize="200px"
        minSize="140px"
        maxSize="320px"
        collapsible
        handleLabel="Resize sidebar"
        sidebar={<div className="p-3 text-xs text-ink-muted">Sidebar</div>}
      >
        <div className="p-4 text-xs text-ink-muted">Drag the handle, or focus it and use the arrow keys.</div>
      </ResizableSidebar>
    </div>
  )
}
