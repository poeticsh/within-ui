import { Badge, PoeticDot, type BadgeTone } from '@poetic/ui'

const TONES: BadgeTone[] = ['neutral', 'accent', 'success', 'warning', 'danger', 'info', 'inverted']

export default function Tones() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      {TONES.map((tone) => (
        <Badge key={tone} tone={tone} size="sm">
          <PoeticDot tone={tone === 'neutral' || tone === 'inverted' ? 'ink' : tone} size="xs" />
          {tone}
        </Badge>
      ))}
    </div>
  )
}
