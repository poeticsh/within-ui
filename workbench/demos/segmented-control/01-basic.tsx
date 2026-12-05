import { SegmentedControl, SegmentedControlItem } from '@poetic/ui'
import { useState } from 'react'

export default function Basic() {
  const [density, setDensity] = useState('editorial')

  return (
    <SegmentedControl aria-label="Density" value={density} onValueChange={(next) => next && setDensity(next)}>
      <SegmentedControlItem value="editorial">Editorial</SegmentedControlItem>
      <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
      <SegmentedControlItem value="studio">Studio</SegmentedControlItem>
    </SegmentedControl>
  )
}
