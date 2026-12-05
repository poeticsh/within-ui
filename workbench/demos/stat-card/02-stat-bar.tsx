import { SegmentedControl, SegmentedControlItem, StatBar } from '@poetic/ui'
import { useState } from 'react'

const PERIODS = {
  week: {
    caption: 'This week so far, against the same days last week',
    items: [
      { label: 'Cards reviewed', value: 418, delta: '+14%', deltaTone: 'good' as const },
      { label: 'Retention', value: 93, format: (n: number) => `${n}%`, delta: '+2%', deltaTone: 'good' as const },
      { label: 'Median answer', value: 4, format: (n: number) => `${n}s`, delta: '-1s', deltaTone: 'good' as const },
    ],
  },
  month: {
    caption: 'November so far, against the same days in October',
    items: [
      { label: 'Cards reviewed', value: 1842, delta: '+21%', deltaTone: 'good' as const },
      { label: 'Retention', value: 91, format: (n: number) => `${n}%`, delta: '-1%', deltaTone: 'bad' as const },
      { label: 'Median answer', value: 5, format: (n: number) => `${n}s`, delta: '0s', deltaTone: 'neutral' as const },
    ],
  },
}

export default function StatBarExample() {
  const [period, setPeriod] = useState<'week' | 'month'>('week')
  const data = PERIODS[period]

  return (
    <div className="w-full space-y-3">
      <div className="flex justify-end">
        <SegmentedControl
          aria-label="Period"
          value={period}
          onValueChange={(v) => (v === 'week' || v === 'month') && setPeriod(v)}
        >
          <SegmentedControlItem value="week">Week</SegmentedControlItem>
          <SegmentedControlItem value="month">Month</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <StatBar caption={data.caption} items={data.items} />
    </div>
  )
}
