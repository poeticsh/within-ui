import { Toggle } from '@poetic/ui'

export default function Single() {
  return (
    <div className="flex items-center gap-2">
      <Toggle defaultPressed>Pressed</Toggle>
      <Toggle>Not pressed</Toggle>
      <Toggle disabled>Disabled</Toggle>
    </div>
  )
}
