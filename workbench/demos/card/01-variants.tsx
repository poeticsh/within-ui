import { Card } from '@poetic/ui'

export default function Variants() {
  return (
    <div className="grid w-full max-w-md grid-cols-3 gap-2">
      <Card variant="raised" interactive className="p-2.5">
        <div className="text-[11px] font-medium text-ink">Raised</div>
        <div className="text-[10px] text-ink-subtle">Hoverable</div>
      </Card>
      <Card variant="well" className="p-2.5">
        <div className="text-[11px] font-medium text-ink">Well</div>
        <div className="text-[10px] text-ink-subtle">Recessed</div>
      </Card>
      <Card variant="frame" className="p-2.5">
        <div className="text-[11px] font-medium text-ink">Frame</div>
        <div className="text-[10px] text-ink-subtle">Deep shadow</div>
      </Card>
    </div>
  )
}
