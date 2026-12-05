import { ProgressBar, StackedProgressBar } from '@poetic/ui'

export default function Bar() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <ProgressBar label="Daily goal" value={72} showValue />
      <StackedProgressBar
        aria-label="Memory breakdown"
        size="md"
        segments={[
          { value: 52, tone: 'success', label: 'Mastered' },
          { value: 24, tone: 'info', label: 'Reviewing' },
          { value: 14, tone: 'warning', label: 'Learning' },
          { value: 10, tone: 'danger', label: 'Lapsed' },
        ]}
      />
    </div>
  )
}
