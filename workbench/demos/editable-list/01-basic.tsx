import { EditableList, Input } from '@poetic/ui'
import { useState } from 'react'

export default function Basic() {
  const [nextId, setNextId] = useState(3)
  const [items, setItems] = useState([
    { id: 1, text: 'Front' },
    { id: 2, text: 'Back' },
  ])

  return (
    <EditableList
      className="w-full max-w-sm"
      items={items}
      itemKey={(item) => item.id}
      minItems={1}
      maxItems={5}
      addLabel="Add field"
      onAdd={() => {
        setItems((prev) => [...prev, { id: nextId, text: '' }])
        setNextId((n) => n + 1)
      }}
      onRemove={(index) => setItems((prev) => prev.filter((_, i) => i !== index))}
      onMove={(from, to) =>
        setItems((prev) => {
          const next = [...prev]
          const [moved] = next.splice(from, 1)
          next.splice(to, 0, moved!)
          return next
        })
      }
      renderItem={(item, index) => (
        <Input
          aria-label={`Field ${index + 1}`}
          value={item.text}
          placeholder="Field name"
          onValueChange={(text) => setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, text } : p)))}
        />
      )}
    />
  )
}
