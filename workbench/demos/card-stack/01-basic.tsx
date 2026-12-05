import { Badge, CardStack, Kbd, Separator } from '@poetic/ui'
import { useState } from 'react'

const CARDS = [
  { id: 'card-1', tag: 'Algorithms', front: 'Time complexity of Dijkstra with a binary heap?', back: 'O((V + E) log V).' },
  { id: 'card-2', tag: 'Systems', front: 'Why must a Raft leader hold all committed entries?', back: 'The election restriction ensures log completeness.' },
  { id: 'card-3', tag: 'Chemistry', front: 'Which hybridization yields a 109.5° bond angle?', back: 'sp³ hybridization.' },
]

export default function Basic() {
  const [cards, setCards] = useState(CARDS)

  return (
    <CardStack
      aria-label="Review cards"
      items={cards}
      getKey={(c) => c.id}
      getLabel={(c) => c.front}
      onCycle={(_card, next) => setCards(next)}
      className="h-[220px] w-full max-w-sm"
      renderItem={(card, { isTop }) => (
        <div className="flex h-full flex-col justify-between gap-2.5">
          <Badge tone="info" size="xs" className="self-start">
            {card.tag}
          </Badge>
          <div className="space-y-1.5">
            <p className="text-sm leading-snug font-medium text-ink">{card.front}</p>
            <Separator />
            <p className="text-xs leading-relaxed text-ink-muted">{card.back}</p>
          </div>
          <div className="flex items-center justify-between text-[10px] text-ink-subtle">
            <span>{isTop ? 'Drag to swipe' : 'Queued next'}</span>
            <Kbd>← / →</Kbd>
          </div>
        </div>
      )}
    />
  )
}
