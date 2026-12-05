import { Field, FieldDescription, FieldLabel, Textarea } from '@poetic/ui'
import { useState } from 'react'

export default function AutoResize() {
  const [notes, setNotes] = useState('Quiet, layered surfaces with clear hierarchy.')

  return (
    <Field name="notes" className="w-full max-w-sm">
      <FieldLabel>Description</FieldLabel>
      <Textarea autoResize rows={2} value={notes} onValueChange={setNotes} />
      <FieldDescription>Grows automatically with content.</FieldDescription>
    </Field>
  )
}
