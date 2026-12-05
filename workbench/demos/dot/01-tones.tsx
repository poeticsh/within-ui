import { PoeticDot, type PoeticDotTone } from '@poetic/ui'

const TONES: PoeticDotTone[] = ['ink', 'accent', 'success', 'warning', 'danger', 'info']

export default function Tones() {
  return (
    <div className="flex items-center gap-2">
      {TONES.map((tone) => (
        <PoeticDot key={tone} tone={tone} size="sm" />
      ))}
    </div>
  )
}
