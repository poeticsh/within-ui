import { SegmentedControl, SegmentedControlItem } from '@poetic/ui'

export default function Disabled() {
  return (
    <SegmentedControl aria-label="Scheme filter" defaultValue="all" disabled>
      <SegmentedControlItem value="all">All</SegmentedControlItem>
      <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
      <SegmentedControlItem value="light">Light</SegmentedControlItem>
    </SegmentedControl>
  )
}
