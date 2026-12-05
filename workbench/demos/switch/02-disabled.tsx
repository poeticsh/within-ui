import { Switch } from '@poetic/ui'

export default function Disabled() {
  return (
    <div className="flex items-center gap-4">
      <Switch aria-label="Disabled on" defaultChecked disabled />
      <Switch aria-label="Disabled off" disabled />
    </div>
  )
}
