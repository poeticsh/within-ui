import { Button } from '@poetic/ui'
import { TideField } from '@poetic/ui/dither'

export default function EmptyState() {
  return (
    <div className="relative isolate h-72 w-full overflow-hidden rounded-xl border border-border">
      <TideField className="absolute inset-0 -z-10" level={0.04} shore={0.28} />
      <div className="flex h-full flex-col items-center justify-start gap-3 p-8 text-center">
        <h3 className="poetic-display text-3xl text-ink">Low tide</h3>
        <p className="max-w-xs text-sm text-ink-muted">Nothing due right now. New cards will wash in tomorrow morning.</p>
        <Button>Add cards</Button>
      </div>
    </div>
  )
}
