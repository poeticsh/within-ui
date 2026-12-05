import { Button, Card } from '@poetic/ui'
import { useState } from 'react'

export default function Arrive() {
  const [n, setN] = useState(0)
  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      <Button variant="secondary" onClick={() => setN((v) => v + 1)}>
        Bring it in
      </Button>
      <Card key={n} className="poetic-arrive w-full p-4">
        <p className="poetic-display text-2xl text-ink">Arrived</p>
        <p className="mt-1 text-sm text-ink-muted">Pixels step in from a sparse Bayer screen to solid as it rises into place.</p>
      </Card>
    </div>
  )
}
