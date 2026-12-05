import { Resizable, ResizableHandle, ResizablePanel } from '@poetic/ui'

export default function SplitPane() {
  return (
    <div className="h-64 w-full overflow-hidden rounded-xl border border-border bg-canvas">
      <Resizable orientation="vertical">
        <ResizablePanel defaultSize="60%" minSize="20%" className="p-3 text-xs text-ink-muted">
          Editor
        </ResizablePanel>
        <ResizableHandle aria-label="Resize preview" />
        <ResizablePanel className="bg-surface-subtle p-3 text-xs text-ink-muted">Preview</ResizablePanel>
      </Resizable>
    </div>
  )
}
