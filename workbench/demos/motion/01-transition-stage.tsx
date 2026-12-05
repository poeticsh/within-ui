import { Button, Card, TransitionStage } from '@poetic/ui'
import { useState } from 'react'

const VARIANTS = ['stage', 'enter', 'pop'] as const

export default function TransitionStageExample() {
  const [step, setStep] = useState(0)

  return (
    <div className="flex flex-col items-center gap-4">
      <Button onClick={() => setStep((s) => s + 1)}>Replay</Button>
      <div className="flex gap-3">
        {VARIANTS.map((variant) => (
          <TransitionStage key={variant} stageKey={step} variant={variant}>
            <Card className="px-4 py-3 text-xs text-ink">{variant}</Card>
          </TransitionStage>
        ))}
      </div>
    </div>
  )
}
