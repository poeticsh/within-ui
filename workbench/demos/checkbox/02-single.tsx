import { Checkbox } from '@poetic/ui'

export default function Single() {
  return (
    <div className="flex items-center gap-4">
      <Checkbox aria-label="Checked" defaultChecked />
      <Checkbox aria-label="Unchecked" />
      <Checkbox aria-label="Disabled" defaultChecked disabled />
    </div>
  )
}
