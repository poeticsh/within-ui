import { Chip } from '@poetic/ui'
import { useState } from 'react'

export default function Removable() {
  const [tags, setTags] = useState(['algorithms', 'graphs', 'exam'])

  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <Chip key={tag} removeLabel={`Remove ${tag}`} onRemove={() => setTags((prev) => prev.filter((t) => t !== tag))}>
          {tag}
        </Chip>
      ))}
      {tags.length === 0 && <span className="text-xs text-ink-subtle">No tags</span>}
    </div>
  )
}
