import { RichEditor } from '@poetic/ui/editor'
import { useState } from 'react'

export default function Markdown() {
  const [value, setValue] = useState('## Dijkstra\n\nRuns in $O((V + E) \\log V)$ with a **binary heap**.\n\n- Greedy\n- Non-negative weights')

  return (
    <div className="grid w-full gap-3 lg:grid-cols-2">
      <RichEditor aria-label="Card back" value={value} onChange={(next) => setValue(next)} enableMarkdown />
      <pre className="overflow-x-auto rounded-lg bg-well p-3 font-mono text-[11px] whitespace-pre-wrap text-ink-muted">{value}</pre>
    </div>
  )
}
