import { IconButton } from '@poetic/ui'

export default function Variants() {
  return (
    <div className="flex items-center gap-2">
      <IconButton aria-label="Add item" size="xs" variant="outline">+</IconButton>
      <IconButton aria-label="Edit item" size="sm" variant="secondary">✎</IconButton>
      <IconButton aria-label="More options" size="md" variant="outline" shape="round">⋯</IconButton>
      <IconButton aria-label="Delete item" size="sm" variant="danger">×</IconButton>
    </div>
  )
}
