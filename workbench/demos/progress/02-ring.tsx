import { ProgressRing } from '@poetic/ui'

export default function Ring() {
  return (
    <div className="flex items-center gap-4">
      <ProgressRing value={72} size={34} strokeWidth={3} aria-label="Goal ring">
        <span className="poetic-data text-[10px] font-medium text-ink">72</span>
      </ProgressRing>
      <ProgressRing value={92} size={26} strokeWidth={3} tone="success" aria-label="High recall" />
      <ProgressRing empty size={26} strokeWidth={3} aria-label="New card" />
    </div>
  )
}
