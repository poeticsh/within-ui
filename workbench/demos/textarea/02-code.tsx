import { Field, FieldLabel, Textarea } from '@poetic/ui'
import { useState } from 'react'

export default function Code() {
  const [code, setCode] = useState('.card {\n  font-family: var(--poetic-font-sans);\n  line-height: 1.5;\n}')

  return (
    <Field name="template-css" className="w-full max-w-sm">
      <FieldLabel>Template CSS</FieldLabel>
      <Textarea variant="code" rows={4} value={code} onValueChange={setCode} />
    </Field>
  )
}
