import { Badge, LayeredCard } from '@poetic/ui'

export default function Basic() {
  return (
    <LayeredCard
      layers={3}
      className="w-56"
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
  )
}
