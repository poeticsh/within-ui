import {
  Badge,
  Button,
  CardStack,
  EmptyState,
  IconButton,
  Kbd,
  LayeredCard,
  ProgressRing,
  ResizableSidebar,
  Separator,
} from '@poetic/ui'
import { SortableTree, type SortableTreeItemData } from '@poetic/ui/tree'
import { useState } from 'react'

const INITIAL_TREE: (SortableTreeItemData & { count: number })[] = [
  { id: 'algorithms', label: 'Algorithms', depth: 0, count: 14 },
  { id: 'graphs', label: 'Graph Theory', depth: 1, count: 6 },
  { id: 'systems', label: 'Distributed Systems', depth: 0, count: 9 },
  { id: 'chemistry', label: 'Organic Chemistry', depth: 0, count: 12 },
]

const INITIAL_CARDS = [
  {
    id: 'card-1',
    tag: 'Algorithms',
    front: 'Time complexity of Dijkstra with a binary heap?',
    back: 'O((V + E) log V) — each vertex is extracted once and each edge relaxes at most once.',
    recall: 92,
  },
  {
    id: 'card-2',
    tag: 'Systems',
    front: 'Why must a Raft leader hold all committed entries?',
    back: 'The election restriction ensures log completeness so committed entries are never overwritten.',
    recall: 74,
  },
  {
    id: 'card-3',
    tag: 'Chemistry',
    front: 'Which hybridization yields a 109.5° bond angle?',
    back: 'sp³ hybridization — four equivalent orbitals pointing to tetrahedron vertices.',
    recall: 61,
  },
  {
    id: 'card-4',
    tag: 'Design',
    front: 'How do tactile surfaces read cleanly in Paper and Ink?',
    back: 'Crisp hairline rings paired with tight drops rather than wide, blurry shadows.',
    recall: 88,
  },
]

export default function Playground() {
  const [tree, setTree] = useState(INITIAL_TREE)
  const [cards, setCards] = useState(INITIAL_CARDS)
  const [log, setLog] = useState('Drag sidebar rows to reorder/nest, or drag a card onto a deck.')

  const addToDeck = (id: string) =>
    setTree((prev) => prev.map((d) => (d.id === id ? { ...d, count: d.count + 1 } : d)))

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <span>{log}</span>
        <Button
          variant="ghost"
          size="xs"
          onClick={() => {
            setTree(INITIAL_TREE)
            setCards(INITIAL_CARDS)
            setLog('Reset sidebar tree and card stack.')
          }}
        >
          Reset playground
        </Button>
      </div>

      <div className="h-[380px] overflow-hidden rounded-xl border border-border bg-canvas">
        <ResizableSidebar
          defaultSize="220px"
          minSize="160px"
          maxSize="320px"
          collapsible
          handleLabel="Resize demo sidebar"
          sidebar={
            <div className="flex h-full flex-col gap-2 overflow-y-auto p-2.5">
              <div className="flex items-center justify-between px-1">
                <span className="font-mono text-[10px] tracking-[0.05em] text-ink-subtle uppercase">Decks</span>
                <IconButton
                  aria-label="Add demo deck"
                  size="xs"
                  onClick={() => {
                    const n = tree.length + 1
                    setTree((prev) => [...prev, { id: `deck-${n}`, label: `Deck ${n}`, depth: 0, count: 0 }])
                  }}
                >
                  +
                </IconButton>
              </div>
              <SortableTree
                aria-label="Demo decks"
                items={tree}
                onMove={({ sourceId, targetId, position, nextItems }) => {
                  setTree(nextItems)
                  setLog(`Moved "${sourceId}" ${position} "${targetId}".`)
                }}
                onExternalDrop={(targetId, payload) => {
                  const name =
                    typeof payload === 'object' && payload !== null && 'title' in payload
                      ? String((payload as { title: string }).title)
                      : 'Card'
                  addToDeck(targetId)
                  setLog(`Dropped "${name}" onto "${targetId}".`)
                }}
                renderItem={(item, { handleProps, isGrabbed }) => (
                  <div className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-ink hover:bg-well/70">
                    <span
                      {...handleProps}
                      className="inline-flex h-5 w-4 shrink-0 cursor-grab items-center justify-center rounded text-ink-subtle hover:text-ink active:cursor-grabbing"
                      title="Drag or press Space to reorder"
                    >
                      ⋮⋮
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium">
                      {item.label}
                      {isGrabbed && <span className="ml-1 text-[10px] text-ink-subtle">(moving)</span>}
                    </span>
                    <Badge size="xs" mono>
                      {item.count}
                    </Badge>
                  </div>
                )}
              />
            </div>
          }
        >
          <div className="grid h-full grid-cols-1 gap-4 overflow-y-auto p-4 lg:grid-cols-[minmax(0,1fr)_210px]">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>CardStack (drag to swipe, drop onto a deck, or press ← / →)</span>
                <Badge size="xs" mono>
                  {cards.length} left
                </Badge>
              </div>
              <div className="pt-2">
                <CardStack
                  aria-label="Demo card stack"
                  items={cards}
                  getKey={(c) => c.id}
                  getLabel={(c) => c.front}
                  className="h-[245px]"
                  onSwipe={(card, dir) => setLog(`Swiped "${card.tag}" card ${dir}.`)}
                  onCycle={(_card, next) => setCards(next)}
                  onDropTarget={(card, targetId) => {
                    setCards((prev) => prev.filter((c) => c.id !== card.id))
                    addToDeck(targetId)
                    setLog(`Moved "${card.tag}" card from stack into "${targetId}".`)
                  }}
                  empty={
                    <EmptyState className="w-full p-5 text-center text-xs">
                      Stack empty — click Reset playground to restore cards.
                    </EmptyState>
                  }
                  renderItem={(card, { isTop }) => (
                    <div className="flex h-full flex-col justify-between gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone="info" size="xs">
                          {card.tag}
                        </Badge>
                        <div className="flex items-center gap-1.5">
                          <ProgressRing value={card.recall} size={18} strokeWidth={2.5} aria-label="Recall" />
                          <span className="poetic-data text-[11px] text-ink-muted">{card.recall}%</span>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-sm leading-snug font-medium text-ink">{card.front}</p>
                        <Separator />
                        <p className="text-xs leading-relaxed text-ink-muted">{card.back}</p>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-subtle">
                        <span>{isTop ? 'Drag to swipe or drop on sidebar' : 'Queued next'}</span>
                        <Kbd>← / →</Kbd>
                      </div>
                    </div>
                  )}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-xs text-ink-muted">Draggable LayeredCard</span>
              <LayeredCard
                layers={3}
                draggablePayload={{ id: 'layered-1', title: 'Red-Black Trees' }}
                onDragPayloadStart={() => setLog('Dragging "Red-Black Trees" — drop onto any sidebar deck.')}
                footer={
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-medium text-ink">Red-Black Trees</span>
                    <Badge tone="success" size="xs" mono>
                      94%
                    </Badge>
                  </div>
                }
              >
                <p className="text-xs font-medium text-ink">What are the 5 invariants?</p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-ink-muted">
                  Root is black, red nodes have black children, equal black-height on all paths…
                </p>
              </LayeredCard>
            </div>
          </div>
        </ResizableSidebar>
      </div>
    </div>
  )
}
