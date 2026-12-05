import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@poetic/ui'

export default function Basic() {
  return (
    <Collapsible className="w-full max-w-sm">
      <CollapsibleTrigger>Collapsible disclosure panel</CollapsibleTrigger>
      <CollapsiblePanel>Smooth height animation backed by @ui-sdk/react collapsible state.</CollapsiblePanel>
    </Collapsible>
  )
}
