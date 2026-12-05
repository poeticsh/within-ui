import { SortableTree, type SortableTreeItemData } from '@poetic/ui/tree'
import { useState } from 'react'

const INITIAL: SortableTreeItemData[] = [
  { id: 'algorithms', label: 'Algorithms', depth: 0 },
  { id: 'graphs', label: 'Graph Theory', depth: 1 },
  { id: 'systems', label: 'Distributed Systems', depth: 0 },
  { id: 'chemistry', label: 'Organic Chemistry', depth: 0 },
]

export default function Basic() {
  const [items, setItems] = useState(INITIAL)

  return (
    <SortableTree
      aria-label="Decks"
      items={items}
      onMove={({ nextItems }) => setItems(nextItems)}
      className="w-full max-w-xs"
      renderItem={(item, { handleProps, isGrabbed }) => (
        <div className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-ink hover:bg-well/70">
          <span
            {...handleProps}
            className="inline-flex h-5 w-4 shrink-0 cursor-grab items-center justify-center rounded text-ink-subtle hover:text-ink active:cursor-grabbing"
            title="Drag or press Space to reorder"
          >
            ⋮⋮
          </span>
          <span className="min-w-0 flex-1 truncate font-medium">{item.label}</span>
          {isGrabbed && <span className="text-[10px] text-ink-subtle">moving</span>}
        </div>
      )}
    />
  )
}
