import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@poetic/ui'
import { useEffect, useState } from 'react'

export default function Deploy() {
  const [value, setValue] = useState(34)
  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 96 ? 34 : v + 3)), 1200)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="w-full max-w-sm space-y-5 rounded-2xl bg-surface p-6">
      <div className="flex items-baseline justify-between">
        <p className="text-lg font-medium text-ink">Deploying web</p>
        <span className="poetic-data text-sm text-ink-muted">4f2a1c9</span>
      </div>
      <Progress value={value}>
        <div className="flex items-center justify-between">
          <ProgressLabel className="text-sm">Generating static pages</ProgressLabel>
          <ProgressValue className="text-sm" />
        </div>
        <ProgressTrack className="h-6">
          <ProgressIndicator tone="info" />
        </ProgressTrack>
      </Progress>
    </div>
  )
}
