import { Badge, CheckboxGroup, CheckboxRow } from '@poetic/ui'
import { useState } from 'react'

export default function Group() {
  const [flags, setFlags] = useState(['bury', 'fuzz'])

  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-surface-subtle p-1.5">
      <CheckboxGroup aria-label="Deck flags" value={flags} onValueChange={setFlags}>
        <CheckboxRow value="bury" label="Bury related siblings" description="Hold sibling cards until the next day." />
        <CheckboxRow value="fuzz" label="Fuzz review intervals" trailing={<Badge size="xs">FSRS</Badge>} />
      </CheckboxGroup>
    </div>
  )
}
