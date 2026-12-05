import { Input } from '@poetic/ui'
import { useState } from 'react'

export default function Text() {
  const [text, setText] = useState('Monochrome Paper')

  return (
    <div className="grid w-full max-w-md gap-2.5 sm:grid-cols-2">
      <Input aria-label="Filled input" value={text} onValueChange={setText} />
      <Input aria-label="Empty input" placeholder="Empty placeholder state…" />
    </div>
  )
}
