import { Button, ConfirmDialog } from '@poetic/ui'
import { useState } from 'react'

export default function Confirm() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex items-center gap-3">
      <ConfirmDialog
        trigger={<Button variant="danger">Delete deck</Button>}
        title="Delete this deck?"
        description="This permanently removes 128 cards and their review history."
        confirmLabel="Delete"
        onConfirm={() => setCount((c) => c + 1)}
      />
      <span className="font-mono text-[11px] text-ink-subtle">confirmed: {count}</span>
    </div>
  )
}
