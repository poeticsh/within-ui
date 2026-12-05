import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@poetic/ui'

export default function Disabled() {
  return (
    <Collapsible disabled className="w-full max-w-sm">
      <CollapsibleTrigger>Locked section</CollapsibleTrigger>
      <CollapsiblePanel>Hidden content.</CollapsiblePanel>
    </Collapsible>
  )
}
