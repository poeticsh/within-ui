import { Button } from '@poetic/ui'

export default function Sizes() {
  return (
    <div className="flex items-center gap-1.5">
      <Button variant="primary" size="xs">Extra small</Button>
      <Button variant="primary" size="sm">Small</Button>
      <Button variant="primary" size="md">Medium</Button>
    </div>
  )
}
