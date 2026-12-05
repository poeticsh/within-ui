import { Button, Icon, Modal } from '@poetic/ui'
import { useState } from 'react'

export default function Basic() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Import deck"
        titleIcon={<Icon name="upload" size={16} />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Import</Button>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-ink-muted">
          Choose an .apkg or .csv file. Cards keep their scheduling history.
        </p>
      </Modal>
    </>
  )
}
