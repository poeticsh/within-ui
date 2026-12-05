import { Separator } from '@poetic/ui'

export default function Orientations() {
  return (
    <div className="w-full max-w-xs space-y-3 text-xs text-ink-muted">
      <div>Above</div>
      <Separator />
      <div className="flex items-center gap-3">
        <span>Decks</span>
        <Separator orientation="vertical" />
        <span>Browse</span>
        <Separator orientation="vertical" />
        <span>Stats</span>
      </div>
    </div>
  )
}
