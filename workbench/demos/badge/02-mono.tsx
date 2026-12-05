import { Badge, type BadgeTone } from '@poetic/ui'

const TONES: BadgeTone[] = ['neutral', 'accent', 'success', 'warning', 'danger', 'info', 'inverted']

export default function Mono() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      {TONES.map((tone) => (
        <Badge key={tone} tone={tone} size="xs" mono className="uppercase">
          {tone}
        </Badge>
      ))}
    </div>
  )
}
