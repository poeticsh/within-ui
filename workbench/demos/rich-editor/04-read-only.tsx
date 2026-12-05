import { RichEditor } from '@poetic/ui/editor'

export default function ReadOnly() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-2">
      <RichEditor aria-label="Read-only editor" readOnly defaultValue="Read only: **selectable**, not editable." />
      <RichEditor aria-label="Disabled editor" disabled defaultValue="Disabled editor." />
    </div>
  )
}
