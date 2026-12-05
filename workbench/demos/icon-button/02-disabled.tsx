import { IconButton } from '@poetic/ui'

export default function Disabled() {
  return (
    <div className="flex items-center gap-2">
      <IconButton aria-label="Add item" size="sm" variant="outline" disabled>+</IconButton>
      <IconButton aria-label="Delete item" size="sm" variant="danger" disabled>×</IconButton>
    </div>
  )
}
