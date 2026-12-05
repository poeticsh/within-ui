import { Button, StatusBanner } from '@poetic/ui'
import { useState } from 'react'

export default function Basic() {
  const [open, setOpen] = useState(true)

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <Button onClick={() => setOpen((v) => !v)}>{open ? 'Hide banner' : 'Show banner'}</Button>
      <StatusBanner
        open={open}
        floating={false}
        action={
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="cursor-pointer underline underline-offset-2 opacity-85 hover:opacity-100"
          >
            Dismiss
          </button>
        }
      >
        Card undone · restored to front of queue
      </StatusBanner>
    </div>
  )
}
