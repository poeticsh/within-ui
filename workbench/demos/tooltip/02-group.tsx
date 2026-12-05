import { TooltipGroup, TooltipGroupTrigger } from '@poetic/ui'

const ITEMS = [
  { label: 'Timeline', title: 'Capture timeline', body: 'Inspect scroll cadence, pauses, and keyframes in one view.' },
  { label: 'Tokens', title: 'Design tokens', body: 'Compare Paper and Ink surfaces, hairlines, and elevation.' },
]

export default function Group() {
  return (
    <TooltipGroup anchor="group" side="top" align="start" delay={180} contentClassName="w-56 p-3">
      <div className="inline-flex items-center gap-0.5 rounded-full bg-well p-0.5 shadow-control">
        {ITEMS.map((item) => (
          <TooltipGroupTrigger
            key={item.label}
            tooltip={
              <div className="space-y-0.5">
                <div className="text-[12px] font-semibold">{item.title}</div>
                <div className="text-[11px] font-normal opacity-75">{item.body}</div>
              </div>
            }
            render={
              <button
                type="button"
                aria-label={item.title}
                className="inline-flex h-6 items-center rounded-full px-2 text-[11px] font-medium text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink disabled:opacity-50"
              />
            }
          >
            {item.label}
          </TooltipGroupTrigger>
        ))}
      </div>
    </TooltipGroup>
  )
}
