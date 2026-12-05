import { Button, Flow } from '@poetic/ui'
import { useState } from 'react'

export default function RollingDigits() {
  const [count, setCount] = useState(140)

  return (
    <div className="flex flex-col items-center gap-3">
      <Flow
        value={count}
        format={(n) => `${n.toLocaleString()} ms`}
        className="text-4xl font-semibold tracking-[-0.035em] text-ink"
      />
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={() => setCount((c) => Math.max(0, c - 17))}>
          -17
        </Button>
        <Button size="sm" variant="primary" onClick={() => setCount((c) => c + 17)}>
          +17
        </Button>
        <Button size="sm" variant="accent" onClick={() => setCount((c) => c + 860)}>
          +860
        </Button>
      </div>
    </div>
  )
}
