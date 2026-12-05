import { Button, EmptyState, Input } from '@poetic/ui'
import { useState } from 'react'

export default function EmptyStateExample() {
  const [name, setName] = useState('')
  const [created, setCreated] = useState<string | null>(null)

  return (
    <EmptyState className="w-full max-w-md space-y-3">
      <div className="text-[14px] font-semibold tracking-[-0.01em] text-ink">Start your first deck</div>
      <form
        className="flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (name.trim()) setCreated(name.trim())
        }}
      >
        <Input
          aria-label="Deck name"
          placeholder="Operating systems"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="submit" variant="primary" size="md">
          Create
        </Button>
      </form>
      <div className="text-xs text-ink-subtle">
        {created ? `Created "${created}". Add your first card to begin.` : 'Or import an .apkg archive from the sidebar.'}
      </div>
    </EmptyState>
  )
}
