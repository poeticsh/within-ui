import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@poetic/ui'
import { useState } from 'react'

const ITEMS = [
  { value: 'due', label: 'Due date' },
  { value: 'recall', label: 'Recall strength' },
  { value: 'created', label: 'Date created' },
]

export default function Controlled() {
  const [sort, setSort] = useState<string | null>('due')

  return (
    <div className="flex w-56 flex-col gap-1.5">
      <Select items={ITEMS} value={sort} onValueChange={(v) => setSort(typeof v === 'string' ? v : null)}>
        <SelectLabel>Sort by</SelectLabel>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="font-mono text-[11px] text-ink-subtle">value: {String(sort)}</span>
    </div>
  )
}
