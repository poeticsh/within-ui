import { Button, Field, FieldDescription, FieldError, FieldLabel, Input } from '@poetic/ui'
import { useState } from 'react'

export default function Validation() {
  const [submitted, setSubmitted] = useState<string | null>(null)

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(String(new FormData(event.currentTarget).get('email')))
      }}
    >
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" required placeholder="ada@example.com" />
        <FieldDescription>We send a confirmation link.</FieldDescription>
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like ada@example.com.</FieldError>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit" variant="primary">Subscribe</Button>
        {submitted && <span className="text-xs text-ink-muted">Subscribed {submitted}</span>}
      </div>
    </form>
  )
}
