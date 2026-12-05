import { ProgressBar } from '@poetic/ui'
import { useEffect, useState } from 'react'

export default function ShorelineProgress() {
  const [value, setValue] = useState(18)
  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 18 : Math.min(100, v + 9))), 900)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="w-full max-w-sm space-y-4">
      <ProgressBar label="Importing deck" value={value} showValue size="md" />
      <ProgressBar label="Synced" value={100} showValue size="md" />
      <ProgressBar label="Review queue" value={46} showValue tone="accent" />
    </div>
  )
}
