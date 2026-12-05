import { Button, createToaster, Toast, ToastClose, ToastDescription, ToastRegion, ToastTitle } from '@poetic/ui'
import { useState } from 'react'

export default function WithClose() {
  const [toaster] = useState(() => createToaster())

  return (
    <>
      <Button onClick={() => toaster('Export ready', { description: 'deck-algorithms.apkg · 2.4 MB' })}>
        Show dismissible toast
      </Button>
      <ToastRegion toaster={toaster}>
        {() => (
          <Toast>
            <div className="min-w-0 flex-1">
              <ToastTitle />
              <ToastDescription />
            </div>
            <ToastClose />
          </Toast>
        )}
      </ToastRegion>
    </>
  )
}
