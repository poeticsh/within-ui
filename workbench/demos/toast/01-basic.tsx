import { Button, createToaster, Toast, ToastAction, ToastDescription, ToastRegion, ToastTitle } from '@poetic/ui'
import { useState } from 'react'

export default function Basic() {
  const [toaster] = useState(() => createToaster())

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="secondary"
        onClick={() =>
          toaster('Card suspended', {
            description: 'Restorable from the deck browser.',
            action: { label: 'Undo', onAction: () => toaster.success('Restored card') },
          })
        }
      >
        Show toast
      </Button>
      <Button onClick={() => toaster.success('Synced 42 reviews')}>Success toast</Button>
      <ToastRegion toaster={toaster}>
        {() => (
          <Toast>
            <div className="min-w-0 flex-1">
              <ToastTitle />
              <ToastDescription />
            </div>
            <ToastAction />
          </Toast>
        )}
      </ToastRegion>
    </div>
  )
}
