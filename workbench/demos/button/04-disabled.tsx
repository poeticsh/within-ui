import { Button } from '@poetic/ui'

export default function Disabled() {
  return (
    <div className="flex items-center gap-1.5">
      <Button variant="primary" disabled>Disabled</Button>
      <Button variant="secondary" disabled focusableWhenDisabled>Focusable when disabled</Button>
    </div>
  )
}
