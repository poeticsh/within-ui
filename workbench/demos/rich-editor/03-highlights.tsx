import { RichEditor, type RichEditorHighlight } from '@poetic/ui/editor'
import { useState } from 'react'

const TEXT = 'Mitochondria produce ATP through oxidative phosphorylation.'

const HIGHLIGHTS: RichEditorHighlight[] = [
  { id: 'h1', start: 0, end: 12, tone: 'entity-a', label: 'Organelle' },
  { id: 'h2', start: 21, end: 24, tone: 'cloze-hint', label: 'Cloze' },
  { id: 'h3', start: 33, end: 58, tone: 'provenance', label: 'Source' },
]

export default function Highlights() {
  const [clicked, setClicked] = useState('none')

  return (
    <div className="w-full max-w-md space-y-2">
      <RichEditor
        aria-label="Highlighted text"
        defaultValue={TEXT}
        format="plain"
        highlights={HIGHLIGHTS}
        onHighlightClick={(h) => setClicked(h.label ?? h.id)}
      />
      <span className="font-mono text-[11px] text-ink-subtle">clicked: {clicked}</span>
    </div>
  )
}
