import { Button, Modal, type ModalSize } from '@poetic/ui'
import { useState } from 'react'

const SIZES: ModalSize[] = ['sm', 'md', 'lg', 'xl']

export default function Sizes() {
  const [size, setSize] = useState<ModalSize | null>(null)

  return (
    <div className="flex gap-1.5">
      {SIZES.map((s) => (
        <Button key={s} onClick={() => setSize(s)}>
          {s}
        </Button>
      ))}
      <Modal open={size !== null} onClose={() => setSize(null)} title={`Size: ${size}`} size={size ?? 'md'}>
        <p className="text-[13px] text-ink-muted">The width follows the size prop and stays inside the viewport.</p>
      </Modal>
    </div>
  )
}
