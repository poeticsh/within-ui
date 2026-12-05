import { Chip } from '@poetic/ui'
import { useState } from 'react'

const FILTERS = ['Due', 'New', 'Suspended', 'Flagged']

export default function Filter() {
  const [active, setActive] = useState(['Due'])

  return (
    <div className="flex flex-wrap gap-1.5">
      {FILTERS.map((filter) => (
        <Chip
          key={filter}
          active={active.includes(filter)}
          aria-pressed={active.includes(filter)}
          onClick={() =>
            setActive((prev) => (prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]))
          }
        >
          {filter}
        </Chip>
      ))}
    </div>
  )
}
