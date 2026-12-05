import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@poetic/ui'

export default function Composed() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <Progress value={38}>
        <div className="flex items-center justify-between">
          <ProgressLabel>Importing deck</ProgressLabel>
          <ProgressValue />
        </div>
        <ProgressTrack size="md">
          <ProgressIndicator tone="success" />
        </ProgressTrack>
      </Progress>
      <Progress value={null}>
        <ProgressLabel>Syncing…</ProgressLabel>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    </div>
  )
}
