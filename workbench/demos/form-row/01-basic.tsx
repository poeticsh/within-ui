import { Checkbox, FormRow, Input } from '@poetic/ui'
import { useId, useState } from 'react'

export default function Basic() {
  const goalId = useId()
  const [goal, setGoal] = useState(72)

  return (
    <div className="w-full max-w-md divide-y divide-border rounded-xl border border-border px-3">
      <FormRow
        label="Daily goal"
        description="Target completion percentage"
        htmlFor={goalId}
        control={
          <Input
            id={goalId}
            type="number"
            className="poetic-data w-20 text-right"
            value={String(goal)}
            onValueChange={(v) => setGoal(Math.max(0, Math.min(100, Number(v) || 0)))}
          />
        }
      />
      <FormRow label="Inline checkbox" control={<Checkbox aria-label="Inline checkbox" defaultChecked />} />
    </div>
  )
}
