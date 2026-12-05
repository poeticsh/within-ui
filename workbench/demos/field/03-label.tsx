import { Checkbox, Label } from '@poetic/ui'

export default function LabelExample() {
  return (
    <Label className="flex items-center gap-2">
      <Checkbox defaultChecked />
      Remember this device
    </Label>
  )
}
