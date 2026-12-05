import { AnimatedModalOutlet, Button, Modal, useModalOpen } from '@poetic/ui'
import { useState } from 'react'

function ProfileModal({ onClose }: { onClose: () => void }) {
  const open = useModalOpen()
  return (
    <Modal open={open} onClose={onClose} title="Profile" size="sm">
      <p className="text-[13px] text-ink-muted">This modal stays mounted while its exit animation runs.</p>
    </Modal>
  )
}

export default function AnimatedModalOutletExample() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <>
      <Button onClick={() => setActive('profile')}>Open profile</Button>
      <AnimatedModalOutlet activeKey={active} render={() => <ProfileModal onClose={() => setActive(null)} />} />
    </>
  )
}
